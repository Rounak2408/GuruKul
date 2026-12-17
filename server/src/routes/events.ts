import { Router } from 'express';
import { z } from 'zod';
import { dataStore, type BaseRecord } from '../repositories/dataStore.js';
import { requireAuth } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { slugify } from '../utils/sanitize.js';
import { recordAuditLog } from '../utils/audit.js';

export const eventsRouter = Router();

interface EventRecord extends BaseRecord {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  eventDate: string;
  location: string;
  category: 'announcement' | 'academic' | 'cultural' | 'sports' | 'celebration';
  coverImageUrl?: string;
  coverImageAlt?: string;
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
}

const eventSchema = z.object({
  title: z.string().trim().min(4, 'Event title is required.').max(200),
  slug: z.string().trim().optional(),
  excerpt: z.string().trim().min(10, 'Excerpt is required.').max(450),
  body: z.string().trim().min(15, 'Event description is required.').max(12000),
  eventDate: z.string().min(4, 'Event date is required.'),
  location: z.string().trim().max(200).optional().default('Gurukul Central School Campus, Ghosi'),
  category: z.enum(['announcement', 'academic', 'cultural', 'sports', 'celebration']).default('announcement'),
  coverImageUrl: z.string().trim().optional().default(''),
  coverImageAlt: z.string().trim().max(240).optional().default(''),
  status: z.enum(['draft', 'published', 'archived']).default('published'),
  featured: z.boolean().optional().default(false),
});

eventsRouter.get('/', async (req, res, next) => {
  try {
    const category = typeof req.query.category === 'string' && req.query.category !== 'all' ? req.query.category : undefined;
    let items = await dataStore.list<EventRecord>('Events', { status: 'published' }, 'eventDate', 'desc');
    if (category) items = items.filter((e) => e.category === category);
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

eventsRouter.get('/admin/all', requireAuth, async (_req, res, next) => {
  try {
    const items = await dataStore.list<EventRecord>('Events', {}, 'eventDate', 'desc');
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

eventsRouter.get('/:slug', async (req, res, next) => {
  try {
    const slug = String(req.params.slug).toLowerCase();
    const item = await dataStore.findOne<EventRecord>('Events', {
      slug,
      status: 'published',
    });
    if (!item) {
      res.status(404).json({ error: 'News article or event not found.' });
      return;
    }
    res.json({ event: item });
  } catch (err) {
    next(err);
  }
});

eventsRouter.post('/', requireAuth, validateBody(eventSchema), async (req, res, next) => {
  try {
    let baseSlug = slugify(req.body.slug || req.body.title) || `event-${Date.now()}`;
    const existing = await dataStore.findOne<EventRecord>('Events', { slug: baseSlug });
    if (existing) {
      baseSlug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;
    }

    const created = await dataStore.create<EventRecord>('Events', {
      ...req.body,
      slug: baseSlug,
      createdBy: req.admin!.email,
    });

    await recordAuditLog({
      req,
      action: 'CREATE',
      resource: 'Events',
      resourceId: created.id,
      details: { title: created.title, slug: created.slug },
    });

    res.status(201).json({ event: created });
  } catch (err) {
    next(err);
  }
});

eventsRouter.put('/:id', requireAuth, validateBody(eventSchema.partial()), async (req, res, next) => {
  try {
    const id = String(req.params.id);
    const updated = await dataStore.updateById<EventRecord>('Events', id, req.body);
    if (!updated) {
      res.status(404).json({ error: 'Event not found.' });
      return;
    }

    await recordAuditLog({
      req,
      action: 'UPDATE',
      resource: 'Events',
      resourceId: updated.id,
      details: { title: updated.title, status: updated.status },
    });

    res.json({ event: updated });
  } catch (err) {
    next(err);
  }
});

eventsRouter.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    const id = String(req.params.id);
    const deleted = await dataStore.deleteById('Events', id);
    if (!deleted) {
      res.status(404).json({ error: 'Event not found.' });
      return;
    }

    await recordAuditLog({
      req,
      action: 'DELETE',
      resource: 'Events',
      resourceId: id,
    });

    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});
