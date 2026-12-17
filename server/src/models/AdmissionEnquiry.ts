import mongoose, { Schema, type Document } from 'mongoose';

export type EnquiryStatus = 'new' | 'contacted' | 'scheduled' | 'admitted' | 'archived';

export interface IAdmissionEnquiry extends Document {
  referenceCode: string;
  parentName: string;
  contactNumber: string;
  email: string;
  studentName: string;
  applyingClass: string;
  message: string;
  status: EnquiryStatus;
  internalNotes: string;
  sourceIpHash?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AdmissionEnquirySchema = new Schema<IAdmissionEnquiry>(
  {
    referenceCode: { type: String, required: true, unique: true, index: true },
    parentName: { type: String, required: true, trim: true, maxlength: 120 },
    contactNumber: { type: String, required: true, trim: true, maxlength: 20 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    studentName: { type: String, required: true, trim: true, maxlength: 120 },
    applyingClass: { type: String, required: true, trim: true, maxlength: 60 },
    message: { type: String, default: '', trim: true, maxlength: 2000 },
    status: {
      type: String,
      enum: ['new', 'contacted', 'scheduled', 'admitted', 'archived'],
      default: 'new',
      index: true,
    },
    internalNotes: { type: String, default: '', maxlength: 3000 },
    sourceIpHash: { type: String },
  },
  { timestamps: true, collection: 'AdmissionEnquiries' }
);

AdmissionEnquirySchema.index({ createdAt: -1 });
AdmissionEnquirySchema.index({ parentName: 'text', studentName: 'text', referenceCode: 'text', email: 'text' });

export const AdmissionEnquiryModel = mongoose.model<IAdmissionEnquiry>(
  'AdmissionEnquiry',
  AdmissionEnquirySchema
);
