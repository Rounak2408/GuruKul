import type { Request, Response, NextFunction } from 'express';
import { env } from '../config/env.js';

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({ error: 'API endpoint not found.' });
}

export function errorHandler(
  err: Error & { status?: number; code?: string },
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  console.error('[Server Error]', err);
  if (err.code === 'LIMIT_FILE_SIZE') {
    res.status(400).json({ error: 'Image file exceeds the 5 MB upload limit.' });
    return;
  }
  const status = err.status || 500;
  res.status(status).json({
    error: status === 500 && env.isProd ? 'An unexpected server error occurred.' : err.message,
  });
}
