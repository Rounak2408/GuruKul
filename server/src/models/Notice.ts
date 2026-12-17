import mongoose, { Schema, type Document } from 'mongoose';

export type NoticeCategory = 'general' | 'admissions' | 'examinations' | 'academic' | 'holiday';
export type PublishStatus = 'draft' | 'published' | 'scheduled' | 'archived';

export interface INotice extends Document {
  title: string;
  summary: string;
  content: string;
  category: NoticeCategory;
  priority: 'normal' | 'important';
  status: PublishStatus;
  publishAt?: Date;
  expiresAt?: Date;
  attachmentUrl?: string;
  createdBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

const NoticeSchema = new Schema<INotice>(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    summary: { type: String, required: true, trim: true, maxlength: 400 },
    content: { type: String, required: true, trim: true, maxlength: 8000 },
    category: {
      type: String,
      enum: ['general', 'admissions', 'examinations', 'academic', 'holiday'],
      default: 'general',
      index: true,
    },
    priority: { type: String, enum: ['normal', 'important'], default: 'normal' },
    status: {
      type: String,
      enum: ['draft', 'published', 'scheduled', 'archived'],
      default: 'published',
      index: true,
    },
    publishAt: { type: Date, default: () => new Date(), index: true },
    expiresAt: { type: Date },
    attachmentUrl: { type: String, trim: true },
    createdBy: { type: String },
  },
  { timestamps: true, collection: 'Notices' }
);

NoticeSchema.index({ status: 1, publishAt: -1 });
NoticeSchema.index({ title: 'text', summary: 'text', content: 'text' });

export const NoticeModel = mongoose.model<INotice>('Notice', NoticeSchema);
