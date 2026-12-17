import mongoose, { Schema, type Document } from 'mongoose';

export type AdminRole = 'super_admin' | 'editor';

export interface IAdminUser extends Document {
  email: string;
  passwordHash: string;
  name: string;
  role: AdminRole;
  active: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const AdminUserSchema = new Schema<IAdminUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    role: { type: String, enum: ['super_admin', 'editor'], default: 'editor', required: true },
    active: { type: Boolean, default: true },
    lastLoginAt: { type: Date },
  },
  { timestamps: true, collection: 'AdminUsers' }
);

export const AdminUserModel = mongoose.model<IAdminUser>('AdminUser', AdminUserSchema);
