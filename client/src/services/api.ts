import type {
  AdminProfile,
  AdmissionEnquiry,
  AuditLogItem,
  ContactMessage,
  DashboardOverview,
  EventItem,
  GalleryCategory,
  GalleryImage,
  NoticeItem,
  SiteContent,
} from '../types';

const API_BASE = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') || '/api';

export class ApiError extends Error {
  status: number;
  details?: Array<{ field: string; message: string }>;

  constructor(message: string, status: number, details?: Array<{ field: string; message: string }>) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = sessionStorage.getItem('gcs_admin_token');
  const headers = new Headers(options.headers || {});
  if (!(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    credentials: 'include',
  });

  if (!res.ok) {
    let payload: { error?: string; details?: Array<{ field: string; message: string }> } = {};
    try {
      payload = await res.json();
    } catch {
      // Ignore non-JSON error bodies
    }
    throw new ApiError(payload.error || `Request failed (${res.status})`, res.status, payload.details);
  }

  if (res.status === 204) return undefined as T;
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new ApiError('Backend API endpoint is unavailable.', 503);
  }
  return res.json() as Promise<T>;
}

export const api = {
  // Public Content
  getSiteContent: () => request<{ content: SiteContent }>('/content'),
  getNotices: (params?: { category?: string; search?: string }) => {
    const qs = new URLSearchParams();
    if (params?.category && params.category !== 'all') qs.set('category', params.category);
    if (params?.search) qs.set('search', params.search);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return request<{ items: NoticeItem[] }>(`/notices${suffix}`);
  },
  getEvents: (category?: string) => {
    const suffix = category && category !== 'all' ? `?category=${encodeURIComponent(category)}` : '';
    return request<{ items: EventItem[] }>(`/events${suffix}`);
  },
  getEventBySlug: (slug: string) => request<{ event: EventItem }>(`/events/${encodeURIComponent(slug)}`),
  getGallery: (category?: string) => {
    const suffix = category && category !== 'all' ? `?category=${encodeURIComponent(category)}` : '';
    return request<{ categories: GalleryCategory[]; images: GalleryImage[] }>(`/gallery${suffix}`);
  },

  // Public Forms
  submitAdmissionEnquiry: (payload: {
    parentName: string;
    contactNumber: string;
    email: string;
    studentName: string;
    applyingClass: string;
    message: string;
    website?: string;
  }) =>
    request<{
      message: string;
      enquiry: { id: string; referenceCode: string; studentName: string; applyingClass: string; createdAt: string };
    }>('/enquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  submitContactMessage: (payload: {
    name: string;
    email: string;
    phone?: string;
    subject: string;
    message: string;
    website?: string;
  }) =>
    request<{ message: string; id: string }>('/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  // Auth
  login: (email: string, password: string) =>
    request<{ admin: AdminProfile; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  logout: () => request<{ success: boolean }>('/auth/logout', { method: 'POST' }),
  getMe: () => request<{ admin: AdminProfile }>('/auth/me'),

  // Admin Dashboard
  getDashboardOverview: () => request<DashboardOverview>('/dashboard/overview'),
  getAuditLogs: () => request<{ items: AuditLogItem[] }>('/dashboard/audit-logs'),

  // Admin Enquiries
  getAdminEnquiries: (params?: { status?: string; search?: string; page?: number }) => {
    const qs = new URLSearchParams();
    if (params?.status) qs.set('status', params.status);
    if (params?.search) qs.set('search', params.search);
    if (params?.page) qs.set('page', String(params.page));
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return request<{
      items: AdmissionEnquiry[];
      pagination: { page: number; limit: number; total: number; pages: number };
    }>(`/enquiries${suffix}`);
  },
  updateEnquiry: (id: string, payload: { status?: AdmissionEnquiry['status']; internalNotes?: string }) =>
    request<{ enquiry: AdmissionEnquiry }>(`/enquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  deleteEnquiry: (id: string) => request<{ success: boolean }>(`/enquiries/${id}`, { method: 'DELETE' }),
  exportEnquiriesCsvUrl: () => `${API_BASE}/enquiries/export/csv`,

  // Admin Notices
  getAdminNotices: () => request<{ items: NoticeItem[] }>('/notices/admin/all'),
  createNotice: (payload: Partial<NoticeItem>) =>
    request<{ notice: NoticeItem }>('/notices', { method: 'POST', body: JSON.stringify(payload) }),
  updateNotice: (id: string, payload: Partial<NoticeItem>) =>
    request<{ notice: NoticeItem }>(`/notices/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteNotice: (id: string) => request<{ success: boolean }>(`/notices/${id}`, { method: 'DELETE' }),

  // Admin Events
  getAdminEvents: () => request<{ items: EventItem[] }>('/events/admin/all'),
  createEvent: (payload: Partial<EventItem>) =>
    request<{ event: EventItem }>('/events', { method: 'POST', body: JSON.stringify(payload) }),
  updateEvent: (id: string, payload: Partial<EventItem>) =>
    request<{ event: EventItem }>(`/events/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  deleteEvent: (id: string) => request<{ success: boolean }>(`/events/${id}`, { method: 'DELETE' }),

  // Admin Gallery
  getAdminGallery: () =>
    request<{ categories: GalleryCategory[]; images: GalleryImage[] }>('/gallery/admin/all'),
  uploadGalleryImage: (formData: FormData) =>
    request<{ image: GalleryImage }>('/gallery/upload', { method: 'POST', body: formData }),
  updateGalleryImage: (id: string, payload: Partial<GalleryImage>) =>
    request<{ image: GalleryImage }>(`/gallery/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteGalleryImage: (id: string) => request<{ success: boolean }>(`/gallery/${id}`, { method: 'DELETE' }),

  // Admin Site Content & Contact Messages
  updateSiteContent: (payload: Partial<SiteContent>) =>
    request<{ content: SiteContent }>('/content', { method: 'PUT', body: JSON.stringify(payload) }),
  getContactMessages: () => request<{ items: ContactMessage[] }>('/contact'),
  updateContactMessageStatus: (id: string, status: ContactMessage['status']) =>
    request<{ messageItem: ContactMessage }>(`/contact/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
};
