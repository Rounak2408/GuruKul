import type { Request } from 'express';
import { dataStore } from '../repositories/dataStore.js';

export interface AuditEntryInput {
  req: Request;
  action: string;
  resource: string;
  resourceId?: string;
  details?: Record<string, unknown>;
}

export async function recordAuditLog({
  req,
  action,
  resource,
  resourceId,
  details,
}: AuditEntryInput): Promise<void> {
  const admin = req.admin;
  if (!admin) return;
  try {
    await dataStore.create('AuditLogs', {
      actorId: admin.id,
      actorEmail: admin.email,
      actorRole: admin.role,
      action,
      resource,
      resourceId,
      details,
      ipAddress: req.ip || req.socket.remoteAddress || 'unknown',
    });
  } catch (err) {
    console.warn('[Audit] Failed to write audit log:', err);
  }
}
