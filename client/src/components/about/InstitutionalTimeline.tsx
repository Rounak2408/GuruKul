import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { EASE_EDITORIAL } from '../motion/EditorialMotion';

interface Milestone {
  year: string;
  tag: string;
  title: string;
  description: string;
}

const INSTITUTIONAL_MILESTONES: Milestone[] = [
  {
    year: '2009',
    tag: '4 September · Foundation',
    title: 'Establishment of Gurukul Central School, Ghosi',
    description:
      'Founded along State Highway 71 (Ghosi Dhampur Road), Jehanabad, Bihar (UDISE+ 10330202010) with a clear purpose: bringing disciplined, attentive co-educational English-medium education to Ghosi and surrounding rural communities.',
  },
  {
    year: 'Tradition',
    tag: 'Campus Culture & Wellness',
    title: 'Annual Day, Morning Yoga & Civic Discipline',
    description:
      'Established enduring school traditions—whole-school morning yoga across the open campus ground, Annual Day celebrations under the motto "A New Star Of Milestone Education Horizon," and National Day observances with local civic leaders.',
  },
  {
    year: '2021',
    tag: 'District Academic Honour',
    title: 'Hindustan Olympiad — 1st Position in Jehanabad District',
    description:
      'Amresh Kumar (Standard 10) secured 1st Position across Jehanabad District in Hindustan Olympiad 2021. Gurukul scholars and faculty were personally felicitated with the Hindustan Gurukul Award shield by SP Meenu Kumari, IPS.',
  },
  {
    year: '2022',
    tag: 'Ministry of Education, Govt. of India',
    title: 'Swachh Vidyalaya Puraskar — 5-Star Rating (92%)',
    description:
      'Selected among Jehanabad’s top 12 schools and honoured by District Magistrate Richi Pandey with a 5-Star District Level Award in Operation & Maintenance—scoring 100% in Safe Water and COVID-19 Preparedness.',
  },
  {
    year: 'Ahead',
    tag: 'Growing Infrastructure',
    title: 'Expanding Multi-Story Campus & Digital Stewardship',
    description:
      'Continuing to serve Jehanabad with CCTV-supervised classrooms, a 3,900+ book school library, a planned multi-story academic expansion, and a transparent digital portal for parents and admissions.',
  },
];

export function InstitutionalTimeline() {
  const prefersReduced = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section className="section-spacing bg-[#F7F5EF] border-y border-[#E5E1D8]">
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Institutional Chronicle"
          title="Our Journey Since 2009"
          subtitle="Verified milestones shaping Gurukul Central School’s legacy of scholarship, discipline, and district recognition in Ghosi, Jehanabad."
          align="center"
        />

        <div ref={timelineRef} className="relative mt-14 sm:mt-16 max-w-5xl mx-auto">
          {/* Static subtle track line (left on mobile/tablet, centered on lg desktop) */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 lg:left-1/2 lg:-translate-x-1/2 w-[2px] bg-[#DCD5C5]"
          />

          {/* Progressively drawn Heritage Gold line */}
          <motion.div
            aria-hidden="true"
            style={prefersReduced ? { scaleY: 1 } : { scaleY: lineScaleY }}
            className="absolute top-2 bottom-2 left-4 lg:left-1/2 lg:-translate-x-1/2 w-[2px] origin-top bg-gradient-to-b from-[#B89A60] via-[#C9A453] to-[#14243A]"
          />

          <ol className="space-y-10 lg:space-y-12">
            {INSTITUTIONAL_MILESTONES.map((milestone, idx) => {
              const isLeft = idx % 2 === 0;

              return (
                <li
                  key={milestone.title}
                  className="relative pl-12 lg:pl-0 lg:grid lg:grid-cols-2 lg:gap-14 items-center"
                >
                  {/* Animated Milestone Marker */}
                  <motion.span
                    aria-hidden="true"
                    initial={prefersReduced ? false : { scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                    className="absolute left-[9px] top-6 lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#B89A60] bg-[#14243A] shadow-[0_0_0_5px_#F7F5EF]"
                  />

                  {/* Alternating Desktop Columns */}
                  <motion.div
                    initial={
                      prefersReduced
                        ? false
                        : { opacity: 0, y: 22, x: isLeft ? -14 : 14 }
                    }
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
                    className={`${
                      isLeft
                        ? 'lg:col-start-1 lg:text-right'
                        : 'lg:col-start-2 lg:text-left'
                    }`}
                  >
                    <article className="border border-[#E2DCCE] bg-white p-6 sm:p-7 transition-colors duration-200 hover:border-[#B89A60] shadow-[0_10px_28px_-18px_rgba(20,36,58,0.14)]">
                      <div
                        className={`flex flex-wrap items-baseline gap-x-3 gap-y-1 ${
                          isLeft ? 'lg:justify-end' : 'lg:justify-start'
                        }`}
                      >
                        <span className="font-editorial text-3xl sm:text-4xl font-semibold text-[#B89A60] leading-none">
                          {milestone.year}
                        </span>
                        <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#737B84]">
                          {milestone.tag}
                        </span>
                      </div>

                      <h3 className="mt-3 font-editorial text-2xl font-medium text-[#14243A] leading-snug">
                        {milestone.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#5C646E]">
                        {milestone.description}
                      </p>
                    </article>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
