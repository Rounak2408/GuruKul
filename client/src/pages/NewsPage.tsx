import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { PageHero } from '../components/layout/PageHero';
import { SEOHead } from '../components/ui/SEOHead';
import { LoadingState } from '../components/ui/LoadingState';
import { api } from '../services/api';
import { DEFAULT_EVENTS } from '../data/defaultSchoolUpdates';
import type { EventItem } from '../types';

const CATEGORIES = ['all', 'announcement', 'academic', 'cultural', 'sports', 'celebration'] as const;

function filterFallbackEvents(cat: string): EventItem[] {
  return cat === 'all' ? DEFAULT_EVENTS : DEFAULT_EVENTS.filter((e) => e.category === cat);
}

export default function NewsPage() {
  const [category, setCategory] = useState<string>('all');
  const [events, setEvents] = useState<EventItem[]>(() => filterFallbackEvents('all'));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    const fallback = filterFallbackEvents(category);
    setEvents(fallback);
    api
      .getEvents(category)
      .then((res) => {
        if (active && Array.isArray(res.items)) {
          setEvents(res.items.length > 0 || category !== 'all' ? res.items : fallback);
        }
      })
      .catch(() => {
        if (active) setEvents(fallback);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [category]);

  return (
    <PageLayout>
      <SEOHead
        title="News & Events"
        description="Official school news, district honours, Annual Day milestones, and announcements from Gurukul Central School, Ghosi, Jehanabad."
        path="/news"
      />

      <PageHero
        eyebrow="School Journal"
        title="News & Events"
        description="Documented honours, cultural milestones, sports gatherings, and official announcements from Gurukul Central School, Ghosi."
        breadcrumbs={[{ label: 'News & Events' }]}
        backgroundAsset="olympiadSpFelicitation"
        backgroundPosition="top"
      />

      <section className="section-spacing bg-white">
        <div className="container-editorial">
          <div className="mb-10 flex flex-wrap gap-2 border-b border-[#E5E1D8] pb-5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors ${
                  category === cat
                    ? 'border-[#14243A] bg-[#14243A] text-[#F7F5EF]'
                    : 'border-[#E5E1D8] bg-[#FAF9F5] text-[#5C646E] hover:border-[#14243A]'
                }`}
              >
                {cat === 'all' ? 'All Updates' : cat}
              </button>
            ))}
          </div>

          {loading && events.length === 0 ? (
            <LoadingState label="Loading school news & events…" />
          ) : events.length === 0 ? (
            <div className="border border-[#E5E1D8] bg-[#F7F5EF] p-12 text-center">
              <p className="font-editorial text-2xl text-[#14243A]">
                No Published Updates in This Category Yet
              </p>
              <p className="mt-2 text-sm text-[#5C646E]">
                Official school events and announcements published via the Admin Dashboard will appear here.
              </p>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2">
              {events.map((ev) => (
                <article
                  key={ev.id}
                  className="group flex flex-col border border-[#E5E1D8] bg-[#FAF9F5] overflow-hidden transition-all duration-300 hover:border-[#B89A60] hover:shadow-md"
                >
                  {ev.coverImageUrl && (
                    <Link to={`/news/${ev.slug}`} className="aspect-[16/10] overflow-hidden bg-[#14243A] block">
                      <img
                        src={ev.coverImageUrl}
                        alt={ev.coverImageAlt || ev.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </Link>
                  )}
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.15em] text-[#737B84]">
                      <span className="font-semibold text-[#8F733D]">{ev.category}</span>
                      <span>·</span>
                      <time dateTime={ev.eventDate} className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(ev.eventDate).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </time>
                    </div>
                    <h2 className="mt-3 font-editorial text-2xl sm:text-3xl font-medium text-[#14243A] leading-snug">
                      <Link to={`/news/${ev.slug}`} className="hover:text-[#8F733D] transition-colors">
                        {ev.title}
                      </Link>
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#5C646E] flex-1">{ev.excerpt}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-[#E5E1D8] pt-4">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#737B84]">
                        <MapPin className="h-3.5 w-3.5 text-[#8F733D]" />
                        {ev.location}
                      </span>
                      <Link
                        to={`/news/${ev.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#14243A] hover:text-[#8F733D]"
                      >
                        Read <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
}
