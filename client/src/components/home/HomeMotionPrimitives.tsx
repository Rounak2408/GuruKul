import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Hairline gold scroll progress indicator tucked seamlessly beneath the sticky header.
 */
export function ScrollProgressRule() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-[#8F733D] via-[#D9C69F] to-[#B89A60] pointer-events-none"
    />
  );
}

/**
 * Masked editorial typography reveal: lines glide upward from an invisible clip line.
 */
export function MaskedLine({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  return (
    <span className="block overflow-hidden">
      <motion.span
        className={`block ${className}`}
        initial={{ y: '105%', opacity: 0.2 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Architectural curtain-unveil photo frame: a crisp navy/ivory veil glides away while
 * the photograph gently settles from 1.07 -> 1.0 scale.
 */
export function EditorialCurtainImage({
  src,
  alt,
  caption,
  aspect = '4/3',
  objectPosition = 'center',
  curtainTone = 'ivory',
  onClick,
  className = '',
}: {
  src: string;
  alt: string;
  caption?: string;
  aspect?: '16/9' | '16/10' | '4/3' | '3/4' | '1/1';
  objectPosition?: 'center' | 'top';
  curtainTone?: 'ivory' | 'navy';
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

  const Wrapper = onClick ? 'button' : 'figure';

  return (
    <Wrapper
      {...(onClick ? { type: 'button' as const, onClick } : {})}
      className={`group relative block w-full text-left overflow-hidden bg-[#14243A] ${aspectMap[aspect]} ${className}`}
    >
      {/* Subtle architectural inset rule */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 z-20 border border-[#F7F5EF]/30 transition-colors duration-500 group-hover:border-[#D9C69F]/80"
      />

      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        initial={prefersReduced ? false : { scale: 1.09 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
        className={`h-full w-full object-cover ${
          objectPosition === 'top' ? 'object-top' : 'object-center'
        } transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
      />

      {/* Architectural Curtain Reveal */}
      {!prefersReduced && (
        <motion.span
          aria-hidden="true"
          initial={{ scaleY: 1 }}
          whileInView={{ scaleY: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          className={`pointer-events-none absolute inset-0 z-10 origin-top ${
            curtainTone === 'navy' ? 'bg-[#0D1827]' : 'bg-[#EFECE2]'
          }`}
        />
      )}

      {caption && (
        <span className="absolute inset-x-0 bottom-0 z-20 block bg-gradient-to-t from-[#09121E]/92 via-[#09121E]/55 to-transparent px-5 pt-12 pb-4 text-xs leading-snug text-[#F7F5EF]/95">
          {caption}
        </span>
      )}
    </Wrapper>
  );
}

/**
 * Smooth count-up numeral for verified institutional figures.
 */
export function CountUpNumber({
  target,
  suffix = '',
  prefix = '',
  formatCommas = false,
}: {
  target: number;
  suffix?: string;
  prefix?: string;
  formatCommas?: boolean;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (!inView || prefersReduced) {
      if (prefersReduced) setDisplay(target);
      return;
    }

    let rafId = 0;
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplay(Math.round(eased * target));
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, prefersReduced]);

  const formatted = formatCommas ? display.toLocaleString('en-IN') : String(display);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
