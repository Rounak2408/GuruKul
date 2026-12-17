import { Router } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { dataStore, type BaseRecord } from '../repositories/dataStore.js';
import { AUTH_COOKIE_NAME, requireAuth, signAdminToken } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimiter.js';
import { validateBody } from '../middleware/validate.js';
import { env } from '../config/env.js';
import { recordAuditLog } from '../utils/audit.js';

export const authRouter = Router();

interface AdminRecord extends BaseRecord {
  email: string;
  passwordHash: string;
  name: string;
  role: 'super_admin' | 'editor';
  active: boolean;
}

const loginSchema = z.object({
  email: z.string().email('Enter a valid administrator email address.'),
  password: z.string().min(6, 'Password is required.'),
});

const passwordChangeSchema = z.object({
  currentPassword: z.string().min(6),
  newPassword: z
    .string()
    .min(10, 'New password must be at least 10 characters long.')
    .max(128),
});

authRouter.post('/login', authLimiter, validateBody(loginSchema), async (req, res, next) => {
  try {
    const email = String(req.body.email).toLowerCase().trim();
    const password = String(req.body.password);

    const admin = await dataStore.findOne<AdminRecord>('AdminUsers', { email });
    if (!admin || !admin.active) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const valid = await bcrypt.compare(password, admin.passwordHash);
    if (!valid) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    await dataStore.updateById('AdminUsers', admin.id, { lastLoginAt: new Date().toISOString() });

    const payload = {
      id: admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role,
    };
    const token = signAdminToken(payload);

    res.cookie(AUTH_COOKIE_NAME, token, {
      httpOnly: true,
      secure: env.cookieSecure,
      sameSite: env.cookieSecure ? 'none' : 'lax',
      maxAge: 8 * 60 * 60 * 1000,
    });

    req.admin = payload;
    await recordAuditLog({
      req,
      action: 'LOGIN',
      resource: 'AdminUsers',
      resourceId: admin.id,
    });

    res.json({
      admin: payload,
      token,
    });
  } catch (err) {
    next(err);
  }
});

authRouter.post('/logout', requireAuth, async (req, res, next) => {
  try {
    await recordAuditLog({
      req,
      action: 'LOGOUT',
      resource: 'AdminUsers',
      resourceId: req.admin?.id,
    });
    res.clearCookie(AUTH_COOKIE_NAME, {
      httpOnly: true,
      secure: env.cookieSecure,
      sameSite: env.cookieSecure ? 'none' : 'lax',
    });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

authRouter.get('/me', requireAuth, (req, res) => {
  res.json({ admin: req.admin });
});

authRouter.put(
  '/password',
  requireAuth,
  validateBody(passwordChangeSchema),
  async (req, res, next) => {
    try {
      const admin = await dataStore.findById<AdminRecord>('AdminUsers', req.admin!.id);
      if (!admin) {
        res.status(404).json({ error: 'Administrator account not found.' });
        return;
      }

      const matches = await bcrypt.compare(req.body.currentPassword, admin.passwordHash);
      if (!matches) {
        res.status(400).json({ error: 'Current password is incorrect.' });
        return;
      }

      const nextHash = await bcrypt.hash(req.body.newPassword, 12);
      await dataStore.updateById('AdminUsers', admin.id, { passwordHash: nextHash });

      await recordAuditLog({
        req,
        action: 'UPDATE_PASSWORD',
        resource: 'AdminUsers',
        resourceId: admin.id,
      });

      res.json({ success: true, message: 'Password updated successfully.' });
    } catch (err) {
      next(err);
    }
  }
);
