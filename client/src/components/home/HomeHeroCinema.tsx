import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { SCHOOL_ASSETS } from '../../data/schoolAssets';
import { EDITORIAL_EASE, MaskedLine } from './HomeMotionPrimitives';

interface HeroScene {
  id: string;
  code: string;
  label: string;
  locationNote: string;
  imageUrl: string;
  alt: string;
  objectPosition: 'center' | 'top';
}

const HERO_SCENES: HeroScene[] = [
  {
    id: 'campus',
    code: '01',
    label: 'The Campus',
    locationNote: 'Students & faculty before the Gurukul academic block, SH71 Ghosi',
    imageUrl: SCHOOL_ASSETS.heroCampusMain.sourceUrl,
    alt: SCHOOL_ASSETS.heroCampusMain.altText,
    objectPosition: 'center',
  },
  {
    id: 'sports',
    code: '02',
    label: 'Sports & Pride',
    locationNote: 'Inter-school sports parade & tricolor presentation on the playing field',
    imageUrl: SCHOOL_ASSETS.playgroundSportsParade.sourceUrl,
    alt: SCHOOL_ASSETS.playgroundSportsParade.altText,
    objectPosition: 'center',
  },
  {
    id: 'national-day',
    code: '03',
    label: 'National Pride',
    locationNote: 'Uniformed scholars carrying the Indian tricolor in ceremonial sashes',
    imageUrl: SCHOOL_ASSETS.nationalDayTricolor.sourceUrl,
    alt: SCHOOL_ASSETS.nationalDayTricolor.altText,
    objectPosition: 'top',
  },
];

const SLIDE_DURATION_MS = 6500;

export function HomeHeroCinema() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.35]);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const activeScene = HERO_SCENES[activeIndex];

  return (
    <section
      ref={heroRef}
      className="relative min-h-[68vh] lg:min-h-[75vh] flex flex-col justify-center overflow-hidden bg-[#09121E] text-[#F7F5EF]"
    >
      {/* Parallax + Crossfade Real Photography Backdrop */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={activeScene.id}
            src={activeScene.imageUrl}
            alt={activeScene.alt}
            loading="eager"
            initial={prefersReduced ? false : { opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1.01 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.15, ease: 'easeInOut' },
              scale: { duration: 7.2, ease: 'linear' },
            }}
            className={`absolute inset-0 h-full w-full object-cover ${
              activeScene.objectPosition === 'top' ? 'object-top' : 'object-center'
            }`}
          />
        </AnimatePresence>

        {/* Rich Editorial Architectural Scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#09121E]/94 via-[#14243A]/74 to-[#14243A]/28" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09121E] via-[#09121E]/25 to-[#09121E]/45" />
      </motion.div>

      {/* Main Editorial Headline */}
      <motion.div
        style={prefersReduced ? undefined : { opacity: contentOpacity }}
        className="container-editorial relative z-10 py-12 sm:py-16 lg:py-20"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            className="mb-6 inline-flex items-center gap-2.5 border border-[#B89A60]/55 bg-[#09121E]/65 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D9C69F] backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#B89A60]" />
            <span>Est. 4 September 2009 · Ghosi, Jehanabad</span>
          </motion.div>

          <h1 className="font-editorial text-[2.45rem] sm:text-6xl lg:text-[4.85rem] font-medium leading-[1.04] sm:leading-[1.02] text-[#F7F5EF] tracking-[-0.015em]">
            <MaskedLine delay={0.08}>A New Star of</MaskedLine>
            <MaskedLine delay={0.2}>
              <span className="italic text-[#D9C69F]">Milestone</span> Education
            </MaskedLine>
            <MaskedLine delay={0.32}>Horizon.</MaskedLine>
          </h1>

          <motion.div
            initial={prefersReduced ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.42, ease: EDITORIAL_EASE }}
            className="mt-6 h-[2px] w-28 origin-left bg-gradient-to-r from-[#B89A60] to-[#D9C69F]/20"
            aria-hidden="true"
          />

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.48, ease: EDITORIAL_EASE }}
            className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#F7F5EF]/88"
          >
            Co-educational English-medium schooling along SH71, Ghosi Dhampur Road—shaping young
            minds of Jehanabad through{' '}
            <strong className="font-semibold text-[#F7F5EF]">
              Excellence, Discipline, and Skill Development
            </strong>
            .
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.58, ease: EDITORIAL_EASE }}
            className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <Button to="/about" variant="gold" size="lg" className="w-full sm:w-auto">
              Explore Gurukul
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button to="/admissions/enquiry" variant="outline-light" size="lg" className="w-full sm:w-auto">
              Admission Enquiry
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
