import { Router } from 'express';
import { z } from 'zod';
import { dataStore, type BaseRecord } from '../repositories/dataStore.js';
import { requireAuth } from '../middleware/auth.js';
import { formSubmissionLimiter } from '../middleware/rateLimiter.js';
import { validateBody } from '../middleware/validate.js';
import { recordAuditLog } from '../utils/audit.js';

export const contactRouter = Router();

interface ContactRecord extends BaseRecord {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied' | 'archived';
}

const createContactSchema = z.object({
  name: z.string().trim().min(2, 'Please provide your name.').max(120),
  email: z.string().trim().email('Please provide a valid email address.').max(160),
  phone: z.string().trim().max(20).optional().default(''),
  subject: z.string().trim().min(3, 'Please provide a brief subject.').max(180),
  message: z.string().trim().min(10, 'Please enter your message (at least 10 characters).').max(2500),
  website: z.string().optional().default(''),
});

const updateContactSchema = z.object({
  status: z.enum(['unread', 'read', 'replied', 'archived']),
});

contactRouter.post('/', formSubmissionLimiter, validateBody(createContactSchema), async (req, res, next) => {
  try {
    if (req.body.website && String(req.body.website).trim().length > 0) {
      res.status(201).json({ message: 'Message received.' });
      return;
    }

    const created = await dataStore.create<ContactRecord>('ContactMessages', {
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone || '',
      subject: req.body.subject,
      message: req.body.message,
      status: 'unread',
    });

    res.status(201).json({
      message: 'Thank you for contacting Gurukul Central School. Your message has been logged for the school office.',
      id: created.id,
    });
  } catch (err) {
    next(err);
  }
});

contactRouter.get('/', requireAuth, async (_req, res, next) => {
  try {
    const items = await dataStore.list<ContactRecord>('ContactMessages', {}, 'createdAt', 'desc');
    res.json({ items });
  } catch (err) {
    next(err);
  }
});

contactRouter.patch('/:id', requireAuth, validateBody(updateContactSchema), async (req, res, next) => {
  try {
    const id = String(req.params.id);
    const updated = await dataStore.updateById<ContactRecord>('ContactMessages', id, req.body);
    if (!updated) {
      res.status(404).json({ error: 'Contact message not found.' });
      return;
    }

    await recordAuditLog({
      req,
      action: 'UPDATE',
      resource: 'ContactMessages',
      resourceId: updated.id,
      details: { status: updated.status },
    });

    res.json({ messageItem: updated });
  } catch (err) {
    next(err);
  }
});
