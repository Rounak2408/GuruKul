import { Router } from 'express';
import crypto from 'node:crypto';
import { z } from 'zod';
import { dataStore, type BaseRecord } from '../repositories/dataStore.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { formSubmissionLimiter } from '../middleware/rateLimiter.js';
import { validateBody } from '../middleware/validate.js';
import { escapeCsvCell } from '../utils/sanitize.js';
import { recordAuditLog } from '../utils/audit.js';

export const enquiriesRouter = Router();

interface EnquiryRecord extends BaseRecord {
  referenceCode: string;
  parentName: string;
  contactNumber: string;
  email: string;
  studentName: string;
  applyingClass: string;
  message: string;
  status: 'new' | 'contacted' | 'scheduled' | 'admitted' | 'archived';
  internalNotes: string;
}

const createEnquirySchema = z.object({
  parentName: z.string().trim().min(2, 'Parent or guardian name is required.').max(120),
  contactNumber: z
    .string()
    .trim()
    .regex(/^(\+91[\s-]?)?[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number.'),
  email: z.string().trim().email('Enter a valid email address.').max(160),
  studentName: z.string().trim().min(2, 'Student name is required.').max(120),
  applyingClass: z.string().trim().min(2, 'Please select an applying class.').max(60),
  message: z.string().trim().max(2000).optional().default(''),
  website: z.string().optional().default(''), // Honeypot anti-spam trap
});

const updateEnquirySchema = z.object({
  status: z.enum(['new', 'contacted', 'scheduled', 'admitted', 'archived']).optional(),
  internalNotes: z.string().max(3000).optional(),
});

// Public submission
enquiriesRouter.post(
  '/',
  formSubmissionLimiter,
  validateBody(createEnquirySchema),
  async (req, res, next) => {
    try {
      // Silent honeypot check
      if (req.body.website && String(req.body.website).trim().length > 0) {
        res.status(201).json({
          message: 'Enquiry received.',
          referenceCode: 'GCS-RECEIVED',
        });
        return;
      }

      const year = new Date().getFullYear();
      const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
      const referenceCode = `GCS-${year}-${suffix}`;
      const ipHash = crypto
        .createHash('sha256')
        .update(req.ip || 'unknown')
        .digest('hex')
        .slice(0, 16);

      const created = await dataStore.create<EnquiryRecord>('AdmissionEnquiries', {
        referenceCode,
        parentName: req.body.parentName,
        contactNumber: req.body.contactNumber,
        email: req.body.email,
        studentName: req.body.studentName,
        applyingClass: req.body.applyingClass,
        message: req.body.message || '',
        status: 'new',
        internalNotes: '',
        sourceIpHash: ipHash,
      });

      res.status(201).json({
        message: 'Your admission enquiry has been recorded by the Gurukul Central School office.',
        enquiry: {
          id: created.id,
          referenceCode: created.referenceCode,
          studentName: created.studentName,
          applyingClass: created.applyingClass,
          createdAt: created.createdAt,
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

// Admin list with search, status filter & pagination
enquiriesRouter.get('/', requireAuth, async (req, res, next) => {
  try {
    const status = typeof req.query.status === 'string' && req.query.status !== 'all' ? req.query.status : undefined;
    const search = typeof req.query.search === 'string' ? req.query.search.trim().toLowerCase() : '';
    const page = Math.max(1, Number(req.query.page || 1));
    const limit = Math.min(100, Math.max(1, Number(req.query.limit || 25)));

    let items = await dataStore.list<EnquiryRecord>(
      'AdmissionEnquiries',
      status ? { status } : {},
      'createdAt',
      'desc'
    );

    if (search) {
      items = items.filter(
        (e) =>
          e.parentName.toLowerCase().includes(search) ||
          e.studentName.toLowerCase().includes(search) ||
          e.referenceCode.toLowerCase().includes(search) ||
          e.contactNumber.toLowerCase().includes(search) ||
          e.email.toLowerCase().includes(search) ||
          e.applyingClass.toLowerCase().includes(search)
      );
    }

    const total = items.length;
    const start = (page - 1) * limit;
    const paginated = items.slice(start, start + limit);

    res.json({
      items: paginated,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) || 1 },
    });
  } catch (err) {
    next(err);
  }
});

// Admin CSV export (super_admin only)
enquiriesRouter.get('/export/csv', requireAuth, requireRole('super_admin'), async (req, res, next) => {
  try {
    const items = await dataStore.list<EnquiryRecord>('AdmissionEnquiries', {}, 'createdAt', 'desc');
    const headers = [
      'Reference Code',
      'Submitted At',
      'Parent/Guardian Name',
      'Contact Number',
      'Email',
      'Student Name',
      'Applying Class',
      'Status',
      'Message',
      'Internal Notes',
    ];
    const rows = items.map((e) =>
      [
        e.referenceCode,
        e.createdAt,
        e.parentName,
        e.contactNumber,
        e.email,
        e.studentName,
        e.applyingClass,
        e.status,
        e.message,
        e.internalNotes,
      ]
        .map(escapeCsvCell)
        .join(',')
    );

    await recordAuditLog({
      req,
      action: 'EXPORT_CSV',
      resource: 'AdmissionEnquiries',
      details: { exportedCount: items.length },
    });

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="gurukul-admission-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`
    );
    res.send([headers.map(escapeCsvCell).join(','), ...rows].join('\n'));
  } catch (err) {
    next(err);
  }
});

// Admin update status & notes
enquiriesRouter.patch('/:id', requireAuth, validateBody(updateEnquirySchema), async (req, res, next) => {
  try {
    const id = String(req.params.id);
    const updated = await dataStore.updateById<EnquiryRecord>('AdmissionEnquiries', id, req.body);
    if (!updated) {
      res.status(404).json({ error: 'Admission enquiry not found.' });
      return;
    }

    await recordAuditLog({
      req,
      action: 'UPDATE',
      resource: 'AdmissionEnquiries',
      resourceId: updated.id,
      details: { status: updated.status },
    });

    res.json({ enquiry: updated });
  } catch (err) {
    next(err);
  }
});

enquiriesRouter.delete('/:id', requireAuth, requireRole('super_admin'), async (req, res, next) => {
  try {
    const id = String(req.params.id);
    const deleted = await dataStore.deleteById('AdmissionEnquiries', id);
    if (!deleted) {
      res.status(404).json({ error: 'Admission enquiry not found.' });
      return;
    }

    await recordAuditLog({
      req,
      action: 'DELETE',
      resource: 'AdmissionEnquiries',
      resourceId: id,
    });

    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});
