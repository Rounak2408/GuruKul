import mongoose, { Schema, type Document } from 'mongoose';

export interface IPageContent extends Document {
  key: string;
  data: Record<string, unknown>;
  updatedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

const PageContentSchema = new Schema<IPageContent>(
  {
    key: { type: String, required: true, unique: true, trim: true, index: true },
    data: { type: Schema.Types.Mixed, required: true },
    updatedBy: { type: String },
  },
  { timestamps: true, collection: 'Pages' }
);

export const PageContentModel = mongoose.model<IPageContent>('PageContent', PageContentSchema);
