# Gurukul Central School — Official Institutional Digital Platform

**Institution:** Gurukul Central School  
**Location:** SH71, Ghoshi / Khopura, Ghosi Dhampur Road, Jehanabad, Bihar 804406, India  
**Established:** 2009 *(subject to formal administrative verification prior to public launch)*  
**Type:** Co-educational, English-medium school

---

## 1. Architecture Overview

This repository is structured as a modular full-stack TypeScript monorepo:

- **`client/`** — React 19 + Vite + TypeScript + Tailwind CSS v4 + Framer Motion + React Router v7 + Lucide React.
  - Complete Brand Design System (`client/src/styles/tokens.css`, `index.css`) with Deep Institutional Navy (`#14243A`), Warm Ivory (`#F7F5EF`), Heritage Gold (`#B89A60`), Cormorant Garamond editorial serif headings, and Plus Jakarta Sans body typography.
  - Route-level lazy code splitting across all **18 public routes** + **2 protected admin routes**.
  - Central authentic asset governance registry in `client/src/data/schoolAssets.ts`.
  - Per-page SEO metadata, Open Graph tags, canonical URLs, `robots.txt`, `sitemap.xml`, and verified `School` JSON-LD structured data.
- **`server/`** — Node.js + Express + TypeScript + Mongoose (MongoDB Atlas) + Cloudinary + JWT + Zod.
  - All 9 database schemas with validation, timestamps, and indexes under `server/src/models/`.
  - Unified repository layer (`server/src/repositories/dataStore.ts`) supporting MongoDB Atlas in production and automatic local JSON persistence (`server/data/local-db.json`) when `MONGODB_URI` is not configured locally.
  - Security stack: `helmet`, strict `cors`, tiered `express-rate-limit`, `bcryptjs` password hashing, `httpOnly` JWT cookie + Bearer token auth, role-based access control (`super_admin`, `editor`), XSS/NoSQL sanitization, CSV formula-injection protection, and full `AuditLogs`.

---

## 2. Independent Routes

### Public Routes (18)
1. `/` — Home
2. `/about` — About Gurukul
3. `/about/vision-mission` — Vision and Mission
4. `/about/principals-desk` — Principal's Desk
5. `/academics` — Academic Overview
6. `/academics/curriculum` — Curriculum
7. `/campus` — Campus Overview
8. `/campus/facilities` — Facilities
9. `/student-life` — Student Life
10. `/gallery` — Photo Gallery
11. `/gallery/:category` — Gallery Category View
12. `/admissions` — Admissions Overview
13. `/admissions/enquiry` — Admission Enquiry Form
14. `/news` — News and Events
15. `/news/:slug` — Individual News Article / Event
16. `/notices` — Notice Board
17. `/contact` — Contact & Campus Office
18. `/privacy-policy` — Privacy Policy

### Protected Admin Routes
- `/admin/login` — Administrator Sign In
- `/admin` — Admin Dashboard (Overview, Enquiries + CSV Export, Notices, Events, Gallery Upload/Publish, Live CMS Content & Verified Media Overrides, Contact Messages, Audit Logs)

---

## 3. Database Collections (`server/src/models/`)

1. `AdminUsers` — Administrator accounts, `bcryptjs` hashes, roles (`super_admin`, `editor`), login timestamps.
2. `AdmissionEnquiries` — Unique reference code (`GCS-YYYY-XXXXXX`), parent/guardian contact, student name, applying class, workflow status (`new`, `contacted`, `scheduled`, `admitted`, `archived`), internal notes.
3. `Notices` — School circulars with category, priority (`normal`/`important`), publish/schedule status, timestamps, optional attachment URL.
4. `Events` — Unique slug, title, excerpt, body, eventDate, location, category, cover image metadata, publish status.
5. `GalleryCategories` — Ordered categories (`campus`, `classrooms`, `library`, `playground`, `student-life`, `annual-functions`).
6. `GalleryImages` — Verified photo metadata, Cloudinary/local storage keys, alt text, captions, permission/verification status, publish toggle.
7. `Pages` — Keyed institutional CMS content (`site_content`: announcement bar, homepage intro, Principal's message, verified contact details, social links, verified media URL overrides).
8. `ContactMessages` — General correspondence from `/contact` with triage statuses.
9. `AuditLogs` — Immutable administrative activity log (`actorEmail`, `actorRole`, `action`, `resource`, `resourceId`, `ipAddress`, `createdAt`).

---

## 4. API Reference (`/api`)

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Service health, DB mode, media storage mode |
| `POST` | `/api/auth/login` | Public (rate-limited) | Admin login, sets httpOnly JWT cookie + token |
| `POST` | `/api/auth/logout` | Admin | Clears session cookie and logs audit entry |
| `GET` | `/api/auth/me` | Admin | Returns active admin profile |
| `PUT` | `/api/auth/password` | Admin | Changes authenticated admin password |
| `GET` | `/api/content` | Public | Retrieves live CMS content |
| `PUT` | `/api/content` | Admin | Updates announcement, intro, principal message, contact, social, media overrides |
| `GET` | `/api/notices` | Public | Published/live scheduled notices (`?category=&search=`) |
| `GET` | `/api/notices/admin/all` | Admin | All notices including drafts/scheduled |
| `POST` / `PUT` / `DELETE` | `/api/notices(/:id)` | Admin | Create, update, delete notices |
| `GET` | `/api/events` | Public | Published events (`?category=`) |
| `GET` | `/api/events/:slug` | Public | Single event/news article by slug |
| `GET` | `/api/events/admin/all` | Admin | All events across statuses |
| `POST` / `PUT` / `DELETE` | `/api/events(/:id)` | Admin | Create, update, delete events |
| `GET` | `/api/gallery` | Public | Active categories + published images (`?category=`) |
| `GET` | `/api/gallery/admin/all` | Admin | All gallery images |
| `POST` | `/api/gallery/upload` | Admin | Multipart image upload (Cloudinary/local, max 5 MB) or verified URL |
| `PATCH` / `DELETE` | `/api/gallery/:id` | Admin | Edit caption/publish status or delete image |
| `POST` | `/api/enquiries` | Public (rate-limited) | Submit validated Admission Enquiry (honeypot + phone validation) |
| `GET` | `/api/enquiries` | Admin | Paginated/searchable enquiries (`?status=&search=&page=`) |
| `GET` | `/api/enquiries/export/csv` | `super_admin` | Exports admission enquiries as formula-safe CSV |
| `PATCH` / `DELETE` | `/api/enquiries/:id` | Admin / `super_admin` | Update status/notes or delete enquiry |
| `POST` | `/api/contact` | Public (rate-limited) | Submit contact message |
| `GET` / `PATCH` | `/api/contact(/:id)` | Admin | Read and triage contact messages |
| `GET` | `/api/dashboard/overview` | Admin | Dashboard KPI counts, recent items, system status |
| `GET` | `/api/dashboard/audit-logs` | Admin | Recent 100 administrative audit entries |

---

## 5. Local Setup

1. Copy `.env.example` to `.env` (never commit `.env`).
2. Install dependencies:
   ```bash
   npm install
   npm install --prefix server
   npm install --prefix client
   ```
3. Run development servers (Frontend on `http://localhost:5173`, Backend on `http://localhost:5000`):
   ```bash
   npm run dev
   ```
4. Default local admin credentials (change immediately after first login or set via `.env`):
   - Email: `admin@gurukulghosi.local`
   - Password: `ChangeMe@Gurukul2009!`

---

## 6. Production Deployment

- **Database (MongoDB Atlas):** Create an M0/M10 cluster, restrict IP allowlist, enable automated daily snapshots, and supply `MONGODB_URI`.
- **Media (Cloudinary):** Create a Cloudinary account and configure `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.
- **Backend (Render):** Use `render.yaml` (`rootDir: server`, `buildCommand: npm install && npm run build`, `startCommand: npm start`). Configure all secret env vars (`MONGODB_URI`, `JWT_SECRET`, `CORS_ORIGIN`, `COOKIE_SECURE=true`, `CLOUDINARY_*`).
- **Frontend (Vercel):** Import repository with Root Directory set to `client`. Set `VITE_API_URL=https://<your-render-api>/api` and `VITE_SITE_URL=https://<your-domain>`. `client/vercel.json` handles SPA rewrites and security headers.

---

## 7. Missing Assets & Pre-Publication Verification Checklist

Before public launch, the school administration should verify and upload the following items (zero fake data has been invented):

- [ ] **Official School Logo / Crest** (`officialLogo` in `src/data/schoolAssets.ts` / Admin CMS Media Overrides) — high-resolution SVG/PNG.
- [ ] **Main Campus Facade Photograph** (`heroCampusMain`) — high-res landscape photograph along SH71, Ghosi.
- [ ] **Campus Courtyard / Morning Assembly Photograph** (`institutionalStory`).
- [ ] **Verified Principal Name, Portrait (`principalPortrait`), Official Message & Authentic Signature** (editable in Admin -> Site Content).
- [ ] **Classroom, Library, Playground, and Student Activity Photographs** (upload via Admin -> Gallery or Media Overrides).
- [ ] **Verified Telephone Number, Official School Email & Exact Seasonal Timings** (editable in Admin -> Site Content).
- [ ] **Confirmation of Establishment Year (`2009`), UDISE Code (`10330202010`), Active Class Range, and Board Affiliation Documentation** (do not publish affiliation claims without official certificates).
