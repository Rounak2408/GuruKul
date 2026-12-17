import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { SiteContentProvider } from './context/SiteContentContext';
import { AuthProvider } from './context/AuthContext';
import { LoadingState } from './components/ui/LoadingState';

// Route-level code splitting for Core Web Vitals
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const VisionMissionPage = lazy(() => import('./pages/VisionMissionPage'));
const PrincipalsDeskPage = lazy(() => import('./pages/PrincipalsDeskPage'));
const AcademicsPage = lazy(() => import('./pages/AcademicsPage'));
const CurriculumPage = lazy(() => import('./pages/CurriculumPage'));
const CampusPage = lazy(() => import('./pages/CampusPage'));
const FacilitiesPage = lazy(() => import('./pages/FacilitiesPage'));
const StudentLifePage = lazy(() => import('./pages/StudentLifePage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const AdmissionsPage = lazy(() => import('./pages/AdmissionsPage'));
const AdmissionEnquiryPage = lazy(() => import('./pages/AdmissionEnquiryPage'));
const NewsPage = lazy(() => import('./pages/NewsPage'));
const NewsDetailPage = lazy(() => import('./pages/NewsDetailPage'));
const NoticesPage = lazy(() => import('./pages/NoticesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AuthProvider>
          <SiteContentProvider>
            <Suspense fallback={<LoadingState label="Preparing Gurukul Central School…" />}>
              <Routes>
                {/* 18 Independent Institutional Public Routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/about/vision-mission" element={<VisionMissionPage />} />
                <Route path="/about/principals-desk" element={<PrincipalsDeskPage />} />
                <Route path="/academics" element={<AcademicsPage />} />
                <Route path="/academics/curriculum" element={<CurriculumPage />} />
                <Route path="/campus" element={<CampusPage />} />
                <Route path="/campus/facilities" element={<FacilitiesPage />} />
                <Route path="/student-life" element={<StudentLifePage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/gallery/:category" element={<GalleryPage />} />
                <Route path="/admissions" element={<AdmissionsPage />} />
                <Route path="/admissions/enquiry" element={<AdmissionEnquiryPage />} />
                <Route path="/news" element={<NewsPage />} />
                <Route path="/news/:slug" element={<NewsDetailPage />} />
                <Route path="/notices" element={<NoticesPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />

                {/* Protected Administrative Portal */}
                <Route path="/admin/login" element={<AdminLoginPage />} />
                <Route path="/admin" element={<AdminDashboardPage />} />

                {/* Fallback */}
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </SiteContentProvider>
        </AuthProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
