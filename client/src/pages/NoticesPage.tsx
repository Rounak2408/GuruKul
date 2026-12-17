import { useEffect, useState } from 'react';
import { Calendar, Search, ExternalLink } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { PageHero } from '../components/layout/PageHero';
import { SEOHead } from '../components/ui/SEOHead';
import { HeritageImage } from '../components/ui/HeritageImage';
import { LoadingState } from '../components/ui/LoadingState';
import { api } from '../services/api';
import { DEFAULT_NOTICES } from '../data/defaultSchoolUpdates';
import type { NoticeItem } from '../types';

const NOTICE_CATEGORIES = ['all', 'admissions', 'examinations', 'academic', 'holiday', 'general'] as const;

function filterFallbackNotices(cat: string, query: string): NoticeItem[] {
  const q = query.trim().toLowerCase();
  return DEFAULT_NOTICES.filter((n) => {
    const catMatch = cat === 'all' || n.category === cat;
    const textMatch =
      !q ||
      n.title.toLowerCase().includes(q) ||
      n.summary.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q);
    return catMatch && textMatch;
  });
}

export default function NoticesPage() {
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [notices, setNotices] = useState<NoticeItem[]>(() => filterFallbackNotices('all', ''));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const fallback = filterFallbackNotices(category, search);
    setNotices(fallback);
    api
      .getNotices({ category, search: search.trim() || undefined })
      .then((res) => {
        if (active && Array.isArray(res.items)) {
          setNotices(res.items.length > 0 || category !== 'all' || search.trim() ? res.items : fallback);
        }
      })
      .catch(() => {
        if (active) setNotices(fallback);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [category, search]);

  return (
    <PageLayout>
      <SEOHead
        title="Notice Board"
        description="Official school circulars, timings, admission updates, and institutional notices from Gurukul Central School, Ghosi, Jehanabad."
        path="/notices"
      />

      <PageHero
        eyebrow="Official Communications"
        title="Notice Board"
        description="Published circulars, admission announcements, school timings, and official updates issued by Gurukul Central School, Ghosi."
        breadcrumbs={[{ label: 'Notice Board' }]}
        backgroundAsset="nationalDayPoliceDignitaries"
        backgroundPosition="top"
      />

      <section className="section-spacing bg-white">
        <div className="container-editorial grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E5E1D8] pb-5">
              <div className="flex flex-wrap gap-2">
                {NOTICE_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-2 text-xs font-semibold uppercase tracking-[0.13em] border transition-colors ${
                      category === cat
                        ? 'border-[#14243A] bg-[#14243A] text-[#F7F5EF]'
                        : 'border-[#E5E1D8] bg-[#FAF9F5] text-[#5C646E] hover:border-[#14243A]'
                    }`}
                  >
                    {cat === 'all' ? 'All' : cat}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-56">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#737B84]" />
                <label htmlFor="notice-search" className="sr-only">
                  Search notices
                </label>
                <input
                  id="notice-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search circulars…"
                  className="w-full border border-[#D7D2C6] bg-[#FAF9F5] py-2 pl-9 pr-3 text-xs focus:border-[#14243A] focus:bg-white"
                />
              </div>
            </div>

            {loading && notices.length === 0 ? (
              <LoadingState label="Loading official notices…" />
            ) : notices.length === 0 ? (
              <div className="border border-[#E5E1D8] bg-[#F7F5EF] p-12 text-center">
                <p className="font-editorial text-2xl text-[#14243A]">No Matching Notices Found</p>
                <p className="mt-2 text-sm text-[#5C646E]">
                  Try clearing your search filter or selecting All.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {notices.map((notice) => (
                  <article
                    key={notice.id}
                    className={`border bg-[#FAF9F5] p-7 ${
                      notice.priority === 'important'
                        ? 'border-[#B89A60] border-l-4 border-l-[#14243A]'
                        : 'border-[#E5E1D8]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2.5">
                        <span className="border border-[#B89A60]/60 bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8F733D]">
                          {notice.category}
                        </span>
                        {notice.priority === 'important' && (
                          <span className="bg-[#14243A] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F7F5EF]">
                            Important
                          </span>
                        )}
                      </div>
                      <time className="inline-flex items-center gap-1.5 text-[#737B84]">
                        <Calendar className="h-3.5 w-3.5" />
                        {new Date(notice.publishAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </time>
                    </div>

                    <h2 className="mt-3 font-editorial text-2xl sm:text-3xl font-medium text-[#14243A]">
                      {notice.title}
                    </h2>
                    <p className="mt-2 text-sm font-medium text-[#252B32]">{notice.summary}</p>
                    <p className="mt-3 text-sm leading-relaxed text-[#5C646E] whitespace-pre-line">
                      {notice.content}
                    </p>

                    {notice.attachmentUrl && (
                      <a
                        href={notice.attachmentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#14243A] underline underline-offset-4 hover:text-[#8F733D]"
                      >
                        View Circular Attachment <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <HeritageImage
              assetKey="swachhVidyalayaCert2"
              aspect="4/3"
              framed
              caption="Swachh Vidyalaya Puraskar 2021–22 District Level 5-Star Certificate."
            />
            <HeritageImage
              assetKey="pressCoverageSwachh"
              aspect="1/1"
              objectPosition="top"
              caption="Regional press coverage honouring Gurukul Central School, Ghosi."
            />
          </aside>
        </div>
      </section>
    </PageLayout>
  );
}
