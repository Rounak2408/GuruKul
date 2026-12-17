import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Award, BookOpen, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { SEOHead } from '../components/ui/SEOHead';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { SCHOOL_IDENTITY } from '../data/schoolIdentity';
import { SCHOOL_ASSETS, type SchoolAssetKey } from '../data/schoolAssets';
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

interface StageDossier {
  id: string;
  numeral: string;
  shortLabel: string;
  title: string;
  grades: string;
  motto: string;
  overview: string;
  focusAreas: string[];
  assessmentNote: string;
  coAcademicHabit: string;
  assetKey: SchoolAssetKey;
}

const STAGE_DOSSIERS: StageDossier[] = [
  {
    id: 'pre-primary',
    numeral: '01',
    shortLabel: 'Pre-Primary',
    title: 'Pre-Primary Foundation',
    grades: 'Nursery · LKG · UKG',
    motto: 'Warmth, Spoken English & Joyful Discovery',
    overview:
      'The earliest years at Gurukul introduce young children to school life without pressure—nurturing spoken English confidence, phonics, early number sense, storytelling, rhythm, and polite everyday routines.',
    focusAreas: [
      'Phonics, picture-book storytelling & spoken English immersion',
      'Early numeracy, shapes, colour recognition & observation',
      'Fine-motor writing readiness, art & cultural stage participation',
    ],
    assessmentNote: 'Continuous gentle teacher observation & parent interaction—no stressful exams.',
    coAcademicHabit: 'Morning prayer habits, polite greetings & joyful cultural dress-up days.',
    assetKey: 'culturalKrishnaPerformance',
  },
  {
    id: 'primary',
    numeral: '02',
    shortLabel: 'Primary (I–V)',
    title: 'Primary School',
    grades: 'Classes I – V',
    motto: 'Reading Fluency, Handwriting & Mathematical Clarity',
    overview:
      'Classes I through V build the academic bedrock: fluent English and Hindi reading aloud, neat structured notebooks, rock-solid mental and written arithmetic, environmental studies, and self-discipline.',
    focusAreas: [
      'English & Hindi reading comprehension, grammar & structured writing',
      'Core arithmetic, fractions, geometry & daily problem-solving drills',
      'Environmental Studies, general knowledge & early Olympiad curiosity',
    ],
    assessmentNote: 'Regular unit evaluations, classwork notebook reviews & constructive parent feedback.',
    coAcademicHabit: 'Weekly library reading sessions from our 3,900+ book collection & morning yoga.',
    assetKey: 'olympiadJuniorAward',
  },
  {
    id: 'upper-primary',
    numeral: '03',
    shortLabel: 'Upper Primary & Senior (VI–X)',
    title: 'Upper Primary & Senior Scholars',
    grades: 'Classes VI – X',
    motto: 'Analytical Depth & District-Topping Excellence',
    overview:
      'Senior classes sharpen independent thinking across English, Hindi, Mathematics, Science, and Social Studies—mentoring scholars to excel in school assessments and district-level competitions such as the Hindustan Olympiad.',
    focusAreas: [
      'Conceptual mastery in Mathematics, General Science & Social Studies',
      'Articulate written composition, debate & structured exam presentation',
      'Competitive reasoning & Olympiad mentorship across Jehanabad district',
    ],
    assessmentNote: 'Structured periodic tests, term examinations & individual teacher mentoring.',
    coAcademicHabit: 'Assembly leadership, ceremonial school stewardship & competitive sports.',
    assetKey: 'classroomSeniorDesks',
  },
];

const SCHOOL_DAY_RHYTHM: Array<{
  time: string;
  phase: string;
  detail: string;
  assetKey: SchoolAssetKey;
  pos: 'top' | 'center';
}> = [
  {
    time: '07:30 AM',
    phase: 'Morning Assembly & Ground Yoga',
    detail:
      'The school day begins in open air with morning prayer, guided yoga, pranayama, and punctuality across the campus ground.',
    assetKey: 'morningAssemblyPodium',
    pos: 'center',
  },
  {
    time: '08:30 AM',
    phase: 'Focused English-Medium Instruction',
    detail:
      'Structured classroom lessons in Languages, Mathematics, Science, and Social Studies led by attentive subject teachers.',
    assetKey: 'officeSeniorMentorship',
    pos: 'top',
  },
  {
    time: '11:30 AM',
    phase: 'Mentoring, Library & Safe Campus Care',
    detail:
      'Guided reading from our 3,900+ book library, personal doubt clearing, and CCTV-supervised campus stewardship.',
    assetKey: 'principalOfficeCctvStudents',
    pos: 'top',
  },
  {
    time: '01:30 PM',
    phase: 'Co-Curricular Spirit & Campus Games',
    detail:
      'Cultural rehearsals, civic celebrations, and outdoor sports before orderly dismissal at 2:30 PM.',
    assetKey: 'playgroundSportsParade',
    pos: 'center',
  },
];

const OLYMPIAD_HONOURS: Array<LightboxItem & { badge: string; pos: 'top' | 'center' }> = [
  {
    url: SCHOOL_ASSETS.hindustanOlympiadTopperCert.sourceUrl,
    title: 'Amresh Kumar (Class 10) — 1st Position in Jehanabad District',
    caption: SCHOOL_ASSETS.hindustanOlympiadTopperCert.caption,
    category: 'Hindustan Olympiad 2021',
    badge: 'District Topper · #1',
    pos: 'center',
  },
  {
    url: SCHOOL_ASSETS.principalOlympiadShield.sourceUrl,
    title: 'Hindustan Gurukul Award Shield — SP Office, Jehanabad',
    caption: SCHOOL_ASSETS.principalOlympiadShield.caption,
    category: 'Institutional Honour',
    badge: 'SP Felicitation',
    pos: 'top',
  },
  {
    url: SCHOOL_ASSETS.olympiadSpFelicitation.sourceUrl,
    title: 'Gurukul Olympiad Scholars at SP Office, Jehanabad',
    caption: SCHOOL_ASSETS.olympiadSpFelicitation.caption,
    category: 'District Felicitation',
    badge: 'SP Office Honour',
    pos: 'top',
  },
  {
    url: SCHOOL_ASSETS.femaleFacultyStudentsTrophy.sourceUrl,
    title: 'Faculty & Girl Scholars Celebrating Trophy Honours',
    caption: SCHOOL_ASSETS.femaleFacultyStudentsTrophy.caption,
    category: 'Academic & Co-Curricular Pride',
    badge: 'Trophy Winners',
    pos: 'top',
  },
];

export default function AcademicsPage() {
  const [activeStageIdx, setActiveStageIdx] = useState(2);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const stage = STAGE_DOSSIERS[activeStageIdx];
  const stageAsset = SCHOOL_ASSETS[stage.assetKey];

  return (
    <PageLayout>
      <SEOHead
        title="Academics"
        description="Explore English-medium academic stages, daily school rhythm (7:30 AM – 2:30 PM), curriculum philosophy, and Hindustan Olympiad achievements at Gurukul Central School, Ghosi, Jehanabad."
        path="/academics"
      />

      {/* =====================================================================
          1. CINEMATIC PHOTOGRAPHY HERO
         ===================================================================== */}
      <CinematicPageHero
        eyebrow="Scholarship & Pedagogy · English Medium"
        title="Academics at Gurukul"
        description="Unrushed mastery of fundamentals, attentive classroom mentorship, and a proven tradition of district academic excellence in Ghosi, Jehanabad."
        breadcrumbs={[{ label: 'Academics' }]}
        imageUrl={SCHOOL_ASSETS.seniorBoysClassroom.sourceUrl}
        imageAlt={SCHOOL_ASSETS.seniorBoysClassroom.altText}
        imagePosition="top"
        ctas={[
          { label: 'Curriculum Framework', to: '/academics/curriculum', variant: 'gold' },
          { label: 'Admission Enquiry', to: '/admissions/enquiry', variant: 'outline' },
        ]}
      />

      {/* =====================================================================
          2. EDITORIAL ACADEMIC MANIFESTO & LAYERED PHOTOGRAPHY
         ===================================================================== */}
      <section className="section-spacing bg-white">
        <div className="container-editorial">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <Reveal>
                <p className="eyebrow">Our Pedagogical Conviction</p>
                <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-[3rem] font-medium leading-[1.08] text-[#14243A]">
                  Clarity Before Speed. Understanding Before Memorization.
                </h2>
                <AnimatedGoldRule widthClass="w-20" className="mt-5" />
              </Reveal>

              <StaggerGroup className="space-y-4">
                <StaggerItem>
                  <blockquote className="border-l-2 border-[#B89A60] pl-5 font-editorial text-xl sm:text-2xl italic leading-snug text-[#14243A]">
                    &ldquo;We teach children how to read deeply, reason patiently, and express
                    themselves clearly in English—long before any examination asks them to
                    perform.&rdquo;
                  </blockquote>
                </StaggerItem>
                <StaggerItem>
                  <p className="text-[0.98rem] leading-relaxed text-[#5C646E]">
                    At Gurukul Central School, learning grows from steady daily rhythm: neat written
                    classwork, active teacher-student dialogue, library reading habits, and personal
                    follow-through with parents across Ghosi and Jehanabad.
                  </p>
                </StaggerItem>
                <StaggerItem>
                  <div className="flex items-start gap-3 border border-[#E5E1D8] bg-[#F7F5EF] p-4 text-xs leading-relaxed text-[#5C646E]">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#8F733D]" />
                    <span>{SCHOOL_IDENTITY.recordedLevels.affiliationDisclaimer}</span>
                  </div>
                </StaggerItem>
              </StaggerGroup>
            </div>

            {/* Layered Photography & Editorial Fact Plaque */}
            <div className="lg:col-span-6">
              <div className="relative pb-10 sm:pb-12">
                <ClipRevealImage
                  src={SCHOOL_ASSETS.olympiadGirlAward.sourceUrl}
                  alt={SCHOOL_ASSETS.olympiadGirlAward.altText}
                  caption="Senior Gurukul scholar honoured with her Hindustan Olympiad certificate by SP Meenu Kumari, IPS."
                  aspect="4/3"
                  direction="right"
                  objectPosition="top"
                />

                {/* Overlapping Editorial Credentials Plaque */}
                <Reveal
                  delay={0.18}
                  y={16}
                  className="mt-4 sm:mt-0 sm:absolute sm:bottom-0 sm:left-6 sm:right-6 z-10 grid grid-cols-3 divide-x divide-[#B89A60]/30 border border-[#B89A60]/50 bg-[#0D1827] text-[#F7F5EF] shadow-[0_20px_40px_-18px_rgba(9,18,30,0.65)]"
                >
                  <div className="px-4 py-3.5 text-center">
                    <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#E5BD67] leading-none">
                      #1
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#F7F5EF]/75">
                      District Olympiad
                    </p>
                  </div>
                  <div className="px-4 py-3.5 text-center">
                    <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F7F5EF] leading-none">
                      3,900+
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#F7F5EF]/75">
                      Library Books
                    </p>
                  </div>
                  <div className="px-4 py-3.5 text-center">
                    <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F7F5EF] leading-none">
                      N–X
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#F7F5EF]/75">
                      Academic Span
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. INTERACTIVE ACADEMIC STAGE DOSSIER (Bespoke Prospectus Layout)
         ===================================================================== */}
      <section className="section-spacing bg-[#0E1C2F] text-[#F7F5EF] border-y border-[#B89A60]/30">
        <div className="container-editorial">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Progression Pathway"
              title="Three Distinct Stages of Formation"
              subtitle="Select any stage to review its teaching methodology, assessment rhythm, and student habits."
              light
            />
            <Link
              to="/academics/curriculum"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5BD67] hover:text-white transition-colors"
            >
              <BookOpen className="h-4 w-4" />
              <span>Detailed Curriculum Domains</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Horizontal Architectural Stage Index Bar */}
          <div
            role="tablist"
            aria-label="Academic Stages"
            className="mt-10 grid grid-cols-1 sm:grid-cols-3 border border-[#F7F5EF]/15 bg-[#09121E]/75"
          >
            {STAGE_DOSSIERS.map((item, idx) => {
              const isSelected = idx === activeStageIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveStageIdx(idx)}
                  className={`relative px-6 py-5 text-left transition-colors border-b sm:border-b-0 sm:border-r border-[#F7F5EF]/12 last:border-0 ${
                    isSelected ? 'bg-[#14243A] text-[#F7F5EF]' : 'text-[#F7F5EF]/60 hover:text-[#F7F5EF]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#E5BD67]">{item.numeral}</span>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#F7F5EF]/55">
                      {item.grades}
                    </span>
                  </div>
                  <p className="mt-1.5 font-editorial text-2xl font-medium">{item.shortLabel}</p>
                  {isSelected && (
                    <motion.span
                      layoutId="academics-page-stage-bar"
                      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-[#C59B38]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Crossfading Editorial Dossier Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={stage.id}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
              className="mt-8 grid gap-8 lg:grid-cols-12 items-stretch border border-[#B89A60]/30 bg-[#09121E]/85 p-6 sm:p-9"
            >
              {/* Left Stage Photograph */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#14243A] border border-[#B89A60]/30">
                  <img
                    src={stageAsset.sourceUrl}
                    alt={stageAsset.altText}
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute left-3.5 top-3.5 border border-[#B89A60]/60 bg-[#08121E]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E5BD67]">
                    Stage {stage.numeral} · {stage.grades}
                  </span>
                </div>
                <div className="mt-4 border-l-2 border-[#B89A60] pl-4 py-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D9C69F]">
                    Co-Academic Habit
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#F7F5EF]/80">
                    {stage.coAcademicHabit}
                  </p>
                </div>
              </div>

              {/* Right Narrative, Pillars & Assessment */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E5BD67]">
                    {stage.motto}
                  </p>
                  <h3 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#F7F5EF]">
                    {stage.title}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F7F5EF]/84">
                    {stage.overview}
                  </p>

                  <div className="mt-6 space-y-3 border-t border-[#F7F5EF]/12 pt-5">
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#D9C69F]">
                      Key Focus Areas
                    </p>
                    {stage.focusAreas.map((area) => (
                      <div key={area} className="flex items-start gap-2.5 text-sm text-[#F7F5EF]/85">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D9A74A]" />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-[#F7F5EF]/14 bg-[#14243A]/60 p-4 text-xs text-[#F7F5EF]/80">
                  <strong className="uppercase tracking-[0.14em] text-[#E5BD67]">
                    Assessment Approach:{' '}
                  </strong>
                  {stage.assessmentNote}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* =====================================================================
          4. A DAY IN THE LIFE OF A GURUKUL SCHOLAR (7:30 AM – 2:30 PM)
         ===================================================================== */}
      <section className="section-spacing bg-[#F7F5EF] border-b border-[#E5E1D8]">
        <div className="container-editorial">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <Reveal>
              <SectionHeading
                eyebrow="Daily Academic Rhythm · Mon–Sat"
                title="Inside a School Day at Gurukul"
                subtitle="From open-air morning yoga at 7:30 AM to structured English-medium classes and afternoon games before 2:30 PM."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <span className="inline-flex items-center gap-2 border border-[#DCD5C5] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#14243A]">
                <Clock className="h-3.5 w-3.5 text-[#8F733D]" />
                7:30 AM – 2:30 PM
              </span>
            </Reveal>
          </div>

          <StaggerGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.09}>
            {SCHOOL_DAY_RHYTHM.map((slot, i) => {
              const asset = SCHOOL_ASSETS[slot.assetKey];
              return (
                <StaggerItem key={slot.time}>
                  <article className="group h-full flex flex-col border border-[#E2DCCE] bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#B89A60] hover:shadow-[0_18px_36px_-18px_rgba(20,36,58,0.2)]">
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#14243A]">
                      <img
                        src={asset.sourceUrl}
                        alt={asset.altText}
                        loading="lazy"
                        className={`h-full w-full object-cover ${
                          slot.pos === 'top' ? 'object-top' : 'object-center'
                        } transition-transform duration-500 group-hover:scale-[1.04]`}
                      />
                      <span className="absolute left-3 top-3 border border-[#B89A60]/60 bg-[#09121E]/85 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#E5BD67]">
                        {slot.time}
                      </span>
                    </div>
                    <div className="p-6 flex-1 flex flex-col">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F733D]">
                        Period 0{i + 1}
                      </span>
                      <h3 className="mt-1.5 font-editorial text-2xl font-medium text-[#14243A] leading-snug">
                        {slot.phase}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#5C646E] flex-1">
                        {slot.detail}
                      </p>
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* =====================================================================
          5. DISTRICT ACADEMIC HONOURS — INTERACTIVE OLYMPIAD GALLERY
         ===================================================================== */}
      <section className="section-spacing bg-white">
        <div className="container-editorial">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                eyebrow="Verified Academic Distinction"
                title="Hindustan Olympiad Hall of Honour"
                subtitle="Documented district-level academic achievements recognised by Hindustan Times and Superintendent of Police Meenu Kumari, IPS, Jehanabad. Click any photograph to inspect full-screen."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="inline-flex items-center gap-2 border border-[#B89A60]/50 bg-[#F7F5EF] px-4 py-2 text-xs font-semibold text-[#14243A]">
                <Award className="h-4 w-4 text-[#8F733D]" />
                <span>1st Position · Jehanabad District</span>
              </div>
            </Reveal>
          </div>

          <StaggerGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.09}>
            {OLYMPIAD_HONOURS.map((item, idx) => (
              <StaggerItem key={item.title}>
                <ClipRevealImage
                  src={item.url}
                  alt={item.title}
                  caption={item.title}
                  badge={item.badge}
                  aspect="4/3"
                  direction={idx % 2 === 0 ? 'up' : 'left'}
                  objectPosition={item.pos}
                  onClick={() => setLightboxIdx(idx)}
                />
              </StaggerItem>
            ))}
          </StaggerGroup>

          <div className="mt-14 border border-[#E5E1D8] border-l-4 border-l-[#B89A60] bg-[#F7F5EF] p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="eyebrow">Next Step for Parents</p>
              <h3 className="mt-1.5 font-editorial text-3xl font-medium text-[#14243A]">
                Explore Subject Domains or Register an Admission Enquiry
              </h3>
              <p className="mt-1.5 text-sm text-[#5C646E]">
                Review our core learning domains or visit the campus office on SH71, Ghosi Dhampur Road.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button to="/academics/curriculum" variant="primary">
                Curriculum <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/admissions/enquiry" variant="secondary">
                Admission Enquiry
              </Button>
            </div>
          </div>
        </div>
      </section>

      <AccessibleLightbox
        items={OLYMPIAD_HONOURS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(next) => setLightboxIdx(next)}
      />
    </PageLayout>
  );
}
