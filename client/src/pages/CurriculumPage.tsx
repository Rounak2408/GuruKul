import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { SEOHead } from '../components/ui/SEOHead';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { SCHOOL_IDENTITY } from '../data/schoolIdentity';
import { SCHOOL_ASSETS, type SchoolAssetKey } from '../data/schoolAssets';
import {
  CinematicPageHero,
  ClipRevealImage,
  EASE_EDITORIAL,
  StaggerGroup,
  StaggerItem,
} from '../components/motion/EditorialMotion';

interface DomainGroup {
  id: string;
  label: string;
  title: string;
  summary: string;
  subjects: Array<{ name: string; detail: string }>;
  assetKey: SchoolAssetKey;
  pos: 'top' | 'center';
}

const DOMAIN_GROUPS: DomainGroup[] = [
  {
    id: 'languages',
    label: 'Languages & Literacy',
    title: 'Articulate Expression in English & Hindi',
    summary:
      'English serves as the medium of instruction, paired with strong command over Hindi—emphasizing reading aloud, grammar, vocabulary depth, and clear composition.',
    subjects: [
      {
        name: 'English Language & Literature',
        detail: 'Phonics in early years advancing to comprehension, grammar precision, essays, and stage recitation.',
      },
      {
        name: 'Hindi Sahitya & Vyakaran',
        detail: 'Cultural fluency, clear Devanagari handwriting, reading comprehension, and expressive writing.',
      },
      {
        name: 'Library Reading Habit',
        detail: 'Guided exploration of our 3,900+ book school library to cultivate curiosity beyond textbooks.',
      },
    ],
    assetKey: 'classroomSeniorDesks',
    pos: 'top',
  },
  {
    id: 'stem',
    label: 'Mathematics & Science',
    title: 'Analytical Reasoning & Scientific Curiosity',
    summary:
      'Building logical rigour step by step—from foundational arithmetic and environmental observation to competitive Olympiad mathematics and general science.',
    subjects: [
      {
        name: 'Mathematics & Reasoning',
        detail: 'Number sense, arithmetic mastery, algebra, geometry, mensuration, and Olympiad problem sets.',
      },
      {
        name: 'Environmental Studies & General Science',
        detail: 'Observation of nature, health, hygiene, physics, chemistry, and biology concepts.',
      },
      {
        name: 'Olympiad Preparation',
        detail: 'Structured mentoring for district competitions including the Hindustan Olympiad.',
      },
    ],
    assetKey: 'hindustanOlympiadTopperCert',
    pos: 'center',
  },
  {
    id: 'humanities',
    label: 'Social Studies & Values',
    title: 'Civic Groundedness & Moral Character',
    summary:
      'Connecting students to the heritage of Bihar, Indian history and geography, constitutional citizenship, and ethical conduct.',
    subjects: [
      {
        name: 'History, Geography & Civics',
        detail: 'Understanding India’s heritage, regional geography, democratic institutions, and civic duty.',
      },
      {
        name: 'Moral Science & General Knowledge',
        detail: 'Integrity, humility, respect for elders and peers, and awareness of current affairs.',
      },
      {
        name: 'National Day & Community Service',
        detail: 'Active participation in Independence Day, Republic Day, and Swachh Vidyalaya practices.',
      },
    ],
    assetKey: 'nationalDayPoliceStudentTribute',
    pos: 'top',
  },
  {
    id: 'wellness',
    label: 'Yoga, Sports & Arts',
    title: 'Mind-Body Balance & Stage Confidence',
    summary:
      'Daily physical wellness and creative expression are woven into the core curriculum rather than treated as an afterthought.',
    subjects: [
      {
        name: 'Morning Yoga & Pranayama',
        detail: 'Whole-school guided breathing and posture sessions across the sunlit campus field.',
      },
      {
        name: 'Outdoor Sports & Athletics',
        detail: 'Playground games, teamwork, stamina building, and regional sports tournament parades.',
      },
      {
        name: 'Cultural Arts & Annual Day Stage',
        detail: 'Music, recitation, drawing, and traditional performances building lifelong poise.',
      },
    ],
    assetKey: 'morningYogaField',
    pos: 'center',
  },
];

export default function CurriculumPage() {
  const [activeDomainId, setActiveDomainId] = useState(DOMAIN_GROUPS[0].id);
  const prefersReduced = useReducedMotion();
  const activeDomain = DOMAIN_GROUPS.find((d) => d.id === activeDomainId) ?? DOMAIN_GROUPS[0];
  const domainAsset = SCHOOL_ASSETS[activeDomain.assetKey];

  return (
    <PageLayout>
      <SEOHead
        title="Curriculum"
        description="Explore the English-medium CBSE-pattern curriculum domains—Languages, Mathematics & Science, Social Studies, and Yoga & Arts—at Gurukul Central School, Ghosi, Jehanabad."
        path="/academics/curriculum"
      />

      <CinematicPageHero
        eyebrow="Academics · Structured Learning Domains"
        title="Curriculum Framework"
        description="Balanced intellectual, ethical, and physical formation across Languages, STEM, Humanities, and Yoga & Arts."
        breadcrumbs={[
          { label: 'Academics', to: '/academics' },
          { label: 'Curriculum' },
        ]}
        imageUrl={SCHOOL_ASSETS.officeSeniorMentorship.sourceUrl}
        imageAlt={SCHOOL_ASSETS.officeSeniorMentorship.altText}
        imagePosition="top"
      />

      <section className="section-spacing bg-white">
        <div className="container-editorial">
          <Reveal>
            <div className="mb-12 flex items-start gap-3 border border-[#B89A60]/45 bg-[#F7F5EF] p-5 text-sm text-[#252B32]">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#8F733D]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#14243A]">
                  Curriculum &amp; Documentation Transparency
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5C646E]">
                  {SCHOOL_IDENTITY.recordedLevels.affiliationDisclaimer} Class-wise textbook lists,
                  syllabi, and examination calendars are issued directly by the campus office at the
                  start of each academic session.
                </p>
              </div>
            </div>
          </Reveal>

          <SectionHeading
            eyebrow="Interactive Domain Explorer"
            title="Four Pillars of the Gurukul Curriculum"
            subtitle="Select a discipline group below to explore how each subject area is taught across classes."
          />

          {/* Interactive Domain Tabs */}
          <div className="mt-8 flex flex-wrap gap-2 border-b border-[#E5E1D8] pb-5" role="tablist">
            {DOMAIN_GROUPS.map((group) => {
              const active = group.id === activeDomain.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveDomainId(group.id)}
                  className={`relative px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors ${
                    active
                      ? 'border-[#14243A] bg-[#14243A] text-[#F7F5EF]'
                      : 'border-[#E5E1D8] bg-[#FAF9F5] text-[#5C646E] hover:border-[#B89A60] hover:text-[#14243A]'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeDomain.id}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.36, ease: EASE_EDITORIAL }}
              className="mt-10 grid gap-10 lg:grid-cols-12 items-center"
            >
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <p className="eyebrow">{activeDomain.label}</p>
                  <h3 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#14243A]">
                    {activeDomain.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#5C646E]">
                    {activeDomain.summary}
                  </p>
                </div>

                <StaggerGroup className="space-y-4">
                  {activeDomain.subjects.map((subj) => (
                    <StaggerItem key={subj.name} y={12}>
                      <div className="border border-[#E5E1D8] border-l-2 border-l-[#B89A60] bg-[#FAF9F5] p-5">
                        <p className="flex items-center gap-2 font-editorial text-xl font-semibold text-[#14243A]">
                          <CheckCircle2 className="h-4 w-4 text-[#8F733D]" />
                          {subj.name}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#5C646E]">
                          {subj.detail}
                        </p>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>

              <div className="lg:col-span-6">
                <ClipRevealImage
                  src={domainAsset.sourceUrl}
                  alt={domainAsset.altText}
                  caption={domainAsset.caption}
                  aspect="4/3"
                  direction="right"
                  objectPosition={activeDomain.pos}
                />
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-14 border-t border-[#E5E1D8] pt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#5C646E]">
              For printed class-wise syllabi or academic calendars, visit the school office or
              register an admission enquiry.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button to="/academics" variant="secondary">
                Back to Academics
              </Button>
              <Button to="/admissions/enquiry" variant="primary">
                Enquire About Admissions <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
