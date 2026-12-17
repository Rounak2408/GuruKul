import mongoose, { Schema, type Document } from 'mongoose';

export interface IGalleryCategory extends Document {
  slug: string;
  name: string;
  description: string;
  displayOrder: number;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GalleryCategorySchema = new Schema<IGalleryCategory>(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    description: { type: String, default: '', trim: true, maxlength: 300 },
    displayOrder: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true, collection: 'GalleryCategories' }
);

export const GalleryCategoryModel = mongoose.model<IGalleryCategory>(
  'GalleryCategory',
  GalleryCategorySchema
);
