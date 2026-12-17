import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { env } from './config/env.js';
import { connectDatabase } from './config/database.js';
import { ensureSeedData } from './utils/seed.js';
import { generalApiLimiter } from './middleware/rateLimiter.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { healthRouter } from './routes/health.js';
import { authRouter } from './routes/auth.js';
import { enquiriesRouter } from './routes/enquiries.js';
import { noticesRouter } from './routes/notices.js';
import { eventsRouter } from './routes/events.js';
import { galleryRouter } from './routes/gallery.js';
import { contentRouter } from './routes/content.js';
import { contactRouter } from './routes/contact.js';
import { dashboardRouter } from './routes/dashboard.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.resolve(__dirname, '../uploads');

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || env.corsOrigins.includes(origin)) {
          callback(null, true);
        } else {
          callback(new Error(`Origin ${origin} not allowed by CORS policy.`));
        }
      },
      credentials: true,
    })
  );

  app.use(morgan(env.isProd ? 'combined' : 'dev'));
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true, limit: '1mb' }));
  app.use(cookieParser());

  // Serve locally uploaded gallery assets when Cloudinary is not configured
  app.use('/uploads', express.static(uploadsDir, { maxAge: '7d' }));

  app.use('/api', generalApiLimiter);
  app.use('/api/health', healthRouter);
  app.use('/api/auth', authRouter);
  app.use('/api/enquiries', enquiriesRouter);
  app.use('/api/notices', noticesRouter);
  app.use('/api/events', eventsRouter);
  app.use('/api/gallery', galleryRouter);
  app.use('/api/content', contentRouter);
  app.use('/api/contact', contactRouter);
  app.use('/api/dashboard', dashboardRouter);

  app.use('/api', notFoundHandler);
  app.use(errorHandler);

  return app;
}

async function bootstrap() {
  await connectDatabase();
  await ensureSeedData();
  const app = createApp();
  app.listen(env.port, () => {
    console.info(`[Server] Gurukul Central School API listening on http://localhost:${env.port}`);
  });
}

bootstrap().catch((err) => {
  console.error('[Server] Failed to start:', err);
  process.exit(1);
});
