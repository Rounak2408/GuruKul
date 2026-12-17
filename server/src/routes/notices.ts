import { Router } from 'express';
import { z } from 'zod';
import { dataStore, type BaseRecord } from '../repositories/dataStore.js';
import { requireAuth } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { recordAuditLog } from '../utils/audit.js';

export const noticesRouter = Router();

interface NoticeRecord extends BaseRecord {
  title: string;
  summary: string;
  content: string;
  category: 'general' | 'admissions' | 'examinations' | 'academic' | 'holiday';
  priority: 'normal' | 'important';
  status: 'draft' | 'published' | 'scheduled' | 'archived';
  publishAt: string;
  expiresAt?: string;
  attachmentUrl?: string;
}

const noticeSchema = z.object({
  title: z.string().trim().min(4, 'Notice title must be at least 4 characters.').max(200),
  summary: z.string().trim().min(10, 'Summary must be at least 10 characters.').max(400),
  content: z.string().trim().min(10, 'Notice details are required.').max(8000),
  category: z.enum(['general', 'admissions', 'examinations', 'academic', 'holiday']).default('general'),
  priority: z.enum(['normal', 'important']).default('normal'),
  status: z.enum(['draft', 'published', 'scheduled', 'archived']).default('published'),
  publishAt: z.string().optional(),
  expiresAt: z.string().optional(),
  attachmentUrl: z.string().url().optional().or(z.literal('')),
});

// Public notices (published & live by schedule)
noticesRouter.get('/', async (req, res, next) => {
  try {
    const category = typeof req.query.category === 'string' && req.query.category !== 'all' ? req.query.category : undefined;
    const search = typeof req.query.search === 'string' ? req.query.search.trim().toLowerCase() : '';
    const now = Date.now();

    let items = await dataStore.list<NoticeRecord>('Notices', {}, 'publishAt', 'desc');
    items = items.filter((n) => {
      if (n.status === 'published') return true;
      if (n.status === 'scheduled' && n.publishAt && new Date(n.publishAt).getTime() <= now) return true;
      return false;
    });

    if (category) items = items.filter((n) => n.category === category);
    if (search) {
      items = items.filter(
        (n) =>
          n.title.toLowerCase().includes(search) ||
          n.summary.toLowerCase().includes(search) ||
          n.content.toLowerCase().includes(search)
      );
    }

    res.json({ items });
  } catch (err) {
    next(err);
  }
});

// Admin list (all statuses)
noticesRouter.get('/admin/all', requireAuth, async (_req, res, next) => {
  try {
    const items = await dataStore.list<NoticeRecord>('Notices', {}, 'createdAt', 'desc');
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

noticesRouter.post('/', requireAuth, validateBody(noticeSchema), async (req, res, next) => {
  try {
    const created = await dataStore.create<NoticeRecord>('Notices', {
      ...req.body,
      publishAt: req.body.publishAt || new Date().toISOString(),
      createdBy: req.admin!.email,
    });

    await recordAuditLog({
      req,
      action: 'CREATE',
      resource: 'Notices',
      resourceId: created.id,
      details: { title: created.title, status: created.status },
    });

    res.status(201).json({ notice: created });
  } catch (err) {
    next(err);
  }
});

noticesRouter.put('/:id', requireAuth, validateBody(noticeSchema.partial()), async (req, res, next) => {
  try {
    const id = String(req.params.id);
    const updated = await dataStore.updateById<NoticeRecord>('Notices', id, req.body);
    if (!updated) {
      res.status(404).json({ error: 'Notice not found.' });
      return;
    }

    await recordAuditLog({
      req,
      action: 'UPDATE',
      resource: 'Notices',
      resourceId: updated.id,
      details: { title: updated.title, status: updated.status },
    });

    res.json({ notice: updated });
  } catch (err) {
    next(err);
  }
});

noticesRouter.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    const id = String(req.params.id);
    const deleted = await dataStore.deleteById('Notices', id);
    if (!deleted) {
      res.status(404).json({ error: 'Notice not found.' });
      return;
    }

    await recordAuditLog({
      req,
      action: 'DELETE',
      resource: 'Notices',
      resourceId: id,
    });

    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});
