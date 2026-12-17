import type { Request, Response, NextFunction } from 'express';
import type { ZodSchema } from 'zod';
import { sanitizePayload } from '../utils/sanitize.js';

export function validateBody<T>(schema: ZodSchema<T>) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Validation failed. Please review the highlighted fields.',
        details: parsed.error.issues.map((issue) => ({
          field: issue.path.join('.'),
          message: issue.message,
        })),
      });
      return;
    }
    req.body = sanitizePayload(parsed.data);
    next();
  };
}
