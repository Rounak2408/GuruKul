import { Router } from 'express';
import multer from 'multer';
import { z } from 'zod';
import { dataStore, type BaseRecord } from '../repositories/dataStore.js';
import { requireAuth } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { deleteSchoolImage, uploadSchoolImage } from '../config/cloudinary.js';
import { sanitizeString } from '../utils/sanitize.js';
import { recordAuditLog } from '../utils/audit.js';

export const galleryRouter = Router();

const ALLOWED_MIME = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif']);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME.has(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPEG, PNG, WebP, and AVIF images are permitted.'));
    }
  },
});

interface GalleryCategoryRecord extends BaseRecord {
  slug: string;
  name: string;
  description: string;
  displayOrder: number;
  active: boolean;
}

interface GalleryImageRecord extends BaseRecord {
  title: string;
  caption: string;
  altText: string;
  categorySlug: string;
  imageUrl: string;
  publicId?: string;
  storage: 'cloudinary' | 'local' | 'external';
  verificationStatus: 'verified' | 'pending';
  permissionStatus: 'authorized' | 'pending_school_release';
  sourceNote?: string;
  published: boolean;
  displayOrder: number;
}

const updateImageSchema = z.object({
  title: z.string().trim().min(2).max(140).optional(),
  caption: z.string().trim().max(400).optional(),
  altText: z.string().trim().min(4).max(240).optional(),
  categorySlug: z.string().trim().min(2).max(60).optional(),
  published: z.boolean().optional(),
  verificationStatus: z.enum(['verified', 'pending']).optional(),
  permissionStatus: z.enum(['authorized', 'pending_school_release']).optional(),
  sourceNote: z.string().trim().max(240).optional(),
});

// Public categories + published images
galleryRouter.get('/categories', async (_req, res, next) => {
  try {
    const categories = await dataStore.list<GalleryCategoryRecord>(
      'GalleryCategories',
      { active: true },
      'displayOrder',
      'asc'
    );
    res.json({ categories });
  } catch (err) {
    next(err);
  }
});

galleryRouter.get('/', async (req, res, next) => {
  try {
    const category = typeof req.query.category === 'string' && req.query.category !== 'all'
      ? req.query.category.toLowerCase()
      : undefined;

    const filter: Record<string, unknown> = { published: true };
    if (category) filter.categorySlug = category;

    const [categories, images] = await Promise.all([
      dataStore.list<GalleryCategoryRecord>('GalleryCategories', { active: true }, 'displayOrder', 'asc'),
      dataStore.list<GalleryImageRecord>('GalleryImages', filter, 'createdAt', 'desc'),
    ]);

    res.json({ categories, images });
  } catch (err) {
    next(err);
  }
});

// Admin all images
galleryRouter.get('/admin/all', requireAuth, async (_req, res, next) => {
  try {
    const [categories, images] = await Promise.all([
      dataStore.list<GalleryCategoryRecord>('GalleryCategories', {}, 'displayOrder', 'asc'),
      dataStore.list<GalleryImageRecord>('GalleryImages', {}, 'createdAt', 'desc'),
    ]);
    res.json({ categories, images });
  } catch (err) {
    next(err);
  }
});

// Admin secure upload (file via multipart OR verified URL)
galleryRouter.post('/upload', requireAuth, upload.single('image'), async (req, res, next) => {
  try {
    const title = sanitizeString(String(req.body.title || ''));
    const caption = sanitizeString(String(req.body.caption || ''));
    const altText = sanitizeString(String(req.body.altText || title));
    const categorySlug = sanitizeString(String(req.body.categorySlug || 'campus')).toLowerCase();
    const published = req.body.published !== 'false' && req.body.published !== false;
    const sourceNote = sanitizeString(String(req.body.sourceNote || 'Official School Archive'));

    if (!title || title.length < 2) {
      res.status(400).json({ error: 'A descriptive image title is required.' });
      return;
    }

    let imageUrl = '';
    let publicId: string | undefined;
    let storage: 'cloudinary' | 'local' | 'external' = 'cloudinary';

    if (req.file) {
      const uploaded = await uploadSchoolImage(
        req.file.buffer,
        req.file.originalname,
        req.file.mimetype,
        categorySlug
      );
      imageUrl = uploaded.url;
      publicId = uploaded.publicId;
      storage = uploaded.storage;
    } else if (typeof req.body.imageUrl === 'string' && /^https?:\/\//i.test(req.body.imageUrl.trim())) {
      imageUrl = req.body.imageUrl.trim();
      storage = 'external';
    } else {
      res.status(400).json({ error: 'Please upload an image file (JPEG/PNG/WebP/AVIF, max 5 MB) or provide a valid https image URL.' });
      return;
    }

    const created = await dataStore.create<GalleryImageRecord>('GalleryImages', {
      title,
      caption,
      altText: altText || title,
      categorySlug,
      imageUrl,
      publicId,
      storage,
      verificationStatus: 'verified',
      permissionStatus: 'authorized',
      sourceNote,
      published,
      displayOrder: 0,
      uploadedBy: req.admin!.email,
    });

    await recordAuditLog({
      req,
      action: 'UPLOAD',
      resource: 'GalleryImages',
      resourceId: created.id,
      details: { title: created.title, categorySlug, storage },
    });

    res.status(201).json({ image: created });
  } catch (err) {
    next(err);
  }
});

galleryRouter.patch('/:id', requireAuth, validateBody(updateImageSchema), async (req, res, next) => {
  try {
    const id = String(req.params.id);
    const updated = await dataStore.updateById<GalleryImageRecord>('GalleryImages', id, req.body);
    if (!updated) {
      res.status(404).json({ error: 'Gallery image not found.' });
      return;
    }

    await recordAuditLog({
      req,
      action: 'UPDATE',
      resource: 'GalleryImages',
      resourceId: updated.id,
      details: { published: updated.published, categorySlug: updated.categorySlug },
    });

    res.json({ image: updated });
  } catch (err) {
    next(err);
  }
});

galleryRouter.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    const id = String(req.params.id);
    const existing = await dataStore.findById<GalleryImageRecord>('GalleryImages', id);
    if (!existing) {
      res.status(404).json({ error: 'Gallery image not found.' });
      return;
    }

    await deleteSchoolImage(existing.publicId, existing.storage);
    await dataStore.deleteById('GalleryImages', existing.id);

    await recordAuditLog({
      req,
      action: 'DELETE',
      resource: 'GalleryImages',
      resourceId: existing.id,
      details: { title: existing.title },
    });

    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});
