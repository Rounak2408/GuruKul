import { Router } from 'express';
import { z } from 'zod';
import { dataStore, type BaseRecord } from '../repositories/dataStore.js';
import { requireAuth } from '../middleware/auth.js';
import { validateBody } from '../middleware/validate.js';
import { DEFAULT_SITE_CONTENT_PAYLOAD } from '../utils/seed.js';
import { recordAuditLog } from '../utils/audit.js';

export const contentRouter = Router();

interface PageContentRecord extends BaseRecord {
  key: string;
  data: typeof DEFAULT_SITE_CONTENT_PAYLOAD;
}

const siteContentSchema = z.object({
  announcement: z
    .object({
      enabled: z.boolean(),
      label: z.string().max(60),
      text: z.string().max(300),
      linkText: z.string().max(80),
      linkUrl: z.string().max(200),
    })
    .optional(),
  homepageIntro: z
    .object({
      eyebrow: z.string().max(120),
      heading: z.string().max(200),
      body: z.string().max(1800),
      secondaryBody: z.string().max(1800),
    })
    .optional(),
  principalMessage: z
    .object({
      name: z.string().max(140),
      designation: z.string().max(140),
      verificationStatus: z.enum(['pending', 'verified']),
      quote: z.string().max(400),
      message: z.string().max(4000),
      signatureText: z.string().max(100),
    })
    .optional(),
  contact: z
    .object({
      address: z.string().max(300),
      phone: z.string().max(120),
      email: z.string().max(160),
      officeHours: z.string().max(180),
      mapEmbedNote: z.string().max(250),
    })
    .optional(),
  social: z
    .object({
      facebook: z.string().max(240),
      instagram: z.string().max(240),
      googleProfile: z.string().max(300),
      schoolDirectory: z.string().max(300),
    })
    .optional(),
  mediaOverrides: z.record(z.string(), z.string()).optional(),
});

contentRouter.get('/', async (_req, res, next) => {
  try {
    const doc = await dataStore.findOne<PageContentRecord>('Pages', { key: 'site_content' });
    res.json({
      content: doc?.data ? { ...DEFAULT_SITE_CONTENT_PAYLOAD, ...doc.data } : DEFAULT_SITE_CONTENT_PAYLOAD,
    });
  } catch (err) {
    next(err);
  }
});

contentRouter.put('/', requireAuth, validateBody(siteContentSchema), async (req, res, next) => {
  try {
    const existing = await dataStore.findOne<PageContentRecord>('Pages', { key: 'site_content' });
    const current = existing?.data ?? DEFAULT_SITE_CONTENT_PAYLOAD;
    const merged = {
      ...current,
      ...req.body,
    };

    const saved = await dataStore.upsertByField<PageContentRecord>('Pages', 'key', 'site_content', {
      data: merged,
      updatedBy: req.admin!.email,
    });

    await recordAuditLog({
      req,
      action: 'UPDATE',
      resource: 'Pages',
      resourceId: 'site_content',
      details: { sectionsUpdated: Object.keys(req.body) },
    });

    res.json({ content: saved.data });
  } catch (err) {
    next(err);
  }
});
