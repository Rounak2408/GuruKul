export interface SiteContent {
  announcement: {
    enabled: boolean;
    label: string;
    text: string;
    linkText: string;
    linkUrl: string;
  };
  homepageIntro: {
    eyebrow: string;
    heading: string;
    body: string;
    secondaryBody: string;
  };
  principalMessage: {
    name: string;
    designation: string;
    verificationStatus: 'pending' | 'verified';
    quote: string;
    message: string;
    signatureText: string;
  };
  contact: {
    address: string;
    phone: string;
    email: string;
    officeHours: string;
    mapEmbedNote: string;
  };
  social: {
    facebook: string;
    instagram: string;
    googleProfile: string;
    schoolDirectory: string;
  };
  mediaOverrides: Record<string, string>;
}

export interface NoticeItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: 'general' | 'admissions' | 'examinations' | 'academic' | 'holiday';
  priority: 'normal' | 'important';
  status: 'draft' | 'published' | 'scheduled' | 'archived';
  publishAt: string;
  expiresAt?: string;
  attachmentUrl?: string;
  createdAt: string;
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  eventDate: string;
  location: string;
  category: 'announcement' | 'academic' | 'cultural' | 'sports' | 'celebration';
  coverImageUrl?: string;
  coverImageAlt?: string;
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
  createdAt: string;
}

export interface GalleryCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  displayOrder: number;
  active: boolean;
}

export interface GalleryImage {
  id: string;
  title: string;
  caption: string;
  altText: string;
  categorySlug: string;
  imageUrl: string;
  storage: 'cloudinary' | 'local' | 'external';
  verificationStatus: 'verified' | 'pending';
  permissionStatus: 'authorized' | 'pending_school_release';
  sourceNote?: string;
  published: boolean;
  createdAt: string;
}

export interface AdmissionEnquiry {
  id: string;
  referenceCode: string;
  parentName: string;
  contactNumber: string;
  email: string;
  studentName: string;
  applyingClass: string;
  message: string;
  status: 'new' | 'contacted' | 'scheduled' | 'admitted' | 'archived';
  internalNotes: string;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied' | 'archived';
  createdAt: string;
}

export interface AuditLogItem {
  id: string;
  actorEmail: string;
  actorRole: string;
  action: string;
  resource: string;
  resourceId?: string;
  details?: Record<string, unknown>;
  createdAt: string;
}

export interface AdminProfile {
  id: string;
  email: string;
  name: string;
  role: 'super_admin' | 'editor';
}

export interface DashboardOverview {
  stats: {
    totalEnquiries: number;
    newEnquiries: number;
    totalNotices: number;
    publishedNotices: number;
    totalEvents: number;
    publishedEvents: number;
    totalGalleryImages: number;
    publishedGalleryImages: number;
    unreadMessages: number;
  };
  system: {
    databaseMode: 'mongodb' | 'local';
    mediaStorage: 'cloudinary' | 'local';
  };
  recentNotices: NoticeItem[];
  recentEnquiries: AdmissionEnquiry[];
  recentAuditLogs: AuditLogItem[];
}
