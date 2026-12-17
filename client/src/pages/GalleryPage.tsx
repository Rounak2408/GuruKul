import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { X, ZoomIn } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { PageHero } from '../components/layout/PageHero';
import { SEOHead } from '../components/ui/SEOHead';
import { LoadingState } from '../components/ui/LoadingState';
import { api } from '../services/api';
import { SCHOOL_ASSET_LIST } from '../data/schoolAssets';
import type { GalleryCategory, GalleryImage } from '../types';

const FALLBACK_CATEGORIES: GalleryCategory[] = [
  { id: '1', slug: 'campus', name: 'Campus & Architecture', description: 'Real exterior views of Gurukul Central School, Ghosi.', displayOrder: 1, active: true },
  { id: '2', slug: 'classrooms', name: 'Classrooms & Academics', description: 'Uniformed scholars, classrooms, and campus office.', displayOrder: 2, active: true },
  { id: '3', slug: 'sports-yoga', name: 'Morning Yoga & Sports', description: 'Whole-school morning yoga and outdoor sports parades.', displayOrder: 3, active: true },
  { id: '4', slug: 'annual-functions', name: 'Annual Day & Cultural', description: 'Stage celebrations, cultural performances, and tricolor ceremonies.', displayOrder: 4, active: true },
  { id: '5', slug: 'student-life', name: 'Student Life & Community', description: 'Student celebrations, civic gatherings, and welcome guards.', displayOrder: 5, active: true },
  { id: '6', slug: 'awards-honours', name: 'Awards, Honours & Press', description: 'Swachh Vidyalaya Puraskar (5-Star) and Hindustan Olympiad honours.', displayOrder: 6, active: true },
];

const FALLBACK_IMAGES: GalleryImage[] = SCHOOL_ASSET_LIST.map((a) => ({
  id: a.id,
  title: a.title,
  caption: a.caption,
  altText: a.altText,
  categorySlug: a.galleryCategorySlug,
  imageUrl: a.sourceUrl,
  storage: 'local',
  verificationStatus: 'verified',
  permissionStatus: 'authorized',
  sourceNote: 'Official Gurukul Central School Archive',
  published: true,
  createdAt: new Date().toISOString(),
}));

export default function GalleryPage() {
  const { category } = useParams<{ category?: string }>();
  const activeSlug = (category || 'all').toLowerCase();

  const [categories, setCategories] = useState<GalleryCategory[]>(FALLBACK_CATEGORIES);
  const [images, setImages] = useState<GalleryImage[]>(
    activeSlug === 'all'
      ? FALLBACK_IMAGES
      : FALLBACK_IMAGES.filter((img) => img.categorySlug === activeSlug)
  );
  const [loading, setLoading] = useState(true);
  const [lightboxImage, setLightboxImage] = useState<GalleryImage | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .getGallery(activeSlug === 'all' ? undefined : activeSlug)
      .then((res) => {
        if (!active) return;
        if (res.categories?.length) setCategories(res.categories);
        if (res.images?.length) {
          setImages(res.images);
        } else {
          setImages(
            activeSlug === 'all'
              ? FALLBACK_IMAGES
              : FALLBACK_IMAGES.filter((img) => img.categorySlug === activeSlug)
          );
        }
      })
      .catch(() => {
        if (!active) return;
        setCategories(FALLBACK_CATEGORIES);
        setImages(
          activeSlug === 'all'
            ? FALLBACK_IMAGES
            : FALLBACK_IMAGES.filter((img) => img.categorySlug === activeSlug)
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [activeSlug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const activeCategoryObj = categories.find((c) => c.slug === activeSlug);
  const pageTitle = activeCategoryObj ? `${activeCategoryObj.name} — Photo Gallery` : 'Photo Gallery';

  return (
    <PageLayout>
      <SEOHead
        title={pageTitle}
        description="Authentic 29-photograph gallery of Gurukul Central School, Ghosi, Jehanabad — campus building, classrooms, morning yoga, Annual Day, sports, and district awards."
        path={activeSlug === 'all' ? '/gallery' : `/gallery/${activeSlug}`}
      />

      <PageHero
        eyebrow="Authentic Visual Archive"
        title={activeCategoryObj ? activeCategoryObj.name : 'Photo Gallery'}
        description={
          activeCategoryObj?.description ||
          '29 verified photographs documenting campus architecture, classrooms, morning yoga, Annual Day celebrations, and district-level honours at Gurukul Central School.'
        }
        breadcrumbs={
          activeCategoryObj
            ? [{ label: 'Gallery', to: '/gallery' }, { label: activeCategoryObj.name }]
            : [{ label: 'Gallery' }]
        }
        backgroundAsset="femaleFacultyStudentsTrophy"
        backgroundPosition="top"
      />

      <section className="section-spacing bg-white">
        <div className="container-editorial">
          {/* Category Filter Bar */}
          <nav aria-label="Gallery Categories" className="mb-10 flex flex-wrap gap-2 border-b border-[#E5E1D8] pb-5">
            <Link
              to="/gallery"
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors border ${
                activeSlug === 'all'
                  ? 'border-[#14243A] bg-[#14243A] text-[#F7F5EF]'
                  : 'border-[#E5E1D8] bg-[#FAF9F5] text-[#5C646E] hover:border-[#14243A] hover:text-[#14243A]'
              }`}
            >
              All Photographs ({FALLBACK_IMAGES.length})
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to={`/gallery/${cat.slug}`}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors border ${
                  activeSlug === cat.slug
                    ? 'border-[#14243A] bg-[#14243A] text-[#F7F5EF]'
                    : 'border-[#E5E1D8] bg-[#FAF9F5] text-[#5C646E] hover:border-[#14243A] hover:text-[#14243A]'
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </nav>

          {loading && images.length === 0 ? (
            <LoadingState label="Loading school gallery…" />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {images.map((img) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setLightboxImage(img)}
                  className="group text-left border border-[#E5E1D8] bg-[#FAF9F5] overflow-hidden transition-all duration-300 hover:border-[#B89A60] hover:shadow-[0_14px_34px_-16px_rgba(20,36,58,0.22)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#14243A]">
                    <img
                      src={img.imageUrl}
                      alt={img.altText}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <span className="absolute right-3 top-3 bg-[#0D1827]/75 p-2 text-[#F7F5EF] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F733D]">
                      {img.categorySlug.replace(/-/g, ' ')}
                    </p>
                    <h3 className="mt-1 font-editorial text-xl font-medium text-[#14243A] leading-snug">
                      {img.title}
                    </h3>
                    {img.caption && (
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5C646E] line-clamp-2">
                        {img.caption}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09121E]/92 p-4 sm:p-8 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-white border border-[#B89A60]/50 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close photograph viewer"
              className="absolute right-3 top-3 z-10 bg-[#0D1827]/85 p-2 text-white hover:bg-[#14243A]"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxImage.imageUrl}
              alt={lightboxImage.altText}
              className="max-h-[75vh] w-full object-contain bg-[#09121E]"
            />
            <div className="p-5 sm:p-6 bg-white">
              <h3 className="font-editorial text-2xl font-medium text-[#14243A]">
                {lightboxImage.title}
              </h3>
              {lightboxImage.caption && (
                <p className="mt-1 text-sm text-[#5C646E]">{lightboxImage.caption}</p>
              )}
              <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-[#8F733D]">
                Verified Source: {lightboxImage.sourceNote || 'Official Gurukul Central School Archive'}
              </p>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
