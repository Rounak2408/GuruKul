import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { getDbMode } from '../config/database.js';
import { AdminUserModel } from '../models/AdminUser.js';
import { AdmissionEnquiryModel } from '../models/AdmissionEnquiry.js';
import { NoticeModel } from '../models/Notice.js';
import { EventModel } from '../models/Event.js';
import { GalleryCategoryModel } from '../models/GalleryCategory.js';
import { GalleryImageModel } from '../models/GalleryImage.js';
import { PageContentModel } from '../models/PageContent.js';
import { ContactMessageModel } from '../models/ContactMessage.js';
import { AuditLogModel } from '../models/AuditLog.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const localDbFile = path.resolve(__dirname, '../../data/local-db.json');

export type CollectionName =
  | 'AdminUsers'
  | 'AdmissionEnquiries'
  | 'Notices'
  | 'Events'
  | 'GalleryCategories'
  | 'GalleryImages'
  | 'Pages'
  | 'ContactMessages'
  | 'AuditLogs';

export interface BaseRecord {
  id: string;
  _id?: string;
  createdAt: string;
  updatedAt?: string;
  [key: string]: unknown;
}

type LocalDatabaseShape = Record<CollectionName, BaseRecord[]>;

const EMPTY_DB: LocalDatabaseShape = {
  AdminUsers: [],
  AdmissionEnquiries: [],
  Notices: [],
  Events: [],
  GalleryCategories: [],
  GalleryImages: [],
  Pages: [],
  ContactMessages: [],
  AuditLogs: [],
};

let localCache: LocalDatabaseShape | null = null;
let writeQueue: Promise<void> = Promise.resolve();

async function ensureLocalDb(): Promise<LocalDatabaseShape> {
  if (localCache) return localCache;
  try {
    const raw = await fs.readFile(localDbFile, 'utf8');
    const parsed = JSON.parse(raw) as Partial<LocalDatabaseShape>;
    localCache = { ...structuredClone(EMPTY_DB), ...parsed };
  } catch {
    localCache = structuredClone(EMPTY_DB);
    await persistLocalDb();
  }
  return localCache;
}

function persistLocalDb(): Promise<void> {
  writeQueue = writeQueue.then(async () => {
    if (!localCache) return;
    await fs.mkdir(path.dirname(localDbFile), { recursive: true });
    await fs.writeFile(localDbFile, JSON.stringify(localCache, null, 2), 'utf8');
  });
  return writeQueue;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getMongooseModel(collection: CollectionName): any {
  const map = {
    AdminUsers: AdminUserModel,
    AdmissionEnquiries: AdmissionEnquiryModel,
    Notices: NoticeModel,
    Events: EventModel,
    GalleryCategories: GalleryCategoryModel,
    GalleryImages: GalleryImageModel,
    Pages: PageContentModel,
    ContactMessages: ContactMessageModel,
    AuditLogs: AuditLogModel,
  };
  return map[collection];
}

function normalizeMongoDoc<T extends BaseRecord>(doc: Record<string, unknown> | null): T | null {
  if (!doc) return null;
  const plain = typeof (doc as { toObject?: () => Record<string, unknown> }).toObject === 'function'
    ? (doc as { toObject: () => Record<string, unknown> }).toObject()
    : { ...doc };
  const id = String(plain._id ?? plain.id ?? '');
  return {
    ...plain,
    id,
    createdAt: plain.createdAt instanceof Date ? plain.createdAt.toISOString() : String(plain.createdAt ?? new Date().toISOString()),
    updatedAt: plain.updatedAt instanceof Date ? plain.updatedAt.toISOString() : plain.updatedAt ? String(plain.updatedAt) : undefined,
  } as T;
}

function matchesFilter(record: BaseRecord, filter: Record<string, unknown>): boolean {
  for (const [key, value] of Object.entries(filter)) {
    if (value === undefined) continue;
    if (key === '_id' || key === 'id') {
      if (record.id !== String(value)) return false;
      continue;
    }
    if (record[key] !== value) return false;
  }
  return true;
}

export const dataStore = {
  async list<T extends BaseRecord>(
    collection: CollectionName,
    filter: Record<string, unknown> = {},
    sortField = 'createdAt',
    sortDir: 'asc' | 'desc' = 'desc'
  ): Promise<T[]> {
    if (getDbMode() === 'mongodb') {
      const model = getMongooseModel(collection);
      const docs = await model
        .find(filter)
        .sort({ [sortField]: sortDir === 'asc' ? 1 : -1 })
        .lean();
      return docs.map((d: Record<string, unknown>) => normalizeMongoDoc<T>(d)!);
    }

    const db = await ensureLocalDb();
    const items = db[collection].filter((r) => matchesFilter(r, filter));
    items.sort((a, b) => {
      const av = a[sortField];
      const bv = b[sortField];
      if (av === bv) return 0;
      if (av === undefined || av === null) return 1;
      if (bv === undefined || bv === null) return -1;
      const cmp = String(av).localeCompare(String(bv), undefined, { numeric: true });
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return structuredClone(items) as T[];
  },

  async findOne<T extends BaseRecord>(
    collection: CollectionName,
    filter: Record<string, unknown>
  ): Promise<T | null> {
    if (getDbMode() === 'mongodb') {
      const model = getMongooseModel(collection);
      const mongoFilter = { ...filter };
      if ('id' in mongoFilter) {
        mongoFilter._id = mongoFilter.id;
        delete mongoFilter.id;
      }
      const doc = await model.findOne(mongoFilter).lean();
      return normalizeMongoDoc<T>(doc);
    }

    const db = await ensureLocalDb();
    const found = db[collection].find((r) => matchesFilter(r, filter));
    return found ? (structuredClone(found) as T) : null;
  },

  async findById<T extends BaseRecord>(collection: CollectionName, id: string): Promise<T | null> {
    if (getDbMode() === 'mongodb') {
      const model = getMongooseModel(collection);
      try {
        const doc = await model.findById(id).lean();
        return normalizeMongoDoc<T>(doc);
      } catch {
        return null;
      }
    }

    const db = await ensureLocalDb();
    const found = db[collection].find((r) => r.id === id);
    return found ? (structuredClone(found) as T) : null;
  },

  async create<T extends BaseRecord>(
    collection: CollectionName,
    payload: Record<string, unknown>
  ): Promise<T> {
    if (getDbMode() === 'mongodb') {
      const model = getMongooseModel(collection);
      const created = await model.create(payload);
      return normalizeMongoDoc<T>(created)!;
    }

    const db = await ensureLocalDb();
    const now = new Date().toISOString();
    const record: BaseRecord = {
      ...payload,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    db[collection].push(record);
    await persistLocalDb();
    return structuredClone(record) as T;
  },

  async updateById<T extends BaseRecord>(
    collection: CollectionName,
    id: string,
    updates: Record<string, unknown>
  ): Promise<T | null> {
    if (getDbMode() === 'mongodb') {
      const model = getMongooseModel(collection);
      try {
        const updated = await model
          .findByIdAndUpdate(id, { $set: updates }, { new: true, runValidators: true })
          .lean();
        return normalizeMongoDoc<T>(updated);
      } catch {
        return null;
      }
    }

    const db = await ensureLocalDb();
    const idx = db[collection].findIndex((r) => r.id === id);
    if (idx === -1) return null;
    const updated: BaseRecord = {
      ...db[collection][idx],
      ...updates,
      id: db[collection][idx].id,
      updatedAt: new Date().toISOString(),
    };
    db[collection][idx] = updated;
    await persistLocalDb();
    return structuredClone(updated) as T;
  },

  async upsertByField<T extends BaseRecord>(
    collection: CollectionName,
    field: string,
    value: string,
    payload: Record<string, unknown>
  ): Promise<T> {
    if (getDbMode() === 'mongodb') {
      const model = getMongooseModel(collection);
      const doc = await model
        .findOneAndUpdate(
          { [field]: value },
          { $set: { ...payload, [field]: value } },
          { upsert: true, new: true, runValidators: true }
        )
        .lean();
      return normalizeMongoDoc<T>(doc)!;
    }

    const db = await ensureLocalDb();
    const idx = db[collection].findIndex((r) => r[field] === value);
    const now = new Date().toISOString();
    if (idx === -1) {
      const record: BaseRecord = {
        ...payload,
        [field]: value,
        id: crypto.randomUUID(),
        createdAt: now,
        updatedAt: now,
      };
      db[collection].push(record);
      await persistLocalDb();
      return structuredClone(record) as T;
    }

    const updated: BaseRecord = {
      ...db[collection][idx],
      ...payload,
      [field]: value,
      updatedAt: now,
    };
    db[collection][idx] = updated;
    await persistLocalDb();
    return structuredClone(updated) as T;
  },

  async deleteById(collection: CollectionName, id: string): Promise<boolean> {
    if (getDbMode() === 'mongodb') {
      const model = getMongooseModel(collection);
      try {
        const res = await model.findByIdAndDelete(id);
        return Boolean(res);
      } catch {
        return false;
      }
    }

    const db = await ensureLocalDb();
    const before = db[collection].length;
    db[collection] = db[collection].filter((r) => r.id !== id);
    if (db[collection].length === before) return false;
    await persistLocalDb();
    return true;
  },

  async count(collection: CollectionName, filter: Record<string, unknown> = {}): Promise<number> {
    if (getDbMode() === 'mongodb') {
      const model = getMongooseModel(collection);
      return model.countDocuments(filter);
    }

    const db = await ensureLocalDb();
    return db[collection].filter((r) => matchesFilter(r, filter)).length;
  },
};
