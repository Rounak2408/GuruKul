import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, MapPin, Phone } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

/**
 * Executive Mobile-Only Quick-Action Dock (md:hidden).
 * Gives parents opening the school portal on their phone instant one-tap Call,
 * Admission Enquiry, and Google Maps Directions without crowding the hero above the fold.
 */
export function MobileQuickDock() {
  const { pathname } = useLocation();
  const { content } = useSiteContent();
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  const hiddenRoute =
    pathname.startsWith('/admin') || pathname.startsWith('/admissions/enquiry');

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 180);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (hiddenRoute) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={prefersReduced ? false : { y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-[#B89A60]/45 bg-[#0B1B2E]/96 backdrop-blur-md shadow-[0_-12px_32px_-8px_rgba(9,18,30,0.55)] pb-[env(safe-area-inset-bottom)]"
          role="region"
          aria-label="Quick school contact actions"
        >
          <div className="grid grid-cols-3 items-center gap-2 px-3 py-2.5">
            <a
              href="tel:+919504342464"
              className="flex flex-col items-center justify-center gap-1 rounded-[4px] border border-[#F7F5EF]/15 bg-[#14243A]/75 py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#F7F5EF] active:scale-[0.98]"
            >
              <Phone className="h-4 w-4 text-[#E5BD67]" aria-hidden="true" />
              <span>Call Office</span>
            </a>

            <Link
              to="/admissions/enquiry"
              className="flex flex-col items-center justify-center gap-1 rounded-[4px] bg-[#A58233] py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_6px_16px_-6px_rgba(165,130,51,0.85)] active:scale-[0.98]"
            >
              <GraduationCap className="h-4 w-4 text-[#FFF1C7]" aria-hidden="true" />
              <span>Enquire</span>
            </Link>

            <a
              href={content.social.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1 rounded-[4px] border border-[#F7F5EF]/15 bg-[#14243A]/75 py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#F7F5EF] active:scale-[0.98]"
            >
              <MapPin className="h-4 w-4 text-[#E5BD67]" aria-hidden="true" />
              <span>Directions</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
