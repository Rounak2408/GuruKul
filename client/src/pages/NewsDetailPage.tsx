import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { PageHero } from '../components/layout/PageHero';
import { SEOHead } from '../components/ui/SEOHead';
import { LoadingState, ErrorState } from '../components/ui/LoadingState';
import { Button } from '../components/ui/Button';
import { api } from '../services/api';
import { DEFAULT_EVENTS } from '../data/defaultSchoolUpdates';
import type { EventItem } from '../types';

export default function NewsDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const fallbackEvent = slug ? DEFAULT_EVENTS.find((e) => e.slug === slug) ?? null : null;
  const [event, setEvent] = useState<EventItem | null>(fallbackEvent);
  const [loading, setLoading] = useState(!fallbackEvent);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!slug) return;
    let active = true;
    const localMatch = DEFAULT_EVENTS.find((e) => e.slug === slug) ?? null;
    if (localMatch) {
      setEvent(localMatch);
      setLoading(false);
      setError('');
    } else {
      setLoading(true);
      setError('');
    }
    api
      .getEventBySlug(slug)
      .then((res) => {
        if (active && res?.event) {
          setEvent(res.event);
          setError('');
        }
      })
      .catch(() => {
        if (active && !localMatch) {
          setError('The requested news article or event could not be found.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  return (
    <PageLayout>
      <SEOHead
        title={event ? event.title : 'News & Events'}
        description={event ? event.excerpt : 'Official school announcement from Gurukul Central School, Ghosi, Jehanabad.'}
        path={`/news/${slug ?? ''}`}
        ogType="article"
      />

      <PageHero
        eyebrow={event ? `News & Events · ${event.category}` : 'News & Events'}
        title={event ? event.title : 'School Update'}
        description={event ? event.excerpt : ''}
        breadcrumbs={[
          { label: 'News & Events', to: '/news' },
          { label: event ? event.title : 'Article' },
        ]}
        backgroundUrl={event?.coverImageUrl}
        backgroundAsset="annualDayBanner"
        backgroundPosition="top"
      />

      <section className="section-spacing bg-white">
        <div className="container-editorial max-w-4xl">
          {loading ? (
            <LoadingState label="Loading article…" />
          ) : error || !event ? (
            <ErrorState title="Article Not Found" message={error} />
          ) : (
            <article>
              <div className="mb-8 flex flex-wrap items-center gap-5 border-b border-[#E5E1D8] pb-5 text-xs uppercase tracking-[0.15em] text-[#5C646E]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#8F733D]" />
                  {new Date(event.eventDate).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#8F733D]" />
                  {event.location}
                </span>
              </div>

              {event.coverImageUrl && (
                <figure className="mb-8 overflow-hidden border border-[#E5E1D8] bg-[#14243A]">
                  <img
                    src={event.coverImageUrl}
                    alt={event.coverImageAlt || event.title}
                    className="w-full max-h-[520px] object-cover object-top"
                  />
                  {event.coverImageAlt && (
                    <figcaption className="bg-[#F7F5EF] px-5 py-3 text-xs text-[#5C646E] border-t border-[#E5E1D8]">
                      {event.coverImageAlt}
                    </figcaption>
                  )}
                </figure>
              )}

              <div className="space-y-5 text-base leading-relaxed text-[#252B32] whitespace-pre-line">
                {event.body}
              </div>

              <div className="mt-12 border-t border-[#E5E1D8] pt-8 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/news"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#14243A] hover:text-[#8F733D]"
                >
                  <ArrowLeft className="h-4 w-4" /> Back to News &amp; Events
                </Link>
                <Button to="/admissions/enquiry" variant="primary" size="sm">
                  Admission Enquiry
                </Button>
              </div>
            </article>
          )}
        </div>
      </section>
    </PageLayout>
  );
}
