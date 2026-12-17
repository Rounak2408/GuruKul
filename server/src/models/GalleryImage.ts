import mongoose, { Schema, type Document } from 'mongoose';

export interface IGalleryImage extends Document {
  title: string;
  caption: string;
  altText: string;
  categorySlug: string;
  imageUrl: string;
  publicId?: string;
  storage: 'cloudinary' | 'local' | 'external';
  verificationStatus: 'verified' | 'pending';
  permissionStatus: 'authorized' | 'pending_school_release';
  sourceNote?: string;
  published: boolean;
  displayOrder: number;
  uploadedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

const GalleryImageSchema = new Schema<IGalleryImage>(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    caption: { type: String, default: '', trim: true, maxlength: 400 },
    altText: { type: String, required: true, trim: true, maxlength: 240 },
    categorySlug: { type: String, required: true, lowercase: true, trim: true, index: true },
    imageUrl: { type: String, required: true, trim: true },
    publicId: { type: String },
    storage: { type: String, enum: ['cloudinary', 'local', 'external'], default: 'cloudinary' },
    verificationStatus: { type: String, enum: ['verified', 'pending'], default: 'verified' },
    permissionStatus: {
      type: String,
      enum: ['authorized', 'pending_school_release'],
      default: 'authorized',
    },
    sourceNote: { type: String, default: 'Official School Archive' },
    published: { type: Boolean, default: true, index: true },
    displayOrder: { type: Number, default: 0 },
    uploadedBy: { type: String },
  },
  { timestamps: true, collection: 'GalleryImages' }
);

GalleryImageSchema.index({ published: 1, categorySlug: 1, displayOrder: 1 });

export const GalleryImageModel = mongoose.model<IGalleryImage>('GalleryImage', GalleryImageSchema);
