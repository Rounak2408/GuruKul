import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import { ArrowRight, Award, BookOpen, CheckCircle2, FileText, ShieldCheck, Star, ZoomIn } from 'lucide-react';
import type { NoticeItem } from '../../types';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';
import { SCHOOL_ASSETS, type SchoolAssetKey } from '../../data/schoolAssets';
import { SCHOOL_IDENTITY } from '../../data/schoolIdentity';
import { CountUpNumber, EDITORIAL_EASE, EditorialCurtainImage } from './HomeMotionPrimitives';

/* ============================================================================
   1. VERIFIED HERITAGE METRICS RIBBON (Animated Tabular Numerals)
   ============================================================================ */
export function HeritageMetricsRibbon() {
  return (
    <section
      aria-label="Verified Institutional Highlights"
      className="bg-[#0D1827] text-[#F7F5EF] border-y border-[#B89A60]/35"
    >
      <div className="container-editorial py-6 sm:py-9">
        <dl className="grid grid-cols-2 lg:grid-cols-4 border border-[#B89A60]/25 lg:border-0 divide-x divide-y lg:divide-y-0 divide-[#B89A60]/25">
          <div className="p-4 sm:p-5 lg:py-0 lg:px-6 first:lg:pl-0">
            <dt className="text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9C69F]">
              Year Founded
            </dt>
            <dd className="mt-1.5 font-editorial text-3xl sm:text-5xl font-medium text-[#F7F5EF]">
              <CountUpNumber target={2009} />
            </dd>
            <p className="mt-1 text-[11px] sm:text-xs text-[#F7F5EF]/65">4 Sept · UDISE 10330202010</p>
          </div>

          <div className="p-4 sm:p-5 lg:py-0 lg:px-6">
            <dt className="text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9C69F]">
              Swachh Vidyalaya
            </dt>
            <dd className="mt-1.5 font-editorial text-3xl sm:text-5xl font-medium text-[#D9C69F]">
              <CountUpNumber target={92} suffix="%" />
            </dd>
            <p className="mt-1 text-[11px] sm:text-xs text-[#F7F5EF]/65">5-Star Govt. of India Award</p>
          </div>

          <div className="p-4 sm:p-5 lg:py-0 lg:px-6">
            <dt className="text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9C69F]">
              Hindustan Olympiad
            </dt>
            <dd className="mt-1.5 font-editorial text-3xl sm:text-5xl font-medium text-[#F7F5EF]">
              #<CountUpNumber target={1} />
            </dd>
            <p className="mt-1 text-[11px] sm:text-xs text-[#F7F5EF]/65">District Topper — Jehanabad</p>
          </div>

          <div className="p-4 sm:p-5 lg:py-0 lg:px-6">
            <dt className="text-[9.5px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9C69F]">
              Campus Library
            </dt>
            <dd className="mt-1.5 font-editorial text-3xl sm:text-5xl font-medium text-[#F7F5EF]">
              <CountUpNumber target={3900} suffix="+" formatCommas />
            </dd>
            <p className="mt-1 text-[11px] sm:text-xs text-[#F7F5EF]/65">Books · CCTV Campus</p>
          </div>
        </dl>
      </div>
    </section>
  );
}

/* ============================================================================
   2. INTERACTIVE LEADERSHIP & PRINCIPAL'S DESK EDITORIAL SPREAD
   ============================================================================ */
interface LeadershipPlate {
  key: SchoolAssetKey;
  tabLabel: string;
  caption: string;
  objectPosition: 'top' | 'center';
}

const LEADERSHIP_PLATES: LeadershipPlate[] = [
  {
    key: 'principalOlympiadShield',
    tabLabel: 'SP Jehanabad Honour',
    caption:
      'School leadership receiving the LIC Hindustan Olympiad — Hindustan Gurukul Award shield from SP Meenu Kumari, IPS.',
    objectPosition: 'top',
  },
  {
    key: 'principalSwachhVidyalayaDm',
    tabLabel: 'DM Swachh Puraskar',
    caption:
      'Receiving the Ministry of Education Swachh Vidyalaya Puraskar (5-Star, 92%) from District Magistrate, Jehanabad.',
    objectPosition: 'top',
  },
  {
    key: 'officeSeniorMentorship',
    tabLabel: 'Senior Mentoring',
    caption:
      'School leadership mentoring senior Gurukul scholars inside the campus office.',
    objectPosition: 'top',
  },
];

export function LeadershipEditorialSpread({
  name,
  designation,
  quote,
  message,
  onInspectPhoto,
}: {
  name: string;
  designation: string;
  quote: string;
  message: string;
  onInspectPhoto: (url: string, title: string, caption: string) => void;
}) {
  const [activeTab, setActiveTab] = useState(0);
  const prefersReduced = useReducedMotion();
  const current = LEADERSHIP_PLATES[activeTab];
  const asset = SCHOOL_ASSETS[current.key];

  return (
    <section className="section-spacing bg-white border-y border-[#E5E1D8]">
      <div className="container-editorial">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Interactive Crossfading Portrait Showcase */}
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2.5 hidden sm:block border border-[#B89A60]/40"
              />
              <button
                type="button"
                onClick={() => onInspectPhoto(asset.sourceUrl, asset.title, current.caption)}
                className="group relative block w-full aspect-[4/3] overflow-hidden bg-[#0D1827] text-left"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.key}
                    src={asset.sourceUrl}
                    alt={asset.altText}
                    initial={prefersReduced ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                    className={`h-full w-full object-cover ${
                      current.objectPosition === 'top' ? 'object-top' : 'object-center'
                    }`}
                  />
                </AnimatePresence>
                <span className="absolute right-3 top-3 bg-[#0D1827]/75 p-2 text-[#F7F5EF] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="absolute inset-x-0 bottom-0 block bg-gradient-to-t from-[#09121E]/92 via-[#09121E]/55 to-transparent px-5 pt-10 pb-3.5 text-xs leading-snug text-[#F7F5EF]/95">
                  {current.caption}
                </span>
              </button>
            </div>

            {/* Interactive Tab Switcher with Animated Gold Underline */}
            <div className="grid grid-cols-3 border border-[#E5E1D8] bg-[#FAF9F5]">
              {LEADERSHIP_PLATES.map((plate, idx) => {
                const isSelected = idx === activeTab;
                return (
                  <button
                    key={plate.key}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`relative px-2 py-3 text-[11px] font-semibold uppercase tracking-[0.09em] transition-colors ${
                      isSelected ? 'text-[#14243A]' : 'text-[#737B84] hover:text-[#14243A]'
                    }`}
                  >
                    {plate.tabLabel}
                    {isSelected && (
                      <motion.span
                        layoutId="leadership-tab-underline"
                        transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                        className="absolute inset-x-0 bottom-0 h-[2px] bg-[#B89A60]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Editorial Pull-Quote & Address */}
          <Reveal delay={0.1} className="lg:col-span-7 lg:pl-4">
            <p className="eyebrow">Leadership &amp; Stewardship</p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-[3rem] font-medium text-[#14243A] leading-[1.08]">
              From the Principal&apos;s Desk
            </h2>
            <div className="mt-4 h-px w-16 bg-[#B89A60]" />

            <blockquote className="mt-8 border-l-2 border-[#B89A60] pl-6 font-editorial text-2xl sm:text-[1.85rem] italic leading-snug text-[#14243A]">
              &ldquo;{quote}&rdquo;
            </blockquote>

            <p className="mt-6 text-base leading-relaxed text-[#5C646E] whitespace-pre-line">
              {message}
            </p>

            <div className="mt-8 border-t border-[#E5E1D8] pt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-editorial text-xl font-semibold text-[#14243A]">{name}</p>
                <p className="text-xs uppercase tracking-[0.16em] text-[#737B84] mt-1">
                  {designation}
                </p>
              </div>
              <Button to="/about/principals-desk" variant="secondary" size="sm">
                Read Full Leadership Note
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   3. INTERACTIVE ACADEMIC STAGE EXPLORER (Non-Template Editorial Selector)
   ============================================================================ */
interface AcademicStageDetail {
  id: string;
  numeral: string;
  title: string;
  grades: string;
  tagline: string;
  summary: string;
  highlights: string[];
  assetKey: SchoolAssetKey;
}

const INTERACTIVE_STAGES: AcademicStageDetail[] = [
  {
    id: 'pre-primary',
    numeral: '01',
    title: 'Pre-Primary Section',
    grades: 'Nursery · LKG · UKG',
    tagline: 'Curiosity, Spoken English & Warm Foundations',
    summary:
      'Young learners step into school life through joyful phonics, spoken English routines, storytelling, rhythm, and gentle classroom courtesy.',
    highlights: [
      'Joyful spoken English & phonological awareness',
      'Early numeracy, art, and cultural stage confidence',
      'Safe, attentive campus care during morning hours',
    ],
    assetKey: 'culturalKrishnaPerformance',
  },
  {
    id: 'primary',
    numeral: '02',
    title: 'Primary School',
    grades: 'Classes I – V',
    tagline: 'Reading Fluency, Clarity & Daily Discipline',
    summary:
      'Structured foundational mastery in English and Hindi literacy, clear handwriting, core arithmetic, environmental studies, and healthy daily habits.',
    highlights: [
      'Guided reading supported by our 3,900+ book library',
      'Strong arithmetic and foundational science inquiry',
      'Early participation in district Olympiad competitions',
    ],
    assetKey: 'olympiadJuniorAward',
  },
  {
    id: 'upper-primary',
    numeral: '03',
    title: 'Upper Primary & Senior',
    grades: 'Classes VI – X',
    tagline: 'Analytical Depth & District-Topping Excellence',
    summary:
      'Rigorous conceptual preparation across Languages, Mathematics, Science, and Social Studies—proven by Gurukul’s 1st Position in Jehanabad District at the Hindustan Olympiad.',
    highlights: [
      'Dedicated faculty mentorship & regular assessments',
      'District Olympiad & competitive reasoning preparation',
      'Leadership through assemblies, sports, and civic duties',
    ],
    assetKey: 'classroomSeniorDesks',
  },
];

const STAGE_AUTO_MS = 7000;

export function AcademicStageExplorer() {
  const [selectedIdx, setSelectedIdx] = useState(2); // Start on Senior Classroom showcase
  const [isPaused, setIsPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const timer = window.setInterval(() => {
      setSelectedIdx((prev) => (prev + 1) % INTERACTIVE_STAGES.length);
    }, STAGE_AUTO_MS);
    return () => window.clearInterval(timer);
  }, [prefersReduced, isPaused]);

  const activeStage = INTERACTIVE_STAGES[selectedIdx];
  const activeAsset = SCHOOL_ASSETS[activeStage.assetKey];

  return (
    <section
      className="section-spacing bg-[#0E1C2F] text-[#F7F5EF] relative overflow-hidden border-y border-[#B89A60]/25"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Subtle Architectural Grid & Warm Gold Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #D9C69F 1px, transparent 1px), linear-gradient(to bottom, #D9C69F 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 82% 12%, rgba(184, 154, 96, 0.2) 0%, transparent 45%), radial-gradient(circle at 12% 90%, rgba(184, 154, 96, 0.12) 0%, transparent 45%)',
        }}
      />

      <div className="container-editorial relative z-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Academic Architecture"
            title="English-Medium Rigour Across Every Stage"
            subtitle="Hover or select any academic stage below to explore how Gurukul builds steady scholarship, character, and competitive readiness from Nursery through Class X."
            light
          />
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button to="/academics" variant="gold">
              Explore Academics <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/academics/curriculum" variant="outline-light">
              Curriculum
            </Button>
          </div>
        </div>

        {/* DESKTOP: 3-Panel Interactive Expanding Photographic Showcase */}
        <div className="mt-9 hidden lg:flex gap-4 h-[480px]">
          {INTERACTIVE_STAGES.map((stage, idx) => {
            const isActive = idx === selectedIdx;
            const asset = SCHOOL_ASSETS[stage.assetKey];

            return (
              <motion.div
                key={stage.id}
                layout
                onClick={() => setSelectedIdx(idx)}
                onMouseEnter={() => setSelectedIdx(idx)}
                transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                style={{ flex: isActive ? 3.35 : 1 }}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedIdx(idx);
                  }
                }}
                className={`group relative overflow-hidden cursor-pointer border transition-colors duration-300 ${
                  isActive
                    ? 'border-[#B89A60] shadow-[0_28px_60px_-24px_rgba(0,0,0,0.75)]'
                    : 'border-[#F7F5EF]/15 hover:border-[#B89A60]/60'
                }`}
              >
                {/* Full-Bleed Authentic Photograph */}
                <motion.img
                  src={asset.sourceUrl}
                  alt={asset.altText}
                  loading="lazy"
                  animate={{
                    scale: isActive ? 1.02 : 1.1,
                    filter: isActive ? 'grayscale(0%) brightness(0.95)' : 'grayscale(45%) brightness(0.55)',
                  }}
                  transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
                  className="absolute inset-0 h-full w-full object-cover object-top will-change-transform"
                />

                {/* Editorial Gradient Veils */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-[#08121E] via-[#0B192B]/65 to-[#08121E]/25'
                      : 'bg-gradient-to-t from-[#08121E]/95 via-[#0E1C2F]/65 to-[#08121E]/55'
                  }`}
                />

                {/* Top Corner Numeral & Grade Pill */}
                <div className="relative z-10 flex items-center justify-between p-6">
                  <span
                    className={`font-editorial text-4xl font-semibold leading-none transition-colors duration-300 ${
                      isActive ? 'text-[#E5BD67]' : 'text-[#F7F5EF]/50 group-hover:text-[#D9C69F]'
                    }`}
                  >
                    {stage.numeral}
                  </span>

                  {isActive && (
                    <motion.span
                      initial={prefersReduced ? false : { opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                      className="border border-[#B89A60]/60 bg-[#08121E]/80 px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#E5BD67] backdrop-blur-sm"
                    >
                      {stage.grades}
                    </motion.span>
                  )}
                </div>

                {/* Collapsed Vertical Spine View */}
                {!isActive && (
                  <div className="absolute inset-x-0 bottom-0 z-10 p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9C69F]/85">
                      {stage.grades}
                    </p>
                    <h3 className="mt-2 font-editorial text-2xl font-medium text-[#F7F5EF] leading-tight">
                      {stage.title}
                    </h3>
                    <div className="mt-4 h-[1.5px] w-8 bg-[#B89A60]/60 transition-all duration-300 group-hover:w-14 group-hover:bg-[#E5BD67]" />
                  </div>
                )}

                {/* Expanded Editorial Detail Overlay */}
                <AnimatePresence mode="wait">
                  {isActive && (
                    <motion.div
                      key={`content-${stage.id}`}
                      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.45, delay: 0.1, ease: EDITORIAL_EASE }}
                      className="absolute inset-x-0 bottom-0 z-10 p-8"
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D9C69F]">
                        {stage.tagline}
                      </p>
                      <h3 className="mt-2 font-editorial text-4xl font-medium text-[#F7F5EF] leading-tight">
                        {stage.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#F7F5EF]/88">
                        {stage.summary}
                      </p>

                      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#F7F5EF]/18 pt-5">
                        {stage.highlights.map((h) => (
                          <div
                            key={h}
                            className="flex items-start gap-2 bg-[#08121E]/65 border border-[#F7F5EF]/12 p-3 text-xs leading-snug text-[#F7F5EF]/88 backdrop-blur-sm"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D9A74A]" />
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 flex items-center justify-between">
                        <Link
                          to="/academics/curriculum"
                          onClick={(e) => e.stopPropagation()}
                          className="group/link inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5BD67] hover:text-white transition-colors"
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>Explore Stage Curriculum</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Animated Auto-Advance Gold Hairline on Active Panel */}
                {isActive && (
                  <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-[#F7F5EF]/15">
                    <motion.div
                      key={`stage-progress-${selectedIdx}-${isPaused}`}
                      initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                      animate={{ scaleX: isPaused ? 1 : 1 }}
                      transition={{
                        duration: prefersReduced || isPaused ? 0 : STAGE_AUTO_MS / 1000,
                        ease: 'linear',
                      }}
                      className="h-full w-full origin-left bg-gradient-to-r from-[#B89A60] via-[#E5BD67] to-[#B89A60]"
                    />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* TABLET & MOBILE: Clean Tab Selector + Full-Bleed Editorial Card */}
        <div className="mt-10 lg:hidden space-y-5">
          <div className="grid grid-cols-3 gap-2">
            {INTERACTIVE_STAGES.map((stage, idx) => {
              const isActive = idx === selectedIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`border px-3 py-3 text-left transition-colors ${
                    isActive
                      ? 'border-[#B89A60] bg-[#14243A] text-[#F7F5EF]'
                      : 'border-[#F7F5EF]/15 bg-[#09121E]/60 text-[#F7F5EF]/65'
                  }`}
                >
                  <span className="block font-mono text-[10px] text-[#D9C69F]">{stage.numeral}</span>
                  <span className="mt-0.5 block font-editorial text-base font-medium leading-tight">
                    {stage.title.replace(' Section', '').replace(' School', '')}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={activeStage.id}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="border border-[#B89A60]/45 bg-[#09121E] overflow-hidden"
            >
              <div className="relative aspect-[16/10] bg-[#08121E]">
                <img
                  src={activeAsset.sourceUrl}
                  alt={activeAsset.altText}
                  className="h-full w-full object-cover object-top"
                />
                <span className="absolute left-3.5 top-3.5 border border-[#B89A60]/60 bg-[#08121E]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E5BD67]">
                  {activeStage.grades}
                </span>
              </div>
              <div className="p-6">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#D9C69F]">
                  {activeStage.tagline}
                </p>
                <h3 className="mt-1.5 font-editorial text-3xl font-medium text-[#F7F5EF]">
                  {activeStage.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F5EF]/82">
                  {activeStage.summary}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-[#F7F5EF]/12 pt-4">
                  {activeStage.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-[#F7F5EF]/85">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D9A74A]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-start gap-3 border border-[#F7F5EF]/12 bg-[#09121E]/60 px-5 py-4 text-xs text-[#F7F5EF]/75">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B89A60]" aria-hidden="true" />
          <p>{SCHOOL_IDENTITY.recordedLevels.affiliationDisclaimer}</p>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   4. CURATED CAMPUS MOMENTS HORIZONTAL EDITORIAL REEL (Interactive + Lightbox)
   ============================================================================ */
const REEL_KEYS: SchoolAssetKey[] = [
  'femaleFacultyStudentsTrophy',
  'nationalDayPoliceDignitaries',
  'olympiadSpFelicitation',
  'olympiadGirlAward',
  'seniorBoysClassroom',
  'communityWelcomeStage',
  'culturalEveningTrophy',
  'annualFunctionFelicitation',
];

export function CampusMomentsReel({
  onInspectPhoto,
}: {
  onInspectPhoto: (url: string, title: string, caption: string) => void;
}) {
  const prefersReduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);

  const isHoveredRef = useRef(false);
  const currentSpeedRef = useRef(54); // px per second
  const halfWidthRef = useRef(0);

  // Measure single-set width for seamless infinite wrap
  useEffect(() => {
    const measure = () => {
      if (trackRef.current) {
        halfWidthRef.current = trackRef.current.scrollWidth / 2;
      }
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useAnimationFrame((_time, delta) => {
    if (prefersReduced) return;
    const halfWidth = halfWidthRef.current;
    if (halfWidth <= 0) return;

    const dt = Math.min(delta, 40) / 1000;
    const targetSpeed = isHoveredRef.current ? 0 : 54;

    // Smooth deceleration / acceleration on hover
    currentSpeedRef.current += (targetSpeed - currentSpeedRef.current) * Math.min(1, dt * 6);

    let nextX = x.get() - currentSpeedRef.current * dt;

    // Seamless infinite modulo wrap
    if (nextX <= -halfWidth) {
      nextX += halfWidth;
    } else if (nextX > 0) {
      nextX -= halfWidth;
    }
    x.set(nextX);
  });

  const doubledItems = [...REEL_KEYS, ...REEL_KEYS];

  return (
    <section className="section-spacing bg-[#F7F5EF] border-y border-[#E5E1D8] overflow-hidden">
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Life at Gurukul · Authentic Archive"
          title="Moments That Define Our School Community"
          subtitle="Explore authentic photographs from National Day parades, morning yoga, trophy celebrations, and cultural evenings—hover any frame to pause or click to view full-screen."
        />
      </div>

      {/* Seamless Auto-Rotating Editorial Marquee with Edge Fade Vignettes */}
      <div
        className="relative mt-8"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
        onTouchStart={() => {
          isHoveredRef.current = true;
        }}
        onTouchEnd={() => {
          isHoveredRef.current = false;
        }}
      >
        {/* Soft Left & Right Cinema Edge Vignettes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-24 bg-gradient-to-r from-[#F7F5EF] via-[#F7F5EF]/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-24 bg-gradient-to-l from-[#F7F5EF] via-[#F7F5EF]/70 to-transparent"
        />

        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex w-max gap-6 py-4 will-change-transform"
        >
          {doubledItems.map((key, idx) => {
            const item = SCHOOL_ASSETS[key];
            const displayIndex = (idx % REEL_KEYS.length) + 1;
            const isElevatedAlternate = displayIndex % 2 === 0;

            return (
              <motion.button
                key={`${item.id}-${idx}`}
                type="button"
                onClick={() => onInspectPhoto(item.sourceUrl, item.title, item.caption)}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                className={`group relative shrink-0 w-[268px] sm:w-[375px] border border-[#DCD5C5] bg-white text-left overflow-hidden shadow-[0_14px_34px_-18px_rgba(20,36,58,0.2)] transition-colors duration-300 hover:border-[#B89A60] hover:shadow-[0_24px_48px_-18px_rgba(13,24,39,0.28)] ${
                  isElevatedAlternate ? 'sm:mt-4' : 'sm:mb-4'
                }`}
              >
                {/* Animated Gold Top Hairline on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2.5px] origin-left scale-x-0 bg-[#B89A60] transition-transform duration-500 group-hover:scale-x-100"
                />

                <div className="relative aspect-[4/3] overflow-hidden bg-[#14243A]">
                  <img
                    src={item.sourceUrl}
                    alt={item.altText}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                  />
                  {/* Subtle Dark Bottom Vignette on Image */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#09121E]/50 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-20"
                  />
                  <span className="absolute left-3 top-3 border border-[#B89A60]/50 bg-[#09121E]/80 px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-[#D9C69F] backdrop-blur-sm">
                    0{displayIndex}
                  </span>
                  <span className="absolute right-3 top-3 bg-[#09121E]/80 p-2 text-[#D9C69F] opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F733D]">
                    {item.galleryCategorySlug.replace(/-/g, ' ')}
                  </p>
                  <h3 className="mt-1 font-editorial text-xl font-medium text-[#14243A] leading-snug line-clamp-1 transition-colors group-hover:text-[#0D1827]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C646E] line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================================
   5. VERIFIED DISTINCTIONS & CERTIFICATES SHOWCASE (Click-to-Inspect Lightbox)
   ============================================================================ */
export function VerifiedDistinctionsSection({
  onInspectPhoto,
}: {
  onInspectPhoto: (url: string, title: string, caption: string) => void;
}) {
  return (
    <section className="section-spacing bg-white border-b border-[#E5E1D8]">
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Documented Distinctions"
          title="Verified Honours & District Recognition"
          subtitle="Every accolade displayed here is substantiated by official government and district certificates. Click either certificate to inspect it in full detail."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <article className="border border-[#E5E1D8] bg-[#FAF9F5] overflow-hidden h-full flex flex-col transition-colors hover:border-[#B89A60]">
              <EditorialCurtainImage
                src={SCHOOL_ASSETS.swachhVidyalayaCert1.sourceUrl}
                alt={SCHOOL_ASSETS.swachhVidyalayaCert1.altText}
                aspect="16/10"
                curtainTone="ivory"
                onClick={() =>
                  onInspectPhoto(
                    SCHOOL_ASSETS.swachhVidyalayaCert1.sourceUrl,
                    SCHOOL_ASSETS.swachhVidyalayaCert1.title,
                    SCHOOL_ASSETS.swachhVidyalayaCert1.caption
                  )
                }
              />
              <div className="p-7 flex-1 flex flex-col">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F733D]">
                  <Star className="h-3.5 w-3.5 fill-[#B89A60] text-[#B89A60]" />
                  Ministry of Education, Government of India
                </div>
                <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-medium text-[#14243A]">
                  Swachh Vidyalaya Puraskar 2021–22 (5-Star · 92%)
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C646E]">
                  District Level Award in Operation &amp; Maintenance (UDISE+ 10330202010),
                  achieving 100% in Safe Water &amp; COVID-19 Preparedness, 95% in Operation &amp;
                  Maintenance, and 92% in Handwashing with Soap.
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1}>
            <article className="border border-[#E5E1D8] bg-[#FAF9F5] overflow-hidden h-full flex flex-col transition-colors hover:border-[#B89A60]">
              <EditorialCurtainImage
                src={SCHOOL_ASSETS.hindustanOlympiadTopperCert.sourceUrl}
                alt={SCHOOL_ASSETS.hindustanOlympiadTopperCert.altText}
                aspect="16/10"
                curtainTone="ivory"
                onClick={() =>
                  onInspectPhoto(
                    SCHOOL_ASSETS.hindustanOlympiadTopperCert.sourceUrl,
                    SCHOOL_ASSETS.hindustanOlympiadTopperCert.title,
                    SCHOOL_ASSETS.hindustanOlympiadTopperCert.caption
                  )
                }
              />
              <div className="p-7 flex-1 flex flex-col">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F733D]">
                  <Award className="h-3.5 w-3.5 text-[#8F733D]" />
                  Hindustan Times · Felicitation by SP Jehanabad
                </div>
                <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-medium text-[#14243A]">
                  Hindustan Olympiad — Jehanabad District Topper (1st Position)
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C646E]">
                  Amresh Kumar (Standard 10, Gurukul Central School) secured 1st Position across
                  Jehanabad District, accompanied by student felicitations and the Hindustan
                  Gurukul Award shield presented by SP Meenu Kumari, IPS.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   6. CONTINUOUS BOTTOM-TO-TOP VERTICAL NOTICE BOARD REEL
   ============================================================================ */
export function VerticalNoticeBoard({ notices }: { notices: NoticeItem[] }) {
  const prefersReduced = useReducedMotion();
  const trackRef = useRef<HTMLUListElement | null>(null);
  const y = useMotionValue(0);

  const hoveredRef = useRef(false);
  const speedRef = useRef(26);
  const halfHeightRef = useRef(0);

  const items = notices.length > 0 ? notices : [];

  useEffect(() => {
    const measure = () => {
      if (trackRef.current) {
        halfHeightRef.current = trackRef.current.scrollHeight / 2;
      }
    };
    measure();
    const raf = requestAnimationFrame(measure);
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', measure);
    };
  }, [items]);

  useAnimationFrame((_time, delta) => {
    if (prefersReduced || items.length < 2) return;
    const halfHeight = halfHeightRef.current;
    if (halfHeight <= 0) return;

    const dt = Math.min(delta, 40) / 1000;
    const targetSpeed = hoveredRef.current ? 0 : 26;

    speedRef.current += (targetSpeed - speedRef.current) * Math.min(1, dt * 6);

    let nextY = y.get() - speedRef.current * dt;
    if (nextY <= -halfHeight) {
      nextY += halfHeight;
    }
    y.set(nextY);
  });

  const doubled = items.length >= 2 && !prefersReduced ? [...items, ...items] : items;

  return (
    <div className="border border-[#E5E1D8] border-t-2 border-t-[#B89A60] bg-[#F7F5EF] p-7 sm:p-8 shadow-[0_14px_34px_-18px_rgba(20,36,58,0.12)]">
      <div className="flex items-end justify-between gap-4 border-b border-[#DCD5C5] pb-4">
        <div>
          <p className="eyebrow">Official Circulars</p>
          <h2 className="mt-1.5 font-editorial text-3xl font-medium text-[#14243A]">
            Notice Board
          </h2>
        </div>
        <Link
          to="/notices"
          className="text-xs font-semibold uppercase tracking-[0.14em] text-[#14243A] hover:text-[#8F733D]"
        >
          View All
        </Link>
      </div>

      {/* Smooth Bottom-to-Top Auto-Rotating Viewport */}
      <div
        className="relative mt-4 h-[355px] overflow-hidden"
        onMouseEnter={() => {
          hoveredRef.current = true;
        }}
        onMouseLeave={() => {
          hoveredRef.current = false;
        }}
        onTouchStart={() => {
          hoveredRef.current = true;
        }}
        onTouchEnd={() => {
          hoveredRef.current = false;
        }}
      >
        {/* Top & Bottom Warm Ivory Fade Masks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-8 bg-gradient-to-b from-[#F7F5EF] to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-gradient-to-t from-[#F7F5EF] to-transparent"
        />

        {items.length === 0 ? (
          <p className="py-12 text-center text-sm text-[#5C646E]">
            Official school circulars will appear here as published.
          </p>
        ) : (
          <motion.ul
            ref={trackRef}
            style={{ y }}
            className="divide-y divide-[#DCD5C5] will-change-transform"
          >
            {doubled.map((notice, idx) => (
              <li key={`${notice.id}-${idx}`} className="py-4">
                <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em]">
                  <span className="font-semibold text-[#8F733D]">{notice.category}</span>
                  <time className="text-[#737B84]">
                    {new Date(notice.publishAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </time>
                </div>
                <h3 className="mt-1.5 font-editorial text-lg font-semibold leading-snug text-[#14243A]">
                  <Link to="/notices" className="hover:text-[#8F733D] transition-colors">
                    {notice.title}
                  </Link>
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5C646E] line-clamp-2">
                  {notice.summary}
                </p>
              </li>
            ))}
          </motion.ul>
        )}
      </div>

      <div className="mt-5 pt-5 border-t border-[#DCD5C5]">
        <Button to="/notices" variant="primary" size="sm" className="w-full">
          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
          Open Complete Notice Board
        </Button>
      </div>
    </div>
  );
}
