import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ExternalLink, MapPin, ShieldCheck } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { SEOHead } from '../components/ui/SEOHead';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { SCHOOL_IDENTITY } from '../data/schoolIdentity';
import { SCHOOL_ASSETS } from '../data/schoolAssets';
import { useSiteContent } from '../context/SiteContentContext';
import {
  AccessibleLightbox,
  AnimatedGoldRule,
  CinematicPageHero,
  ClipRevealImage,
  EASE_EDITORIAL,
  StaggerGroup,
  StaggerItem,
  type LightboxItem,
} from '../components/motion/EditorialMotion';
import { InstitutionalTimeline } from '../components/about/InstitutionalTimeline';

const ACHIEVEMENT_GALLERY: Array<
  LightboxItem & { aspect: '4/3' | '16/10'; objectPosition: 'center' | 'top'; badge: string }
> = [
  {
    url: SCHOOL_ASSETS.swachhVidyalayaCert1.sourceUrl,
    title: SCHOOL_ASSETS.swachhVidyalayaCert1.title,
    caption: SCHOOL_ASSETS.swachhVidyalayaCert1.caption,
    category: 'Ministry of Education',
    badge: '5-Star · 92%',
    aspect: '4/3',
    objectPosition: 'center',
  },
  {
    url: SCHOOL_ASSETS.hindustanOlympiadTopperCert.sourceUrl,
    title: SCHOOL_ASSETS.hindustanOlympiadTopperCert.title,
    caption: SCHOOL_ASSETS.hindustanOlympiadTopperCert.caption,
    category: 'Hindustan Olympiad 2021',
    badge: '1st in District',
    aspect: '4/3',
    objectPosition: 'center',
  },
  {
    url: SCHOOL_ASSETS.pressCoverageSwachh.sourceUrl,
    title: SCHOOL_ASSETS.pressCoverageSwachh.title,
    caption: SCHOOL_ASSETS.pressCoverageSwachh.caption,
    category: 'Jehanabad Print Media',
    badge: 'Press Feature',
    aspect: '4/3',
    objectPosition: 'top',
  },
  {
    url: SCHOOL_ASSETS.principalSwachhVidyalayaDm.sourceUrl,
    title: SCHOOL_ASSETS.principalSwachhVidyalayaDm.title,
    caption: SCHOOL_ASSETS.principalSwachhVidyalayaDm.caption,
    category: 'DM Felicitation',
    badge: 'District Honour',
    aspect: '4/3',
    objectPosition: 'top',
  },
  {
    url: SCHOOL_ASSETS.olympiadSpFelicitation.sourceUrl,
    title: SCHOOL_ASSETS.olympiadSpFelicitation.title,
    caption: SCHOOL_ASSETS.olympiadSpFelicitation.caption,
    category: 'SP Office, Jehanabad',
    badge: 'Scholar Awards',
    aspect: '4/3',
    objectPosition: 'top',
  },
  {
    url: SCHOOL_ASSETS.swachhVidyalayaCert2.sourceUrl,
    title: SCHOOL_ASSETS.swachhVidyalayaCert2.title,
    caption: SCHOOL_ASSETS.swachhVidyalayaCert2.caption,
    category: 'Ministry of Education',
    badge: '5-Star Award',
    aspect: '4/3',
    objectPosition: 'center',
  },
];

export default function AboutPage() {
  const { content } = useSiteContent();
  const prefersReduced = useReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const principalParagraphs = content.principalMessage.message
    .split('\n')
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <PageLayout>
      <SEOHead
        title="About Gurukul Central School"
        description="Discover the founding story (Est. 4 Sept 2009), heritage timeline, Vision & Mission, Principal's address, and verified district honours of Gurukul Central School in Ghosi, Jehanabad, Bihar."
        path="/about"
      />

      {/* =====================================================================
          1. CINEMATIC HERO — 1.08 -> 1 SCALE, STAGGERED WORD REVEAL & CTAs
         ===================================================================== */}
      <CinematicPageHero
        eyebrow="Established 4 September 2009 · Ghosi, Jehanabad"
        title="About Gurukul Central School"
        description="A New Star Of Milestone Education Horizon — co-educational English-medium schooling built on Excellence, Discipline, and Skill Development."
        breadcrumbs={[{ label: 'About Gurukul' }]}
        imageUrl={SCHOOL_ASSETS.annualDayBanner.sourceUrl}
        imageAlt={SCHOOL_ASSETS.annualDayBanner.altText}
        ctas={[
          { label: 'Vision & Mission', to: '/about/vision-mission', variant: 'gold' },
          { label: 'Admission Enquiry', to: '/admissions/enquiry', variant: 'outline' },
        ]}
      />

      {/* =====================================================================
          2. INSTITUTIONAL HERITAGE & STORY — ALTERNATING CLIP-PATH REVEALS
         ===================================================================== */}
      <section className="section-spacing bg-white">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <SectionHeading
                eyebrow="Institutional Heritage"
                title="Serving Ghosi and Jehanabad Since 2009"
              />
            </Reveal>

            <StaggerGroup className="space-y-4">
              <StaggerItem>
                <p className="text-base leading-relaxed text-[#252B32]">
                  {content.homepageIntro.body}
                </p>
              </StaggerItem>
              <StaggerItem>
                <p className="text-[0.98rem] leading-relaxed text-[#5C646E]">
                  {content.homepageIntro.secondaryBody}
                </p>
              </StaggerItem>
              <StaggerItem>
                <p className="text-[0.98rem] leading-relaxed text-[#5C646E]">
                  Inspired by the timeless Indian ideal of the <em>Gurukul</em>—attentive
                  mentorship, moral clarity, and disciplined mastery—our school brings together
                  structured classroom learning, daily morning yoga, civic pride, and respectful
                  community engagement across Jehanabad district.
                </p>
              </StaggerItem>
            </StaggerGroup>

            {/* Alternating Directional Clip-Path Photography Pair */}
            <div className="pt-4 grid gap-5 sm:grid-cols-2">
              <ClipRevealImage
                src={SCHOOL_ASSETS.nationalDayPoliceDignitaries.sourceUrl}
                alt={SCHOOL_ASSETS.nationalDayPoliceDignitaries.altText}
                caption="Civic dignitaries, police officers, faculty & Gurukul students at National Day celebrations."
                direction="left"
                objectPosition="top"
              />
              <ClipRevealImage
                src={SCHOOL_ASSETS.morningAssemblyPodium.sourceUrl}
                alt={SCHOOL_ASSETS.morningAssemblyPodium.altText}
                caption="Morning assembly and guided wellness from the podium across the open campus ground."
                direction="right"
              />
            </div>
          </div>

          {/* Right Column: Building Reveal + Verified Institutional Profile */}
          <div className="lg:col-span-5 space-y-6">
            <ClipRevealImage
              src={SCHOOL_ASSETS.campusMasterplan.sourceUrl}
              alt={SCHOOL_ASSETS.campusMasterplan.altText}
              caption="Architectural elevation vision of the multi-story Gurukul Central School academic block in Ghosi."
              aspect="4/3"
              direction="up"
              objectPosition="center"
            />

            <Reveal delay={0.08}>
              <div className="border border-[#E5E1D8] border-t-2 border-t-[#B89A60] bg-[#F7F5EF] p-6">
                <p className="eyebrow">Verified Institutional Profile</p>
                <dl className="mt-4 divide-y divide-[#DCD5C5] text-sm">
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#5C646E]">Official Name</dt>
                    <dd className="font-medium text-[#14243A] text-right">
                      {SCHOOL_IDENTITY.officialName}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#5C646E]">Founded</dt>
                    <dd className="font-medium text-[#14243A] text-right">
                      {SCHOOL_IDENTITY.established.value}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#5C646E]">UDISE+ Code</dt>
                    <dd className="font-mono text-xs font-semibold text-[#14243A] text-right">
                      {SCHOOL_IDENTITY.udiseCode.value}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#5C646E]">Library Collection</dt>
                    <dd className="font-medium text-[#14243A] text-right">
                      {SCHOOL_IDENTITY.libraryBooks}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#5C646E]">School Hours</dt>
                    <dd className="font-medium text-[#14243A] text-right">
                      Mon–Sat · 7:30 AM – 2:30 PM
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[#5C646E]">Location</dt>
                    <dd className="font-medium text-[#14243A] text-right">
                      SH71, Ghosi, Jehanabad 804406
                    </dd>
                  </div>
                </dl>
                <p className="mt-4 flex items-start gap-2 text-xs text-[#5C646E]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#8F733D]" />
                  <span>{SCHOOL_IDENTITY.udiseCode.sourceNote}</span>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. PROGRESSIVE INSTITUTIONAL TIMELINE
         ===================================================================== */}
      <InstitutionalTimeline />

      {/* =====================================================================
          4. VISION & MISSION — REFINED INTERACTIVE EDITORIAL CARDS
         ===================================================================== */}
      <section className="relative overflow-hidden section-spacing bg-[#14243A] text-[#F7F5EF]">
        <motion.div
          aria-hidden="true"
          initial={prefersReduced ? false : { opacity: 0.25 }}
          whileInView={{ opacity: 0.45 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: EASE_EDITORIAL }}
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 20%, rgba(184, 154, 96, 0.22) 0%, transparent 45%), radial-gradient(circle at 82% 85%, rgba(184, 154, 96, 0.16) 0%, transparent 45%)',
          }}
        />

        <div className="container-editorial relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                eyebrow="Guiding Philosophy"
                title="Vision & Mission"
                subtitle="Every classroom lesson, morning assembly, and student milestone is anchored in clarity of purpose."
                light
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                to="/about/vision-mission"
                className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D9C69F] transition-colors hover:text-white"
              >
                <span>Explore Full Philosophy</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <StaggerGroup className="mt-10 grid gap-6 lg:grid-cols-2" stagger={0.12}>
            <StaggerItem>
              <div className="group relative h-full border border-[#B89A60]/35 bg-[#0D1827]/75 p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1 hover:border-[#B89A60] hover:bg-[#0D1827]">
                <span className="eyebrow-light">01 · Our Vision</span>
                <h3 className="mt-3 font-editorial text-3xl font-medium text-[#F7F5EF]">
                  Nurturing Thoughtful, Self-Reliant Citizens
                </h3>
                <AnimatedGoldRule widthClass="w-16" className="mt-4" />
                <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#F7F5EF]/82">
                  To stand as Jehanabad’s most trusted centre of English-medium schooling—recognised
                  for quiet academic rigour, healthy mind-and-body discipline, 5-star campus
                  cleanliness, and the steady formation of capable, ethical young leaders.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="group relative h-full border border-[#B89A60]/35 bg-[#0D1827]/75 p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1 hover:border-[#B89A60] hover:bg-[#0D1827]">
                <span className="eyebrow-light">02 · Our Mission</span>
                <h3 className="mt-3 font-editorial text-3xl font-medium text-[#F7F5EF]">
                  Daily Consistency in Teaching and Care
                </h3>
                <AnimatedGoldRule widthClass="w-16" delay={0.1} className="mt-4" />
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#F7F5EF]/82">
                  <li className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B89A60]" />
                    <span>Structured English-medium literacy, numeracy, and Olympiad readiness.</span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B89A60]" />
                    <span>Morning yoga, outdoor sports, and cultural expression for every child.</span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B89A60]" />
                    <span>Transparent, welcoming stewardship with families across Ghosi and Jehanabad.</span>
                  </li>
                </ul>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* =====================================================================
          5. PRINCIPAL'S MESSAGE — PORTRAIT REVEAL + STAGGERED TEXT + GOLD RULE
         ===================================================================== */}
      <section className="section-spacing bg-white border-b border-[#E5E1D8]">
        <div className="container-editorial">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ClipRevealImage
                src={SCHOOL_ASSETS.principalOlympiadShield.sourceUrl}
                alt={SCHOOL_ASSETS.principalOlympiadShield.altText}
                caption="School leadership honoured with the Hindustan Gurukul Award shield by SP Meenu Kumari, IPS."
                aspect="4/3"
                direction="left"
                objectPosition="top"
              />
            </div>

            <div className="lg:col-span-7 lg:pl-4">
              <Reveal>
                <p className="eyebrow">Institutional Leadership</p>
                <h2 className="mt-2.5 font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-medium text-[#14243A] leading-tight">
                  From the Principal&apos;s Desk
                </h2>
                <AnimatedGoldRule widthClass="w-20" className="mt-4" />
              </Reveal>

              <StaggerGroup className="mt-7 space-y-4">
                <StaggerItem>
                  <blockquote className="border-l-2 border-[#B89A60] pl-5 font-editorial text-2xl italic leading-snug text-[#14243A]">
                    &ldquo;{content.principalMessage.quote}&rdquo;
                  </blockquote>
                </StaggerItem>

                {principalParagraphs.map((paragraph, idx) => (
                  <StaggerItem key={idx}>
                    <p className="text-[0.97rem] leading-relaxed text-[#5C646E]">{paragraph}</p>
                  </StaggerItem>
                ))}

                <StaggerItem className="pt-4 border-t border-[#E5E1D8] flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-editorial text-xl font-semibold text-[#14243A]">
                      {content.principalMessage.name}
                    </p>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#737B84] mt-0.5">
                      {content.principalMessage.designation}
                    </p>
                  </div>
                  <Button to="/about/principals-desk" variant="secondary" size="sm">
                    Full Leadership Note
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </StaggerItem>
              </StaggerGroup>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. ACHIEVEMENT & PRESS GALLERY — STAGGERED ENTRANCE + NEXT/PREV LIGHTBOX
         ===================================================================== */}
      <section className="section-spacing bg-[#F7F5EF]">
        <div className="container-editorial">
          <Reveal>
            <SectionHeading
              eyebrow="Documented Honours & Regional Press"
              title="Achievement Gallery"
              subtitle="Verified Ministry of Education Swachh Vidyalaya Puraskar certificates, Hindustan Olympiad District Topper honour, and Jehanabad felicitations. Click any item to open the keyboard-accessible viewer."
            />
          </Reveal>

          <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.09}>
            {ACHIEVEMENT_GALLERY.map((item, idx) => (
              <StaggerItem key={item.title}>
                <ClipRevealImage
                  src={item.url}
                  alt={item.title}
                  caption={item.title}
                  badge={item.badge}
                  aspect={item.aspect}
                  direction={idx % 3 === 0 ? 'left' : idx % 3 === 1 ? 'up' : 'right'}
                  objectPosition={item.objectPosition}
                  onClick={() => setLightboxIndex(idx)}
                />
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Official Public Channels */}
          <StaggerGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
            {[
              {
                label: 'Google Business Profile',
                href: content.social.googleProfile,
                note: 'Photos, directions & hours',
              },
              {
                label: 'Official Facebook Page',
                href: content.social.facebook,
                note: '@mukesh6204',
              },
              {
                label: 'Instagram Profile',
                href: content.social.instagram,
                note: '@guru_kul2009',
              },
              {
                label: 'UDISE Directory Record',
                href: content.social.schoolDirectory,
                note: 'schools.org.in (10330202010)',
              },
            ].map((item) => (
              <StaggerItem key={item.label} y={14}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block border border-[#DCD5C5] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B89A60] hover:shadow-[0_12px_24px_-16px_rgba(20,36,58,0.2)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8F733D]">
                      Official Channel
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#737B84] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#14243A]" />
                  </div>
                  <p className="mt-2 font-editorial text-xl font-semibold text-[#14243A]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#5C646E]">{item.note}</p>
                </a>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="mt-8 flex items-center gap-2 text-xs text-[#5C646E]">
            <MapPin className="h-4 w-4 text-[#8F733D]" />
            <span>{SCHOOL_IDENTITY.address.full}</span>
          </div>
        </div>
      </section>

      {/* Accessible Achievement Lightbox (Next/Prev + ArrowLeft/ArrowRight/Escape) */}
      <AccessibleLightbox
        items={ACHIEVEMENT_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(next) => setLightboxIndex(next)}
      />
    </PageLayout>
  );
}
