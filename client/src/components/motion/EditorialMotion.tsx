import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import type { BreadcrumbItem } from '../layout/PageHero';

/** Refined ease-out curve for editorial institutional motion */
export const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MOTION_TIMING = {
  micro: 0.22,
  standard: 0.6,
  hero: 0.95,
  stagger: 0.09,
} as const;

/* ============================================================================
   1. ANIMATED GOLD DIVIDER RULE
   ============================================================================ */
export function AnimatedGoldRule({
  widthClass = 'w-16',
  delay = 0,
  className = '',
  inHero = false,
}: {
  widthClass?: string;
  delay?: number;
  className?: string;
  inHero?: boolean;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={`h-[2px] ${widthClass} bg-[#B89A60] ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      {...(inHero
        ? { animate: { scaleX: 1 } }
        : { whileInView: { scaleX: 1 }, viewport: { once: true, amount: 0.4 } })}
      transition={{ duration: 0.7, delay, ease: EASE_EDITORIAL }}
      className={`h-[2px] ${widthClass} origin-left bg-gradient-to-r from-[#B89A60] to-[#D9C69F]/40 ${className}`}
    />
  );
}

/* ============================================================================
   2. CINEMATIC HERO WITH 1.08 -> 1 SCALE, STAGGERED WORD REVEAL & CTAs
   ============================================================================ */
interface HeroCTA {
  label: string;
  to: string;
  variant: 'gold' | 'outline';
}

interface CinematicPageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  imageUrl: string;
  imageAlt: string;
  imagePosition?: 'center' | 'top';
  ctas?: HeroCTA[];
}

export function CinematicPageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  imageUrl,
  imageAlt,
  imagePosition = 'center',
  ctas = [],
}: CinematicPageHeroProps) {
  const prefersReduced = useReducedMotion();
  const words = title.split(' ');

  return (
    <section className="relative overflow-hidden bg-[#0B1726] text-[#F7F5EF] border-b-2 border-[#B89A60]">
      {/* Background image scaling smoothly 1.08 -> 1 */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <motion.img
          src={imageUrl}
          alt={imageAlt}
          loading="eager"
          initial={prefersReduced ? false : { scale: 1.08, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.05, ease: EASE_EDITORIAL }}
          className={`h-full w-full object-cover ${
            imagePosition === 'top' ? 'object-top' : 'object-center'
          } will-change-transform`}
        />
        {/* Smooth dark editorial overlay fade-in */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0.5 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
          className="absolute inset-0 bg-gradient-to-r from-[#09121E]/95 via-[#14243A]/82 to-[#14243A]/55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09121E]/90 via-transparent to-[#09121E]/45" />
      </div>

      <div className="container-editorial relative z-10 py-12 sm:py-16 lg:py-20">
        {/* Breadcrumb fade-in */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: EASE_EDITORIAL }}
          className="mb-6"
        >
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#F7F5EF]/75">
            <li>
              <Link to="/" className="hover:text-[#D9C69F] transition-colors duration-200">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3 w-3 text-[#B89A60]" aria-hidden="true" />
                {crumb.to && idx < breadcrumbs.length - 1 ? (
                  <Link to={crumb.to} className="hover:text-[#D9C69F] transition-colors duration-200">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#D9C69F] font-medium" aria-current="page">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </motion.nav>

        {/* Eyebrow */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE_EDITORIAL }}
          className="eyebrow-light"
        >
          {eyebrow}
        </motion.p>

        {/* Staggered Word Masked Clip Heading Reveal */}
        <h1 className="mt-3 max-w-4xl font-editorial text-4xl sm:text-5xl lg:text-[4.15rem] font-medium leading-[1.06] text-[#F7F5EF]">
          {words.map((word, idx) => (
            <span key={`${word}-${idx}`} className="inline-block overflow-hidden mr-[0.26em] align-bottom">
              <motion.span
                className="inline-block"
                initial={prefersReduced ? false : { y: '105%', opacity: 0.1 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.72,
                  delay: 0.18 + idx * 0.085,
                  ease: EASE_EDITORIAL,
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Elegant Gold Divider Draw */}
        <AnimatedGoldRule widthClass="w-24" delay={0.42} inHero className="mt-6" />

        {/* Description Slide Up */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.68, delay: 0.46, ease: EASE_EDITORIAL }}
          className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#F7F5EF]/88"
        >
          {description}
        </motion.p>

        {/* Staggered Hero CTAs */}
        {ctas.length > 0 && (
          <motion.div
            initial={prefersReduced ? false : 'hidden'}
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  delayChildren: 0.58,
                  staggerChildren: 0.1,
                },
              },
            }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            {ctas.map((cta) => (
              <motion.div
                key={cta.to}
                variants={{
                  hidden: { opacity: 0, y: 14 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.55, ease: EASE_EDITORIAL },
                  },
                }}
              >
                <Link
                  to={cta.to}
                  className={
                    cta.variant === 'gold'
                      ? 'group inline-flex items-center gap-2 bg-[#B89A60] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0D1827] transition-all duration-200 hover:bg-[#CCA966]'
                      : 'group inline-flex items-center gap-2 border border-[#F7F5EF]/45 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F5EF] transition-all duration-200 hover:border-[#B89A60] hover:text-[#D9C69F]'
                  }
                >
                  <span>{cta.label}</span>
                  <ChevronRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

/* ============================================================================
   3. STAGGERED CONTENT GROUP & ITEM
   ============================================================================ */
export function StaggerGroup({
  children,
  className = '',
  stagger = MOTION_TIMING.stagger,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = '',
  y = 20,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: MOTION_TIMING.standard, ease: EASE_EDITORIAL },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================================
   4. CLIP-PATH DIRECTIONAL IMAGE REVEAL (Hover 1 -> 1.04 + Overlay Transition)
   ============================================================================ */
type RevealDirection = 'up' | 'left' | 'right';

const INITIAL_CLIP: Record<RevealDirection, string> = {
  up: 'inset(14% 0% 0% 0%)',
  left: 'inset(0% 14% 0% 0%)',
  right: 'inset(0% 0% 0% 14%)',
};

export function ClipRevealImage({
  src,
  alt,
  caption,
  badge,
  aspect = '4/3',
  direction = 'up',
  objectPosition = 'center',
  onClick,
  className = '',
}: {
  src: string;
  alt: string;
  caption?: string;
  badge?: string;
  aspect?: '16/9' | '16/10' | '4/3' | '3/4' | '1/1';
  direction?: RevealDirection;
  objectPosition?: 'center' | 'top';
  onClick?: () => void;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const aspectMap = {
    '16/9': 'aspect-video',
    '16/10': 'aspect-[16/10]',
    '4/3': 'aspect-[4/3]',
    '3/4': 'aspect-[3/4]',
    '1/1': 'aspect-square',
  };

  const Container = onClick ? 'button' : 'figure';

  return (
    <motion.div
      initial={
        prefersReduced
          ? false
          : { clipPath: INITIAL_CLIP[direction], opacity: 0 }
      }
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
      className={`overflow-hidden ${className}`}
    >
      <Container
        {...(onClick ? { type: 'button' as const, onClick } : {})}
        className={`group relative block w-full text-left overflow-hidden bg-[#14243A] ${aspectMap[aspect]}`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`h-full w-full object-cover ${
            objectPosition === 'top' ? 'object-top' : 'object-center'
          } transition-transform duration-500 ease-out group-hover:scale-[1.04] will-change-transform`}
        />

        {/* Subtle inset editorial frame */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 border border-[#F7F5EF]/25 transition-colors duration-300 group-hover:border-[#D9C69F]/70"
        />

        {badge && (
          <span className="absolute left-3.5 top-3.5 border border-[#B89A60]/55 bg-[#09121E]/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D9C69F]">
            {badge}
          </span>
        )}

        {onClick && (
          <span className="absolute right-3.5 top-3.5 bg-[#09121E]/80 p-2 text-[#D9C69F] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <ZoomIn className="h-4 w-4" aria-hidden="true" />
          </span>
        )}

        {caption && (
          <span className="absolute inset-x-0 bottom-0 block bg-gradient-to-t from-[#09121E]/92 via-[#09121E]/55 to-transparent px-4 sm:px-5 pt-10 pb-3.5 text-xs leading-snug text-[#F7F5EF]/95 transition-opacity duration-300">
            {caption}
          </span>
        )}
      </Container>
    </motion.div>
  );
}

/* ============================================================================
   5. ACCESSIBLE ACHIEVEMENT & GALLERY LIGHTBOX (Next/Prev + Keyboard Controls)
   ============================================================================ */
export interface LightboxItem {
  url: string;
  title: string;
  caption: string;
  category?: string;
}

export function AccessibleLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}) {
  const prefersReduced = useReducedMotion();
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      else if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  const current = isOpen && activeIndex !== null ? items[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09121E]/92 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={onClose}
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            className="relative max-w-5xl w-full bg-white border border-[#B89A60]/50 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar Controls */}
            <div className="flex items-center justify-between border-b border-[#E5E1D8] bg-[#FAF9F5] px-5 py-3 text-xs">
              <span className="font-mono uppercase tracking-[0.16em] text-[#8F733D]">
                {activeIndex + 1} / {items.length}
                {current.category ? ` · ${current.category}` : ''}
              </span>
              <div className="flex items-center gap-2">
                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                      aria-label="Previous image"
                      className="border border-[#D7D2C6] bg-white p-1.5 text-[#14243A] transition-colors hover:border-[#14243A] hover:bg-[#14243A] hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                      aria-label="Next image"
                      className="border border-[#D7D2C6] bg-white p-1.5 text-[#14243A] transition-colors hover:border-[#14243A] hover:bg-[#14243A] hover:text-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close lightbox"
                  className="border border-[#14243A] bg-[#14243A] p-1.5 text-white transition-colors hover:bg-[#1E3452]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Smooth Image Switch */}
            <div className="relative bg-[#09121E] flex items-center justify-center min-h-[42vh] max-h-[70vh] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.url}
                  src={current.url}
                  alt={current.title}
                  initial={prefersReduced ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                  className="max-h-[70vh] w-full object-contain"
                />
              </AnimatePresence>
            </div>

            {/* Caption Footer */}
            <div className="p-5 sm:p-6 bg-white">
              <h3 className="font-editorial text-2xl font-medium text-[#14243A]">{current.title}</h3>
              <p className="mt-1 text-sm text-[#5C646E]">{current.caption}</p>
              <p className="mt-2 text-[11px] text-[#737B84]">
                Use Left / Right arrow keys to browse · Press Escape to close
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
