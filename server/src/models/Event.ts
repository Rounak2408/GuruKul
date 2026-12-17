import mongoose, { Schema, type Document } from 'mongoose';

export type EventCategory = 'announcement' | 'academic' | 'cultural' | 'sports' | 'celebration';

export interface IEvent extends Document {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  eventDate: Date;
  location: string;
  category: EventCategory;
  coverImageUrl?: string;
  coverImageAlt?: string;
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
  createdBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema = new Schema<IEvent>(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    excerpt: { type: String, required: true, trim: true, maxlength: 450 },
    body: { type: String, required: true, trim: true, maxlength: 12000 },
    eventDate: { type: Date, required: true, index: true },
    location: { type: String, default: 'Gurukul Central School Campus, Ghosi', trim: true, maxlength: 200 },
    category: {
      type: String,
      enum: ['announcement', 'academic', 'cultural', 'sports', 'celebration'],
      default: 'announcement',
      index: true,
    },
    coverImageUrl: { type: String, trim: true },
    coverImageAlt: { type: String, trim: true, maxlength: 240 },
    status: { type: String, enum: ['draft', 'published', 'archived'], default: 'published', index: true },
    featured: { type: Boolean, default: false },
    createdBy: { type: String },
  },
  { timestamps: true, collection: 'Events' }
);

EventSchema.index({ status: 1, eventDate: -1 });
EventSchema.index({ title: 'text', excerpt: 'text', body: 'text' });

export const EventModel = mongoose.model<IEvent>('Event', EventSchema);
