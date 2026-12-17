import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BookOpen, Calendar, MapPin, X } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { SEOHead } from '../components/ui/SEOHead';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { useSiteContent } from '../context/SiteContentContext';
import { SCHOOL_ASSETS } from '../data/schoolAssets';
import {
  EDITORIAL_EASE,
  EditorialCurtainImage,
  ScrollProgressRule,
} from '../components/home/HomeMotionPrimitives';
import { HomeHeroCinema } from '../components/home/HomeHeroCinema';
import {
  AcademicStageExplorer,
  CampusMomentsReel,
  HeritageMetricsRibbon,
  LeadershipEditorialSpread,
  VerifiedDistinctionsSection,
  VerticalNoticeBoard,
} from '../components/home/HomeInteractiveSections';

interface LightboxPhoto {
  url: string;
  title: string;
  caption: string;
}

export default function HomePage() {
  const { content, notices, events } = useSiteContent();
  const prefersReduced = useReducedMotion();
  const [lightbox, setLightbox] = useState<LightboxPhoto | null>(null);

  const latestEvents = events.slice(0, 3);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openLightbox = (url: string, title: string, caption: string) => {
    setLightbox({ url, title, caption });
  };

  return (
    <PageLayout>
      <SEOHead
        title="Gurukul Central School | Ghosi, Jehanabad, Bihar"
        description="Official website of Gurukul Central School, SH71, Ghoshi / Khopura, Ghosi Dhampur Road, Jehanabad, Bihar 804406 — Est. 4 Sept 2009. Swachh Vidyalaya Puraskar 5-Star Awardee."
        path="/"
      />

      {/* Hairline Gold Reading Progress Rule */}
      <ScrollProgressRule />

      {/* 1. CINEMATIC 3-SCENE PARALLAX HERO */}
      <HomeHeroCinema />

      {/* 2. ANIMATED VERIFIED HERITAGE METRICS RIBBON */}
      <HeritageMetricsRibbon />

      {/* 3. INSTITUTIONAL INTRODUCTION — ARCHITECTURAL CURTAIN REVEAL */}
      <section id="institutional-heritage" className="section-spacing bg-[#F7F5EF]">
        <div className="container-editorial">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2.5 hidden sm:block border border-[#B89A60]/45"
                />
                <EditorialCurtainImage
                  src={SCHOOL_ASSETS.annualDayBanner.sourceUrl}
                  alt={SCHOOL_ASSETS.annualDayBanner.altText}
                  caption='Annual Day Stage at Gurukul Central School, Ghosi — bearing the official school crest and motto.'
                  aspect="16/10"
                  curtainTone="navy"
                  onClick={() =>
                    openLightbox(
                      SCHOOL_ASSETS.annualDayBanner.sourceUrl,
                      SCHOOL_ASSETS.annualDayBanner.title,
                      SCHOOL_ASSETS.annualDayBanner.caption
                    )
                  }
                />
              </div>
            </div>

            <Reveal delay={0.1} className="lg:col-span-6">
              <SectionHeading
                eyebrow={content.homepageIntro.eyebrow}
                title={content.homepageIntro.heading}
              />
              <p className="mt-6 text-base leading-relaxed text-[#252B32]">
                {content.homepageIntro.body}
              </p>
              <p className="mt-4 text-[0.96rem] leading-relaxed text-[#5C646E]">
                {content.homepageIntro.secondaryBody}
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-3 border-t border-[#DCD5C5] pt-7">
                {[
                  {
                    title: 'Excellence',
                    desc: 'Structured English-medium academics proven by district-topping Olympiad scholars.',
                  },
                  {
                    title: 'Discipline',
                    desc: 'Morning yoga, punctuality, uniform pride, and respectful conduct every single day.',
                  },
                  {
                    title: 'Skill Development',
                    desc: 'Stage confidence, sports spirit, civic awareness, and balanced character formation.',
                  },
                ].map((pillar, i) => (
                  <Reveal key={pillar.title} delay={0.08 * i} y={14}>
                    <h3 className="font-editorial text-xl font-semibold text-[#14243A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5C646E]">{pillar.desc}</p>
                  </Reveal>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button to="/about" variant="primary">
                  Our Story &amp; Heritage
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/about/vision-mission" variant="secondary">
                  Vision &amp; Mission
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE LEADERSHIP & PRINCIPAL'S DESK SPREAD */}
      <LeadershipEditorialSpread
        name={content.principalMessage.name}
        designation={content.principalMessage.designation}
        quote={content.principalMessage.quote}
        message={content.principalMessage.message}
        onInspectPhoto={openLightbox}
      />

      {/* 5. INTERACTIVE ACADEMIC STAGE EXPLORER */}
      <AcademicStageExplorer />

      {/* 6. CAMPUS & LEARNING ENVIRONMENT — CURTAIN-UNVEIL TRIPTYCH */}
      <section className="section-spacing bg-white">
        <div className="container-editorial">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Campus & Environment"
              title="Open Skies, Clean Facilities & Safe Learning Spaces"
              subtitle="Along State Highway 71 in Ghosi, Jehanabad, our campus pairs a standing academic block amid green fields with expansive morning yoga grounds, 3,900+ library books, 5-star water hygiene, and CCTV supervision."
            />
            <Button to="/campus" variant="secondary" className="shrink-0 self-start lg:self-end">
              Tour the Campus
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          <div className="mt-9 grid gap-7 md:grid-cols-3">
            {[
              {
                asset: SCHOOL_ASSETS.campusBuildingExpansion,
                pos: 'top' as const,
                title: 'Campus Building & Growth Vision',
                desc: 'Accessible along SH71, Ghosi Dhampur Road, our private academic building continues to expand to serve growing cohorts across Jehanabad.',
              },
              {
                asset: SCHOOL_ASSETS.morningYogaField,
                pos: 'center' as const,
                title: 'Expansive Assembly & Yoga Ground',
                desc: 'Open sunlit campus field hosting whole-school morning yoga, pranayama, assemblies, and outdoor sports.',
              },
              {
                asset: SCHOOL_ASSETS.principalOfficeCctvStudents,
                pos: 'top' as const,
                title: 'Safe, Clean & CCTV-Monitored Campus',
                desc: 'Active CCTV monitoring, 100%-rated safe water standards, and attentive faculty supervision throughout school hours (7:30 AM – 2:30 PM).',
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 0.08}>
                <article className="group">
                  <EditorialCurtainImage
                    src={card.asset.sourceUrl}
                    alt={card.asset.altText}
                    caption={card.asset.caption}
                    aspect="4/3"
                    objectPosition={card.pos}
                    curtainTone="ivory"
                    onClick={() => openLightbox(card.asset.sourceUrl, card.asset.title, card.asset.caption)}
                  />
                  <h3 className="mt-5 font-editorial text-2xl font-medium text-[#14243A] group-hover:text-[#8F733D] transition-colors">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C646E]">{card.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE CAMPUS MOMENTS HORIZONTAL FILMSTRIP */}
      <CampusMomentsReel onInspectPhoto={openLightbox} />

      {/* 8. VERIFIED HONOURS & CERTIFICATES (CLICK TO INSPECT) */}
      <VerifiedDistinctionsSection onInspectPhoto={openLightbox} />

      {/* 9. NEWS, EVENTS & OFFICIAL NOTICE BOARD */}
      <section className="section-spacing bg-[#FAF9F5]">
        <div className="container-editorial">
          <div className="grid gap-10 lg:gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-end justify-between gap-4 border-b border-[#E5E1D8] pb-5">
                <div>
                  <p className="eyebrow">Journal &amp; Milestones</p>
                  <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#14243A]">
                    News &amp; Events
                  </h2>
                </div>
                <Link
                  to="/news"
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14243A] hover:text-[#8F733D] inline-flex items-center gap-1"
                >
                  All News <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-6 space-y-6">
                {latestEvents.map((ev, i) => (
                  <Reveal key={ev.id} delay={i * 0.06} y={14}>
                    <article className="group grid sm:grid-cols-12 gap-5 border-b border-[#E5E1D8] pb-6 last:border-b-0">
                      {ev.coverImageUrl && (
                        <Link
                          to={`/news/${ev.slug}`}
                          className="sm:col-span-4 aspect-[4/3] overflow-hidden bg-[#14243A] block"
                        >
                          <img
                            src={ev.coverImageUrl}
                            alt={ev.coverImageAlt || ev.title}
                            loading="lazy"
                            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          />
                        </Link>
                      )}
                      <div className={ev.coverImageUrl ? 'sm:col-span-8' : 'sm:col-span-12'}>
                        <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-[#737B84]">
                          <span className="text-[#8F733D] font-semibold">{ev.category}</span>
                          <span>·</span>
                          <time dateTime={ev.eventDate} className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3" aria-hidden="true" />
                            {new Date(ev.eventDate).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric',
                            })}
                          </time>
                        </div>
                        <h3 className="mt-1.5 font-editorial text-2xl font-medium text-[#14243A] leading-snug">
                          <Link
                            to={`/news/${ev.slug}`}
                            className="group-hover:text-[#8F733D] transition-colors"
                          >
                            {ev.title}
                          </Link>
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#5C646E] line-clamp-2">
                          {ev.excerpt}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={0.1} className="lg:col-span-5">
              <VerticalNoticeBoard notices={notices} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10. FULL-BLEED PHOTOGRAPHIC ADMISSION INVITATION */}
      <section className="relative overflow-hidden bg-[#0D1827] py-16 sm:py-20 text-[#F7F5EF]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <motion.img
            src={SCHOOL_ASSETS.groundWelcomeLineup.sourceUrl}
            alt={SCHOOL_ASSETS.groundWelcomeLineup.altText}
            loading="lazy"
            initial={prefersReduced ? false : { scale: 1.08 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.4, ease: EDITORIAL_EASE }}
            className="h-full w-full object-cover object-top opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09121E]/96 via-[#14243A]/85 to-[#09121E]/85" />
        </div>

        <div className="container-editorial relative z-10">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow-light">Admissions · SH71, Ghosi, Jehanabad</p>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-[3.4rem] font-medium leading-[1.08]">
              Visit Gurukul Central School &amp; Begin Your Child&apos;s Journey
            </h2>
            <div className="mx-auto mt-5 h-px w-20 bg-[#B89A60]" />
            <p className="mt-5 text-base leading-relaxed text-[#F7F5EF]/88">
              Submit an online admission enquiry or visit our campus office Monday to Saturday
              (7:30 AM – 2:30 PM) along SH71, Ghosi Dhampur Road, Jehanabad.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button to="/admissions/enquiry" variant="gold" size="lg">
                Submit Admission Enquiry
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/admissions" variant="outline-light" size="lg">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Admissions Process
              </Button>
              <Button to="/contact" variant="outline-light" size="lg">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Directions &amp; Contact
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* MUSEUM-GRADE HOMEPAGE LIGHTBOX */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#09121E]/92 p-4 sm:p-8 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="relative max-w-5xl w-full bg-white border border-[#B89A60]/50 overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photograph viewer"
                className="absolute right-3 top-3 z-10 bg-[#0D1827]/85 p-2 text-white hover:bg-[#14243A]"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={lightbox.url}
                alt={lightbox.title}
                className="max-h-[75vh] w-full object-contain bg-[#09121E]"
              />
              <div className="p-5 sm:p-6 bg-white">
                <h3 className="font-editorial text-2xl font-medium text-[#14243A]">
                  {lightbox.title}
                </h3>
                <p className="mt-1 text-sm text-[#5C646E]">{lightbox.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
}
