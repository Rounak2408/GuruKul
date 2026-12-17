import { Router } from 'express';
import { dataStore } from '../repositories/dataStore.js';
import { requireAuth } from '../middleware/auth.js';
import { getDbMode } from '../config/database.js';
import { isCloudinaryConfigured } from '../config/cloudinary.js';

export const dashboardRouter = Router();

dashboardRouter.get('/overview', requireAuth, async (_req, res, next) => {
  try {
    const [
      totalEnquiries,
      newEnquiries,
      totalNotices,
      publishedNotices,
      totalEvents,
      publishedEvents,
      totalGalleryImages,
      publishedGalleryImages,
      unreadMessages,
      recentNotices,
      recentEnquiries,
      recentAuditLogs,
    ] = await Promise.all([
      dataStore.count('AdmissionEnquiries'),
      dataStore.count('AdmissionEnquiries', { status: 'new' }),
      dataStore.count('Notices'),
      dataStore.count('Notices', { status: 'published' }),
      dataStore.count('Events'),
      dataStore.count('Events', { status: 'published' }),
      dataStore.count('GalleryImages'),
      dataStore.count('GalleryImages', { published: true }),
      dataStore.count('ContactMessages', { status: 'unread' }),
      dataStore.list('Notices', {}, 'createdAt', 'desc'),
      dataStore.list('AdmissionEnquiries', {}, 'createdAt', 'desc'),
      dataStore.list('AuditLogs', {}, 'createdAt', 'desc'),
    ]);

    res.json({
      stats: {
        totalEnquiries,
        newEnquiries,
        totalNotices,
        publishedNotices,
        totalEvents,
        publishedEvents,
        totalGalleryImages,
        publishedGalleryImages,
        unreadMessages,
      },
      system: {
        databaseMode: getDbMode(),
        mediaStorage: isCloudinaryConfigured() ? 'cloudinary' : 'local',
      },
      recentNotices: recentNotices.slice(0, 5),
      recentEnquiries: recentEnquiries.slice(0, 5),
      recentAuditLogs: recentAuditLogs.slice(0, 15),
    });
  } catch (err) {
    next(err);
  }
});

dashboardRouter.get('/audit-logs', requireAuth, async (_req, res, next) => {
  try {
    const items = await dataStore.list('AuditLogs', {}, 'createdAt', 'desc');
    res.json({ items: items.slice(0, 100) });
  } catch (err) {
    next(err);
  }
});
