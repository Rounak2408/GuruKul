import React, { useEffect, useState, useCallback } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  Calendar,
  Image as ImageIcon,
  UserCheck,
  Settings,
  Mail,
  Shield,
  LogOut,
  Plus,
  Trash2,
  Download,
  Eye,
  EyeOff,
  ExternalLink,
  Check,
  Edit3,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSiteContent } from '../../context/SiteContentContext';
import { api, ApiError } from '../../services/api';
import { SEOHead } from '../../components/ui/SEOHead';
import { SchoolMonogram } from '../../components/ui/SchoolMonogram';
import { LoadingState } from '../../components/ui/LoadingState';
import { Button } from '../../components/ui/Button';
import { SCHOOL_ASSET_LIST } from '../../data/schoolAssets';
import type {
  AdmissionEnquiry,
  AuditLogItem,
  ContactMessage,
  DashboardOverview,
  EventItem,
  GalleryCategory,
  GalleryImage,
  NoticeItem,
  SiteContent,
} from '../../types';

type TabKey =
  | 'overview'
  | 'enquiries'
  | 'notices'
  | 'events'
  | 'gallery'
  | 'content'
  | 'messages'
  | 'audit';

export default function AdminDashboardPage() {
  const { admin, loading: authLoading, logout } = useAuth();
  const { content: liveSiteContent, refresh: refreshPublicSite } = useSiteContent();

  const [tab, setTab] = useState<TabKey>('overview');
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // State per section
  const [overview, setOverview] = useState<DashboardOverview | null>(null);
  const [enquiries, setEnquiries] = useState<AdmissionEnquiry[]>([]);
  const [enquiryFilter, setEnquiryFilter] = useState('all');
  const [enquirySearch, setEnquirySearch] = useState('');
  const [editingNotes, setEditingNotes] = useState<Record<string, string>>({});

  const [notices, setNotices] = useState<NoticeItem[]>([]);
  const [noticeForm, setNoticeForm] = useState({
    id: '',
    title: '',
    summary: '',
    content: '',
    category: 'general' as NoticeItem['category'],
    priority: 'normal' as NoticeItem['priority'],
    status: 'published' as NoticeItem['status'],
    publishAt: new Date().toISOString().slice(0, 16),
  });

  const [events, setEvents] = useState<EventItem[]>([]);
  const [eventForm, setEventForm] = useState({
    id: '',
    title: '',
    excerpt: '',
    body: '',
    eventDate: new Date().toISOString().slice(0, 10),
    location: 'Gurukul Central School Campus, Ghosi',
    category: 'announcement' as EventItem['category'],
    coverImageUrl: '',
    status: 'published' as EventItem['status'],
  });

  const [galleryCategories, setGalleryCategories] = useState<GalleryCategory[]>([]);
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
  const [uploadForm, setUploadForm] = useState({
    title: '',
    caption: '',
    altText: '',
    categorySlug: 'campus',
    imageUrl: '',
    sourceNote: 'Official School Archive',
  });
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  const [cmsForm, setCmsForm] = useState<SiteContent>(liveSiteContent);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);

  const showToast = useCallback((type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => setToast(null), 4000);
  }, []);

  useEffect(() => {
    setCmsForm(liveSiteContent);
  }, [liveSiteContent]);

  const loadTabData = useCallback(
    async (activeTab: TabKey) => {
      if (!admin) return;
      try {
        if (activeTab === 'overview') {
          const data = await api.getDashboardOverview();
          setOverview(data);
        } else if (activeTab === 'enquiries') {
          const data = await api.getAdminEnquiries({
            status: enquiryFilter,
            search: enquirySearch.trim() || undefined,
          });
          setEnquiries(data.items);
        } else if (activeTab === 'notices') {
          const data = await api.getAdminNotices();
          setNotices(data.items);
        } else if (activeTab === 'events') {
          const data = await api.getAdminEvents();
          setEvents(data.items);
        } else if (activeTab === 'gallery') {
          const data = await api.getAdminGallery();
          setGalleryCategories(data.categories);
          setGalleryImages(data.images);
        } else if (activeTab === 'messages') {
          const data = await api.getContactMessages();
          setMessages(data.items);
        } else if (activeTab === 'audit') {
          const data = await api.getAuditLogs();
          setAuditLogs(data.items);
        }
      } catch (err) {
        showToast('err', err instanceof ApiError ? err.message : 'Failed to load dashboard data.');
      }
    },
    [admin, enquiryFilter, enquirySearch, showToast]
  );

  useEffect(() => {
    void loadTabData(tab);
  }, [tab, loadTabData]);

  if (authLoading) return <LoadingState label="Verifying administrator session…" />;
  if (!admin) return <Navigate to="/admin/login" replace />;

  // --- Handlers ---
  async function handleSaveNotice(e: React.FormEvent) {
    e.preventDefault();
    try {
      const payload = {
        title: noticeForm.title,
        summary: noticeForm.summary,
        content: noticeForm.content,
        category: noticeForm.category,
        priority: noticeForm.priority,
        status: noticeForm.status,
        publishAt: new Date(noticeForm.publishAt).toISOString(),
      };
      if (noticeForm.id) {
        await api.updateNotice(noticeForm.id, payload);
        showToast('ok', 'Notice updated successfully.');
      } else {
        await api.createNotice(payload);
        showToast('ok', 'Notice published successfully.');
      }
      setNoticeForm({
        id: '',
        title: '',
        summary: '',
        content: '',
        category: 'general',
        priority: 'normal',
        status: 'published',
        publishAt: new Date().toISOString().slice(0, 16),
      });
      await loadTabData('notices');
      await refreshPublicSite();
    } catch (err) {
      showToast('err', err instanceof ApiError ? err.message : 'Unable to save notice.');
    }
  }

  async function handleDeleteNotice(id: string) {
    if (!window.confirm('Delete this notice permanently?')) return;
    try {
      await api.deleteNotice(id);
      showToast('ok', 'Notice deleted.');
      await loadTabData('notices');
      await refreshPublicSite();
    } catch (err) {
      showToast('err', err instanceof ApiError ? err.message : 'Unable to delete notice.');
    }
  }

  async function handleSaveEvent(e: React.FormEvent) {
    e.preventDefault();
    try {
      const payload = {
        title: eventForm.title,
        excerpt: eventForm.excerpt,
        body: eventForm.body,
        eventDate: new Date(eventForm.eventDate).toISOString(),
        location: eventForm.location,
        category: eventForm.category,
        coverImageUrl: eventForm.coverImageUrl,
        status: eventForm.status,
      };
      if (eventForm.id) {
        await api.updateEvent(eventForm.id, payload);
        showToast('ok', 'Event updated successfully.');
      } else {
        await api.createEvent(payload);
        showToast('ok', 'Event created successfully.');
      }
      setEventForm({
        id: '',
        title: '',
        excerpt: '',
        body: '',
        eventDate: new Date().toISOString().slice(0, 10),
        location: 'Gurukul Central School Campus, Ghosi',
        category: 'announcement',
        coverImageUrl: '',
        status: 'published',
      });
      await loadTabData('events');
      await refreshPublicSite();
    } catch (err) {
      showToast('err', err instanceof ApiError ? err.message : 'Unable to save event.');
    }
  }

  async function handleDeleteEvent(id: string) {
    if (!window.confirm('Delete this event permanently?')) return;
    try {
      await api.deleteEvent(id);
      showToast('ok', 'Event deleted.');
      await loadTabData('events');
      await refreshPublicSite();
    } catch (err) {
      showToast('err', err instanceof ApiError ? err.message : 'Unable to delete event.');
    }
  }

  async function handleUploadGallery(e: React.FormEvent) {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append('title', uploadForm.title);
      fd.append('caption', uploadForm.caption);
      fd.append('altText', uploadForm.altText || uploadForm.title);
      fd.append('categorySlug', uploadForm.categorySlug);
      fd.append('sourceNote', uploadForm.sourceNote);
      fd.append('published', 'true');
      if (uploadFile) {
        fd.append('image', uploadFile);
      } else if (uploadForm.imageUrl) {
        fd.append('imageUrl', uploadForm.imageUrl);
      }
      await api.uploadGalleryImage(fd);
      showToast('ok', 'Verified photograph added to the gallery.');
      setUploadForm({
        title: '',
        caption: '',
        altText: '',
        categorySlug: 'campus',
        imageUrl: '',
        sourceNote: 'Official School Archive',
      });
      setUploadFile(null);
      await loadTabData('gallery');
    } catch (err) {
      showToast('err', err instanceof ApiError ? err.message : 'Image upload failed.');
    }
  }

  async function handleToggleGalleryPublish(img: GalleryImage) {
    try {
      await api.updateGalleryImage(img.id, { published: !img.published });
      showToast('ok', img.published ? 'Image unpublished.' : 'Image published.');
      await loadTabData('gallery');
    } catch (err) {
      showToast('err', err instanceof ApiError ? err.message : 'Update failed.');
    }
  }

  async function handleDeleteGallery(id: string) {
    if (!window.confirm('Remove this photograph from the archive?')) return;
    try {
      await api.deleteGalleryImage(id);
      showToast('ok', 'Gallery image deleted.');
      await loadTabData('gallery');
    } catch (err) {
      showToast('err', err instanceof ApiError ? err.message : 'Delete failed.');
    }
  }

  async function handleUpdateEnquiry(
    id: string,
    updates: { status?: AdmissionEnquiry['status']; internalNotes?: string }
  ) {
    try {
      await api.updateEnquiry(id, updates);
      showToast('ok', 'Enquiry record updated.');
      await loadTabData('enquiries');
    } catch (err) {
      showToast('err', err instanceof ApiError ? err.message : 'Failed to update enquiry.');
    }
  }

  async function handleSaveCms(e: React.FormEvent) {
    e.preventDefault();
    try {
      await api.updateSiteContent(cmsForm);
      await refreshPublicSite();
      showToast('ok', 'Website content updated live.');
    } catch (err) {
      showToast('err', err instanceof ApiError ? err.message : 'Failed to update site content.');
    }
  }

  const navItems: Array<{ key: TabKey; label: string; icon: React.ReactNode }> = [
    { key: 'overview', label: 'Dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { key: 'enquiries', label: 'Admission Enquiries', icon: <UserCheck className="h-4 w-4" /> },
    { key: 'notices', label: 'Notices', icon: <FileText className="h-4 w-4" /> },
    { key: 'events', label: 'News & Events', icon: <Calendar className="h-4 w-4" /> },
    { key: 'gallery', label: 'Gallery', icon: <ImageIcon className="h-4 w-4" /> },
    { key: 'content', label: 'Site Content', icon: <Settings className="h-4 w-4" /> },
    { key: 'messages', label: 'Contact Messages', icon: <Mail className="h-4 w-4" /> },
    { key: 'audit', label: 'Audit Logs', icon: <Shield className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#F7F5EF] flex flex-col lg:flex-row">
      <SEOHead
        title="Admin Dashboard"
        description="Gurukul Central School Institutional CMS and Admissions Portal."
        path="/admin"
        noIndex
      />

      {/* Sidebar */}
      <aside className="w-full lg:w-64 shrink-0 bg-[#0D1827] text-[#F7F5EF] flex flex-col border-b lg:border-b-0 lg:border-r border-[#B89A60]/25">
        <div className="p-5 border-b border-[#F7F5EF]/10 flex items-center gap-3">
          <SchoolMonogram variant="ivory" size="sm" />
          <div className="min-w-0">
            <p className="font-editorial text-lg font-semibold leading-none truncate">
              Gurukul Admin
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#D9C69F] truncate">
              {admin.role.replace('_', ' ')}
            </p>
          </div>
        </div>

        <nav aria-label="Admin Navigation" className="flex-1 p-3 flex lg:flex-col gap-1 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-medium tracking-wide whitespace-nowrap transition-colors ${
                tab === item.key
                  ? 'bg-[#14243A] text-[#D9C69F] border-l-2 border-[#B89A60]'
                  : 'text-[#F7F5EF]/70 hover:bg-[#14243A]/60 hover:text-[#F7F5EF]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-[#F7F5EF]/10 space-y-2 text-xs">
          <p className="text-[#F7F5EF]/60 truncate">{admin.email}</p>
          <div className="flex items-center justify-between gap-2 pt-1">
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-[#D9C69F] hover:underline"
            >
              Public Site <ExternalLink className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-1 text-[#F7F5EF]/75 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl">
        {toast && (
          <div
            role="status"
            className={`mb-6 border px-4 py-3 text-xs font-medium ${
              toast.type === 'ok'
                ? 'border-[#245C43]/40 bg-[#245C43]/10 text-[#245C43]'
                : 'border-[#9B2C2C]/40 bg-[#9B2C2C]/10 text-[#9B2C2C]'
            }`}
          >
            {toast.text}
          </div>
        )}

        {/* ==================== OVERVIEW ==================== */}
        {tab === 'overview' && overview && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCD5C5] pb-5">
              <div>
                <p className="eyebrow">Institutional Control Panel</p>
                <h1 className="mt-1 font-editorial text-4xl font-medium text-[#14243A]">
                  Dashboard Overview
                </h1>
              </div>
              <div className="flex gap-2 text-[11px] uppercase tracking-[0.14em]">
                <span className="border border-[#DCD5C5] bg-white px-3 py-1.5 text-[#5C646E]">
                  DB: <strong className="text-[#14243A]">{overview.system.databaseMode}</strong>
                </span>
                <span className="border border-[#DCD5C5] bg-white px-3 py-1.5 text-[#5C646E]">
                  Media: <strong className="text-[#14243A]">{overview.system.mediaStorage}</strong>
                </span>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: 'Total Enquiries', value: overview.stats.totalEnquiries, sub: `${overview.stats.newEnquiries} new` },
                { label: 'Published Notices', value: overview.stats.publishedNotices, sub: `${overview.stats.totalNotices} total` },
                { label: 'Published Events', value: overview.stats.publishedEvents, sub: `${overview.stats.totalEvents} total` },
                { label: 'Gallery Images', value: overview.stats.publishedGalleryImages, sub: `${overview.stats.unreadMessages} unread msgs` },
              ].map((stat) => (
                <div key={stat.label} className="border border-[#DCD5C5] bg-white p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#737B84]">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-editorial text-4xl font-semibold text-[#14243A]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-[#8F733D]">{stat.sub}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="border border-[#DCD5C5] bg-white p-6">
                <h2 className="font-editorial text-2xl font-medium text-[#14243A] border-b border-[#E5E1D8] pb-3">
                  Recent Admission Enquiries
                </h2>
                <ul className="mt-4 divide-y divide-[#E5E1D8] text-sm">
                  {overview.recentEnquiries.length === 0 ? (
                    <li className="py-4 text-xs text-[#737B84]">No enquiries submitted yet.</li>
                  ) : (
                    overview.recentEnquiries.map((eq) => (
                      <li key={eq.id} className="py-3 flex items-center justify-between gap-3">
                        <div>
                          <p className="font-medium text-[#14243A]">{eq.studentName}</p>
                          <p className="text-xs text-[#5C646E]">
                            {eq.applyingClass} · Parent: {eq.parentName}
                          </p>
                        </div>
                        <span className="border border-[#B89A60]/50 px-2 py-0.5 text-[10px] uppercase tracking-wider text-[#8F733D]">
                          {eq.status}
                        </span>
                      </li>
                    ))
                  )}
                </ul>
              </div>

              <div className="border border-[#DCD5C5] bg-white p-6">
                <h2 className="font-editorial text-2xl font-medium text-[#14243A] border-b border-[#E5E1D8] pb-3">
                  Recent Notices
                </h2>
                <ul className="mt-4 divide-y divide-[#E5E1D8] text-sm">
                  {overview.recentNotices.map((n) => (
                    <li key={n.id} className="py-3 flex items-center justify-between gap-3">
                      <span className="truncate font-medium text-[#14243A]">{n.title}</span>
                      <span className="shrink-0 text-[10px] uppercase tracking-wider text-[#737B84]">
                        {n.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* ==================== ENQUIRIES ==================== */}
        {tab === 'enquiries' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCD5C5] pb-5">
              <div>
                <p className="eyebrow">Admissions Management</p>
                <h1 className="mt-1 font-editorial text-4xl font-medium text-[#14243A]">
                  Admission Enquiries
                </h1>
              </div>
              {admin.role === 'super_admin' && (
                <a
                  href={api.exportEnquiriesCsvUrl()}
                  className="inline-flex items-center gap-2 border border-[#14243A] bg-[#14243A] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F7F5EF] hover:bg-[#1E3452]"
                >
                  <Download className="h-3.5 w-3.5" /> Export CSV
                </a>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <select
                value={enquiryFilter}
                onChange={(e) => setEnquiryFilter(e.target.value)}
                aria-label="Filter enquiries by status"
                className="border border-[#D7D2C6] bg-white px-3.5 py-2 text-xs uppercase tracking-wider"
              >
                {['all', 'new', 'contacted', 'scheduled', 'admitted', 'archived'].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <input
                type="search"
                value={enquirySearch}
                onChange={(e) => setEnquirySearch(e.target.value)}
                placeholder="Search student, parent, code, phone…"
                className="flex-1 min-w-[220px] border border-[#D7D2C6] bg-white px-4 py-2 text-sm"
              />
            </div>

            <div className="space-y-4">
              {enquiries.length === 0 ? (
                <div className="border border-[#DCD5C5] bg-white p-10 text-center text-sm text-[#5C646E]">
                  No admission enquiries match your filter.
                </div>
              ) : (
                enquiries.map((eq) => (
                  <div key={eq.id} className="border border-[#DCD5C5] bg-white p-6 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <span className="font-mono text-xs font-semibold text-[#8F733D]">
                          {eq.referenceCode}
                        </span>
                        <h3 className="mt-1 font-editorial text-2xl font-medium text-[#14243A]">
                          {eq.studentName} — {eq.applyingClass}
                        </h3>
                        <p className="text-xs text-[#5C646E]">
                          Parent: <strong>{eq.parentName}</strong> · {eq.contactNumber} · {eq.email}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <select
                          aria-label={`Status for ${eq.studentName}`}
                          value={eq.status}
                          onChange={(e) =>
                            void handleUpdateEnquiry(eq.id, {
                              status: e.target.value as AdmissionEnquiry['status'],
                            })
                          }
                          className="border border-[#14243A]/30 bg-[#FAF9F5] px-3 py-1.5 text-xs uppercase font-semibold"
                        >
                          {['new', 'contacted', 'scheduled', 'admitted', 'archived'].map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {eq.message && (
                      <p className="border-l-2 border-[#B89A60] pl-3 text-xs text-[#5C646E]">
                        &ldquo;{eq.message}&rdquo;
                      </p>
                    )}

                    <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-[#E5E1D8]">
                      <input
                        type="text"
                        placeholder="Add internal office notes…"
                        value={editingNotes[eq.id] ?? eq.internalNotes}
                        onChange={(e) =>
                          setEditingNotes((prev) => ({ ...prev, [eq.id]: e.target.value }))
                        }
                        className="flex-1 border border-[#D7D2C6] bg-[#FAF9F5] px-3 py-2 text-xs"
                      />
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() =>
                          void handleUpdateEnquiry(eq.id, {
                            internalNotes: editingNotes[eq.id] ?? eq.internalNotes,
                          })
                        }
                      >
                        <Check className="h-3.5 w-3.5" /> Save Note
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ==================== NOTICES ==================== */}
        {tab === 'notices' && (
          <div className="space-y-8">
            <div className="border-b border-[#DCD5C5] pb-5">
              <p className="eyebrow">Circulars</p>
              <h1 className="mt-1 font-editorial text-4xl font-medium text-[#14243A]">
                Notice Management
              </h1>
            </div>

            <form onSubmit={handleSaveNotice} className="border border-[#DCD5C5] bg-white p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-medium text-[#14243A]">
                {noticeForm.id ? 'Edit Notice' : 'Create New Notice'}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  placeholder="Notice Title"
                  value={noticeForm.title}
                  onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
                  className="sm:col-span-2 border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                />
                <input
                  required
                  placeholder="Short Summary (displayed in notice list)"
                  value={noticeForm.summary}
                  onChange={(e) => setNoticeForm({ ...noticeForm, summary: e.target.value })}
                  className="sm:col-span-2 border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="Full notice details"
                  value={noticeForm.content}
                  onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })}
                  className="sm:col-span-2 border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                />
                <select
                  value={noticeForm.category}
                  onChange={(e) =>
                    setNoticeForm({ ...noticeForm, category: e.target.value as NoticeItem['category'] })
                  }
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-3 py-2.5 text-sm"
                >
                  {['general', 'admissions', 'examinations', 'academic', 'holiday'].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <select
                  value={noticeForm.priority}
                  onChange={(e) =>
                    setNoticeForm({ ...noticeForm, priority: e.target.value as NoticeItem['priority'] })
                  }
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-3 py-2.5 text-sm"
                >
                  <option value="normal">Normal Priority</option>
                  <option value="important">Important</option>
                </select>
                <select
                  value={noticeForm.status}
                  onChange={(e) =>
                    setNoticeForm({ ...noticeForm, status: e.target.value as NoticeItem['status'] })
                  }
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-3 py-2.5 text-sm"
                >
                  <option value="published">Published</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>
                <input
                  type="datetime-local"
                  value={noticeForm.publishAt}
                  onChange={(e) => setNoticeForm({ ...noticeForm, publishAt: e.target.value })}
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-3 py-2.5 text-sm"
                />
              </div>
              <div className="flex gap-3">
                <Button type="submit" variant="primary" size="sm">
                  <Plus className="h-3.5 w-3.5" /> {noticeForm.id ? 'Update Notice' : 'Publish Notice'}
                </Button>
                {noticeForm.id && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      setNoticeForm({
                        id: '',
                        title: '',
                        summary: '',
                        content: '',
                        category: 'general',
                        priority: 'normal',
                        status: 'published',
                        publishAt: new Date().toISOString().slice(0, 16),
                      })
                    }
                  >
                    Cancel Edit
                  </Button>
                )}
              </div>
            </form>

            <div className="space-y-3">
              {notices.map((n) => (
                <div
                  key={n.id}
                  className="border border-[#DCD5C5] bg-white p-5 flex flex-wrap items-start justify-between gap-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-[#8F733D]">
                      <span>{n.category}</span>
                      <span>·</span>
                      <span>{n.status}</span>
                    </div>
                    <h3 className="mt-1 font-editorial text-xl font-medium text-[#14243A]">{n.title}</h3>
                    <p className="mt-1 text-xs text-[#5C646E]">{n.summary}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setNoticeForm({
                          id: n.id,
                          title: n.title,
                          summary: n.summary,
                          content: n.content,
                          category: n.category,
                          priority: n.priority,
                          status: n.status,
                          publishAt: n.publishAt.slice(0, 16),
                        })
                      }
                      className="border border-[#D7D2C6] p-2 text-[#14243A] hover:bg-[#F7F5EF]"
                      aria-label="Edit notice"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteNotice(n.id)}
                      className="border border-[#9B2C2C]/30 p-2 text-[#9B2C2C] hover:bg-[#9B2C2C]/5"
                      aria-label="Delete notice"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== EVENTS ==================== */}
        {tab === 'events' && (
          <div className="space-y-8">
            <div className="border-b border-[#DCD5C5] pb-5">
              <p className="eyebrow">School Journal</p>
              <h1 className="mt-1 font-editorial text-4xl font-medium text-[#14243A]">
                Events & Announcements
              </h1>
            </div>

            <form onSubmit={handleSaveEvent} className="border border-[#DCD5C5] bg-white p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-medium text-[#14243A]">
                {eventForm.id ? 'Edit Event' : 'Create Event / News Article'}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  placeholder="Event / News Title"
                  value={eventForm.title}
                  onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                  className="sm:col-span-2 border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                />
                <input
                  required
                  placeholder="Short Excerpt"
                  value={eventForm.excerpt}
                  onChange={(e) => setEventForm({ ...eventForm, excerpt: e.target.value })}
                  className="sm:col-span-2 border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                />
                <textarea
                  required
                  rows={5}
                  placeholder="Full event description or article body"
                  value={eventForm.body}
                  onChange={(e) => setEventForm({ ...eventForm, body: e.target.value })}
                  className="sm:col-span-2 border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                />
                <input
                  type="date"
                  required
                  value={eventForm.eventDate}
                  onChange={(e) => setEventForm({ ...eventForm, eventDate: e.target.value })}
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-3 py-2.5 text-sm"
                />
                <input
                  placeholder="Location"
                  value={eventForm.location}
                  onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-3 py-2.5 text-sm"
                />
                <select
                  value={eventForm.category}
                  onChange={(e) =>
                    setEventForm({ ...eventForm, category: e.target.value as EventItem['category'] })
                  }
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-3 py-2.5 text-sm"
                >
                  {['announcement', 'academic', 'cultural', 'sports', 'celebration'].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <select
                  value={eventForm.status}
                  onChange={(e) =>
                    setEventForm({ ...eventForm, status: e.target.value as EventItem['status'] })
                  }
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-3 py-2.5 text-sm"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>
                <input
                  placeholder="Optional verified cover image URL"
                  value={eventForm.coverImageUrl}
                  onChange={(e) => setEventForm({ ...eventForm, coverImageUrl: e.target.value })}
                  className="sm:col-span-2 border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                />
              </div>
              <Button type="submit" variant="primary" size="sm">
                <Plus className="h-3.5 w-3.5" /> {eventForm.id ? 'Update Event' : 'Save Event'}
              </Button>
            </form>

            <div className="space-y-3">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="border border-[#DCD5C5] bg-white p-5 flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#8F733D]">
                      {ev.category} · {ev.status} · {ev.eventDate.slice(0, 10)}
                    </p>
                    <h3 className="mt-1 font-editorial text-xl font-medium text-[#14243A]">{ev.title}</h3>
                    <p className="mt-1 text-xs text-[#5C646E]">{ev.excerpt}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setEventForm({
                          id: ev.id,
                          title: ev.title,
                          excerpt: ev.excerpt,
                          body: ev.body,
                          eventDate: ev.eventDate.slice(0, 10),
                          location: ev.location,
                          category: ev.category,
                          coverImageUrl: ev.coverImageUrl || '',
                          status: ev.status,
                        })
                      }
                      className="border border-[#D7D2C6] p-2 text-[#14243A]"
                      aria-label="Edit event"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteEvent(ev.id)}
                      className="border border-[#9B2C2C]/30 p-2 text-[#9B2C2C]"
                      aria-label="Delete event"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== GALLERY ==================== */}
        {tab === 'gallery' && (
          <div className="space-y-8">
            <div className="border-b border-[#DCD5C5] pb-5">
              <p className="eyebrow">Authentic Visual Archive</p>
              <h1 className="mt-1 font-editorial text-4xl font-medium text-[#14243A]">
                Gallery Management
              </h1>
            </div>

            <form onSubmit={handleUploadGallery} className="border border-[#DCD5C5] bg-white p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-medium text-[#14243A]">
                Upload Authorised School Photograph
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  placeholder="Photograph Title"
                  value={uploadForm.title}
                  onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                />
                <select
                  value={uploadForm.categorySlug}
                  onChange={(e) => setUploadForm({ ...uploadForm, categorySlug: e.target.value })}
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-3 py-2.5 text-sm"
                >
                  {galleryCategories.map((c) => (
                    <option key={c.slug} value={c.slug}>{c.name}</option>
                  ))}
                </select>
                <input
                  placeholder="Descriptive Alt Text (Accessibility)"
                  value={uploadForm.altText}
                  onChange={(e) => setUploadForm({ ...uploadForm, altText: e.target.value })}
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                />
                <input
                  placeholder="Verified Source / Credit"
                  value={uploadForm.sourceNote}
                  onChange={(e) => setUploadForm({ ...uploadForm, sourceNote: e.target.value })}
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                />
                <input
                  placeholder="Caption"
                  value={uploadForm.caption}
                  onChange={(e) => setUploadForm({ ...uploadForm, caption: e.target.value })}
                  className="sm:col-span-2 border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                />
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#14243A] mb-1">
                    Upload Image File (WebP / JPG / PNG / AVIF, max 5 MB)
                  </label>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                    className="w-full text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#14243A] mb-1">
                    Or Verified HTTPS Image URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://res.cloudinary.com/..."
                    value={uploadForm.imageUrl}
                    onChange={(e) => setUploadForm({ ...uploadForm, imageUrl: e.target.value })}
                    className="w-full border border-[#D7D2C6] bg-[#FAF9F5] px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <Button type="submit" variant="primary" size="sm">
                <Plus className="h-3.5 w-3.5" /> Add to School Gallery
              </Button>
            </form>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {galleryImages.map((img) => (
                <div key={img.id} className="border border-[#DCD5C5] bg-white overflow-hidden">
                  <div className="aspect-[4/3] bg-[#14243A]">
                    <img src={img.imageUrl} alt={img.altText} className="h-full w-full object-cover" />
                  </div>
                  <div className="p-4 space-y-2">
                    <p className="text-[10px] uppercase tracking-wider text-[#8F733D]">
                      {img.categorySlug} · {img.published ? 'Published' : 'Hidden'}
                    </p>
                    <h3 className="font-editorial text-lg font-medium text-[#14243A]">{img.title}</h3>
                    <div className="flex items-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => void handleToggleGalleryPublish(img)}
                        className="inline-flex items-center gap-1 border border-[#D7D2C6] px-2.5 py-1 text-xs"
                      >
                        {img.published ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                        {img.published ? 'Unpublish' : 'Publish'}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteGallery(img.id)}
                        className="inline-flex items-center gap-1 border border-[#9B2C2C]/30 px-2.5 py-1 text-xs text-[#9B2C2C]"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== SITE CONTENT CMS ==================== */}
        {tab === 'content' && (
          <form onSubmit={handleSaveCms} className="space-y-8">
            <div className="border-b border-[#DCD5C5] pb-5">
              <p className="eyebrow">Content Management System</p>
              <h1 className="mt-1 font-editorial text-4xl font-medium text-[#14243A]">
                Institutional Content & Verified Media Slots
              </h1>
            </div>

            {/* Announcement Bar */}
            <div className="border border-[#DCD5C5] bg-white p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-medium text-[#14243A]">Announcement Bar</h2>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={cmsForm.announcement.enabled}
                  onChange={(e) =>
                    setCmsForm({
                      ...cmsForm,
                      announcement: { ...cmsForm.announcement, enabled: e.target.checked },
                    })
                  }
                />
                Show announcement bar across the website
              </label>
              <input
                value={cmsForm.announcement.text}
                onChange={(e) =>
                  setCmsForm({
                    ...cmsForm,
                    announcement: { ...cmsForm.announcement, text: e.target.value },
                  })
                }
                className="w-full border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                placeholder="Announcement text"
              />
            </div>

            {/* Homepage Intro */}
            <div className="border border-[#DCD5C5] bg-white p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-medium text-[#14243A]">Homepage Introduction</h2>
              <input
                value={cmsForm.homepageIntro.heading}
                onChange={(e) =>
                  setCmsForm({
                    ...cmsForm,
                    homepageIntro: { ...cmsForm.homepageIntro, heading: e.target.value },
                  })
                }
                className="w-full border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
              />
              <textarea
                rows={4}
                value={cmsForm.homepageIntro.body}
                onChange={(e) =>
                  setCmsForm({
                    ...cmsForm,
                    homepageIntro: { ...cmsForm.homepageIntro, body: e.target.value },
                  })
                }
                className="w-full border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
              />
            </div>

            {/* Principal Message */}
            <div className="border border-[#DCD5C5] bg-white p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-medium text-[#14243A]">Principal&apos;s Message</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  placeholder="Verified Principal Name"
                  value={cmsForm.principalMessage.name}
                  onChange={(e) =>
                    setCmsForm({
                      ...cmsForm,
                      principalMessage: { ...cmsForm.principalMessage, name: e.target.value },
                    })
                  }
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                />
                <select
                  value={cmsForm.principalMessage.verificationStatus}
                  onChange={(e) =>
                    setCmsForm({
                      ...cmsForm,
                      principalMessage: {
                        ...cmsForm.principalMessage,
                        verificationStatus: e.target.value as 'pending' | 'verified',
                      },
                    })
                  }
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-3 py-2.5 text-sm"
                >
                  <option value="pending">Pending Verification</option>
                  <option value="verified">Verified Official Statement</option>
                </select>
                <textarea
                  rows={4}
                  value={cmsForm.principalMessage.message}
                  onChange={(e) =>
                    setCmsForm({
                      ...cmsForm,
                      principalMessage: { ...cmsForm.principalMessage, message: e.target.value },
                    })
                  }
                  className="sm:col-span-2 border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                />
              </div>
            </div>

            {/* Contact & Social */}
            <div className="border border-[#DCD5C5] bg-white p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-medium text-[#14243A]">Contact & Social Links</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  placeholder="Verified School Phone"
                  value={cmsForm.contact.phone}
                  onChange={(e) =>
                    setCmsForm({ ...cmsForm, contact: { ...cmsForm.contact, phone: e.target.value } })
                  }
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                />
                <input
                  placeholder="Verified Official Email"
                  value={cmsForm.contact.email}
                  onChange={(e) =>
                    setCmsForm({ ...cmsForm, contact: { ...cmsForm.contact, email: e.target.value } })
                  }
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                />
                <input
                  placeholder="Facebook URL"
                  value={cmsForm.social.facebook}
                  onChange={(e) =>
                    setCmsForm({ ...cmsForm, social: { ...cmsForm.social, facebook: e.target.value } })
                  }
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                />
                <input
                  placeholder="Instagram URL"
                  value={cmsForm.social.instagram}
                  onChange={(e) =>
                    setCmsForm({ ...cmsForm, social: { ...cmsForm.social, instagram: e.target.value } })
                  }
                  className="border border-[#D7D2C6] bg-[#FAF9F5] px-4 py-2.5 text-sm"
                />
              </div>
            </div>

            {/* Verified Media Overrides */}
            <div className="border border-[#DCD5C5] bg-white p-6 space-y-4">
              <h2 className="font-editorial text-2xl font-medium text-[#14243A]">
                Verified School Asset URLs (Replaces Pending Plates)
              </h2>
              <p className="text-xs text-[#5C646E]">
                Paste verified Cloudinary or official school image URLs to replace any pending
                architectural plate live on the website.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {SCHOOL_ASSET_LIST.map((asset) => (
                  <div key={asset.slotKey}>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#14243A]">
                      {asset.title}
                    </label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={cmsForm.mediaOverrides?.[asset.slotKey] || ''}
                      onChange={(e) =>
                        setCmsForm({
                          ...cmsForm,
                          mediaOverrides: {
                            ...(cmsForm.mediaOverrides || {}),
                            [asset.slotKey]: e.target.value,
                          },
                        })
                      }
                      className="mt-1 w-full border border-[#D7D2C6] bg-[#FAF9F5] px-3 py-2 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg">
              Save & Publish Content Changes
            </Button>
          </form>
        )}

        {/* ==================== CONTACT MESSAGES ==================== */}
        {tab === 'messages' && (
          <div className="space-y-6">
            <div className="border-b border-[#DCD5C5] pb-5">
              <p className="eyebrow">Correspondence</p>
              <h1 className="mt-1 font-editorial text-4xl font-medium text-[#14243A]">
                Contact Messages
              </h1>
            </div>
            <div className="space-y-4">
              {messages.length === 0 ? (
                <div className="border border-[#DCD5C5] bg-white p-10 text-center text-sm text-[#5C646E]">
                  No messages received yet.
                </div>
              ) : (
                messages.map((m) => (
                  <div key={m.id} className="border border-[#DCD5C5] bg-white p-6 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-editorial text-2xl font-medium text-[#14243A]">{m.subject}</h3>
                      <select
                        value={m.status}
                        onChange={(e) =>
                          void api
                            .updateContactMessageStatus(m.id, e.target.value as ContactMessage['status'])
                            .then(() => loadTabData('messages'))
                        }
                        className="border border-[#D7D2C6] bg-[#FAF9F5] px-2.5 py-1 text-xs uppercase"
                      >
                        {['unread', 'read', 'replied', 'archived'].map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <p className="text-xs text-[#8F733D]">
                      From {m.name} ({m.email}{m.phone ? ` · ${m.phone}` : ''})
                    </p>
                    <p className="text-sm text-[#5C646E] whitespace-pre-line">{m.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ==================== AUDIT LOGS ==================== */}
        {tab === 'audit' && (
          <div className="space-y-6">
            <div className="border-b border-[#DCD5C5] pb-5">
              <p className="eyebrow">Security & Accountability</p>
              <h1 className="mt-1 font-editorial text-4xl font-medium text-[#14243A]">
                Administrative Audit Logs
              </h1>
            </div>
            <div className="border border-[#DCD5C5] bg-white overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#E5E1D8] bg-[#FAF9F5] uppercase tracking-wider text-[#737B84]">
                  <tr>
                    <th className="px-4 py-3">Timestamp</th>
                    <th className="px-4 py-3">Administrator</th>
                    <th className="px-4 py-3">Action</th>
                    <th className="px-4 py-3">Resource</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E1D8]">
                  {auditLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="px-4 py-3 whitespace-nowrap text-[#5C646E]">
                        {new Date(log.createdAt).toLocaleString('en-IN')}
                      </td>
                      <td className="px-4 py-3 font-medium text-[#14243A]">{log.actorEmail}</td>
                      <td className="px-4 py-3 font-mono text-[#8F733D]">{log.action}</td>
                      <td className="px-4 py-3 text-[#5C646E]">{log.resource}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
