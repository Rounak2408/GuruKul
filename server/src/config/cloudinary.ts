import { v2 as cloudinary } from 'cloudinary';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { env } from './env.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsDir = path.resolve(__dirname, '../../uploads');

export function isCloudinaryConfigured(): boolean {
  return Boolean(env.cloudinary.cloudName && env.cloudinary.apiKey && env.cloudinary.apiSecret);
}

if (isCloudinaryConfigured()) {
  cloudinary.config({
    cloud_name: env.cloudinary.cloudName,
    api_key: env.cloudinary.apiKey,
    api_secret: env.cloudinary.apiSecret,
    secure: true,
  });
}

export interface UploadedImageResult {
  url: string;
  publicId: string;
  storage: 'cloudinary' | 'local';
  format: string;
  bytes: number;
}

export async function uploadSchoolImage(
  buffer: Buffer,
  originalName: string,
  mimeType: string,
  subFolder = 'gallery'
): Promise<UploadedImageResult> {
  if (isCloudinaryConfigured()) {
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: `${env.cloudinary.folder}/${subFolder}`,
          resource_type: 'image',
          format: 'webp',
          transformation: [{ quality: 'auto:good', fetch_format: 'auto' }],
        },
        (error, result) => {
          if (error || !result) return reject(error || new Error('Cloudinary upload failed'));
          resolve({
            url: result.secure_url,
            publicId: result.public_id,
            storage: 'cloudinary',
            format: result.format,
            bytes: result.bytes,
          });
        }
      );
      stream.end(buffer);
    });
  }

  await fs.mkdir(uploadsDir, { recursive: true });
  const extMap: Record<string, string> = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
    'image/avif': '.avif',
  };
  const ext = extMap[mimeType] || path.extname(originalName).toLowerCase() || '.jpg';
  const safeSlug = path
    .basename(originalName, path.extname(originalName))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40) || 'school-photo';
  const filename = `${safeSlug}-${crypto.randomBytes(4).toString('hex')}${ext}`;
  const fullPath = path.join(uploadsDir, filename);
  await fs.writeFile(fullPath, buffer);

  return {
    url: `/uploads/${filename}`,
    publicId: filename,
    storage: 'local',
    format: ext.replace('.', ''),
    bytes: buffer.length,
  };
}

export async function deleteSchoolImage(publicId?: string | null, storage?: string): Promise<void> {
  if (!publicId) return;
  if (storage === 'cloudinary' && isCloudinaryConfigured()) {
    try {
      await cloudinary.uploader.destroy(publicId);
    } catch (err) {
      console.warn('[Media] Cloudinary deletion warning:', err);
    }
    return;
  }
  if (storage === 'local') {
    const safeName = path.basename(publicId);
    try {
      await fs.unlink(path.join(uploadsDir, safeName));
    } catch {
      // Ignore if already removed
    }
  }
}
