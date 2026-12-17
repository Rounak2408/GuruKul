import { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from 'framer-motion';
import { Megaphone } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

interface TickerUpdate {
  id: string;
  text: string;
  to: string;
}

export function AnnouncementBar() {
  const { content, notices } = useSiteContent();
  const prefersReduced = useReducedMotion();

  const updates = useMemo<TickerUpdate[]>(() => {
    const list: TickerUpdate[] = [];
    if (content.announcement.text) {
      list.push({
        id: 'primary-announcement',
        text: content.announcement.text,
        to: content.announcement.linkUrl || '/admissions/enquiry',
      });
    }
    for (const notice of notices.slice(0, 5)) {
      if (!list.some((u) => u.text === notice.title)) {
        list.push({
          id: notice.id,
          text: notice.title,
          to: notice.category === 'admissions' ? '/admissions/enquiry' : '/notices',
        });
      }
    }
    if (list.length === 0) {
      list.push(
        {
          id: 'fallback-1',
          text: 'Admissions Enquiry Open for Upcoming Academic Session — Gurukul Central School, Ghosi',
          to: '/admissions/enquiry',
        },
        {
          id: 'fallback-2',
          text: 'Swachh Vidyalaya Puraskar 5-Star District Awardee (92%) · Ministry of Education',
          to: '/about',
        },
        {
          id: 'fallback-3',
          text: 'School & Office Hours: Monday to Saturday, 7:30 AM – 2:30 PM (SH71, Ghosi, Jehanabad)',
          to: '/contact',
        }
      );
    }
    return list;
  }, [content.announcement, notices]);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);

  const hoveredRef = useRef(false);
  const currentSpeedRef = useRef(48);
  const halfWidthRef = useRef(0);

  useEffect(() => {
    const measure = () => {
      if (trackRef.current) {
        halfWidthRef.current = trackRef.current.scrollWidth / 2;
      }
    };
    measure();
    const raf = requestAnimationFrame(measure);
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', measure);
    };
  }, [updates]);

  useAnimationFrame((_time, delta) => {
    if (prefersReduced) return;
    const halfWidth = halfWidthRef.current;
    if (halfWidth <= 0) return;

    const dt = Math.min(delta, 40) / 1000;
    const targetSpeed = hoveredRef.current ? 0 : 48;

    currentSpeedRef.current += (targetSpeed - currentSpeedRef.current) * Math.min(1, dt * 7);

    let nextX = x.get() - currentSpeedRef.current * dt;
    if (nextX <= -halfWidth) {
      nextX += halfWidth;
    } else if (nextX > 0) {
      nextX -= halfWidth;
    }
    x.set(nextX);
  });

  if (!content.announcement.enabled) return null;

  const doubledUpdates = [...updates, ...updates];

  return (
    <div
      className="relative z-40 bg-[#0B1B2E] text-[#F7F5EF] border-b border-[#B89A60]/25"
      role="region"
      aria-label="Official school updates"
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
    >
      <div className="mx-auto flex w-full max-w-[1380px] items-center gap-4 px-4 sm:px-8 py-2.5 text-xs">
        {/* Left: Megaphone + OFFICIAL UPDATE */}
        <div className="flex shrink-0 items-center gap-2.5">
          <Megaphone className="h-4 w-4 text-[#D9A74A]" aria-hidden="true" />
          <span className="font-semibold uppercase tracking-[0.14em] text-[#E5BD67] text-[11px] sm:text-xs whitespace-nowrap">
            Official Update
          </span>
          <span className="hidden sm:inline-block h-3.5 w-px bg-[#F7F5EF]/25 ml-1" aria-hidden="true" />
        </div>

        {/* Full-Width Continuous Circular Rotating Marquee */}
        <div className="relative flex-1 min-w-0 overflow-hidden h-5 flex items-center">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r from-[#0B1B2E] to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#0B1B2E] to-transparent"
          />

          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex w-max items-center whitespace-nowrap will-change-transform"
          >
            {doubledUpdates.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="inline-flex items-center">
                <Link
                  to={item.to}
                  className="text-[12.5px] text-[#F7F5EF]/95 hover:text-[#E5BD67] transition-colors px-2"
                >
                  {item.text}
                </Link>
                <span className="mx-5 text-[#D9A74A] select-none" aria-hidden="true">
                  •
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
