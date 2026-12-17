import React, { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { AnnouncementBar } from './AnnouncementBar';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { MobileQuickDock } from './MobileQuickDock';
import { WhatsAppFloat } from './WhatsAppFloat';

export function PageLayout({ children }: { children: React.ReactNode }) {
  const { pathname, hash } = useLocation();
  const navType = useNavigationType();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        return;
      }
    }
    // Scroll to top on new route push/replace; preserve browser restoration on back/forward (POP)
    if (navType !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname, hash, navType, prefersReduced]);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#252B32]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <AnnouncementBar />
      <Navbar />
      <motion.main
        id="main-content"
        key={pathname}
        initial={prefersReduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
      >
        {children}
      </motion.main>
      <Footer />
      <MobileQuickDock />
      <WhatsAppFloat />
    </div>
  );
}
