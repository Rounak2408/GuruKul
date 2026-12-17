import { Router } from 'express';
import { getDbMode } from '../config/database.js';
import { isCloudinaryConfigured } from '../config/cloudinary.js';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'Gurukul Central School Institutional API',
    databaseMode: getDbMode(),
    mediaStorage: isCloudinaryConfigured() ? 'cloudinary' : 'local',
    timestamp: new Date().toISOString(),
  });
});
