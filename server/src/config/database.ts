import mongoose from 'mongoose';
import { env } from './env.js';

let dbMode: 'mongodb' | 'local' = 'local';

export function getDbMode(): 'mongodb' | 'local' {
  return dbMode;
}

export async function connectDatabase(): Promise<'mongodb' | 'local'> {
  if (env.useLocalStore || !env.mongoUri || env.mongoUri.includes('<username>')) {
    dbMode = 'local';
    console.info('[DB] Running with local JSON persistence store (server/data/local-db.json). Configure MONGODB_URI for MongoDB Atlas.');
    return dbMode;
  }

  try {
    await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    dbMode = 'mongodb';
    console.info('[DB] Connected to MongoDB Atlas successfully.');
    return dbMode;
  } catch (err) {
    if (env.isProd) {
      console.error('[DB] Fatal: Unable to connect to MongoDB in production.', err);
      throw err;
    }
    dbMode = 'local';
    console.warn('[DB] MongoDB unreachable in development; falling back to local JSON store.');
    return dbMode;
  }
}
