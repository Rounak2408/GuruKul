import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Clock, GraduationCap, Menu, Phone, X } from 'lucide-react';
import { SchoolMonogram } from '../ui/SchoolMonogram';
import { Button } from '../ui/Button';

interface NavItem {
  label: string;
  to: string;
  children?: Array<{ label: string; to: string; note?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About',
    to: '/about',
    children: [
      { label: 'About Gurukul', to: '/about', note: 'Heritage, awards & story' },
      { label: 'Vision & Mission', to: '/about/vision-mission', note: 'Guiding philosophy' },
      { label: "Principal's Desk", to: '/about/principals-desk', note: 'Institutional leadership' },
    ],
  },
  {
    label: 'Academics',
    to: '/academics',
    children: [
      { label: 'Academic Overview', to: '/academics', note: 'Stages & Olympiad excellence' },
      { label: 'Curriculum', to: '/academics/curriculum', note: 'Foundational framework' },
    ],
  },
  {
    label: 'Campus',
    to: '/campus',
    children: [
      { label: 'Campus Overview', to: '/campus', note: 'SH71, Ghosi, Jehanabad' },
      { label: 'Facilities', to: '/campus/facilities', note: 'Verified infrastructure' },
      { label: 'Photo Gallery', to: '/gallery', note: '29 authentic school photos' },
    ],
  },
  { label: 'Student Life', to: '/student-life' },
  {
    label: 'Admissions',
    to: '/admissions',
    children: [
      { label: 'Admissions Overview', to: '/admissions', note: 'Process & office timings' },
      { label: 'Admission Enquiry', to: '/admissions/enquiry', note: 'Online enquiry form' },
    ],
  },
  {
    label: 'News & Events',
    to: '/news',
    children: [
      { label: 'News & Events', to: '/news', note: 'Milestones & celebrations' },
      { label: 'Notice Board', to: '/notices', note: 'Official school circulars' },
    ],
  },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const isNavItemActive = (item: NavItem) => {
    if (item.to === '/') return location.pathname === '/';
    if (item.to === '/campus' && location.pathname.startsWith('/gallery')) return true;
    if (item.to === '/news' && location.pathname.startsWith('/notices')) return true;
    return location.pathname.startsWith(item.to);
  };

  return (
    <header
      className={`sticky top-0 z-30 border-b transition-all duration-300 ${
        scrolled
          ? 'border-[#DFD8C8] bg-white/95 shadow-[0_12px_32px_-16px_rgba(13,24,39,0.16)] backdrop-blur-md'
          : 'border-[#EAE6DD] bg-white'
      }`}
    >
      <div
        className={`mx-auto flex w-full max-w-[1380px] items-center justify-between gap-3 px-4 sm:px-8 transition-all duration-300 ${
          scrolled ? 'h-[64px] sm:h-[72px]' : 'h-[68px] sm:h-[82px]'
        }`}
      >
        {/* Brand Lockup — Prominent Serif Title */}
        <Link to="/" className="group flex shrink-0 items-center gap-2.5 sm:gap-3 focus-visible:outline-none">
          <div className="transition-transform duration-300 group-hover:scale-[1.03]">
            <SchoolMonogram variant="navy" size="md" />
          </div>
          <div className="flex flex-col whitespace-nowrap">
            <span className="font-editorial text-[1.22rem] sm:text-[1.6rem] font-semibold tracking-[-0.015em] text-[#14243A] leading-none">
              Gurukul Central School
            </span>
            <span className="mt-0.5 sm:hidden text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8F733D]">
              Ghosi, Jehanabad · Est. 2009
            </span>
          </div>
        </Link>

        {/* Desktop Editorial Navigation */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const isOpen = openDropdown === item.label;
            const active = isNavItemActive(item);

            if (!hasChildren) {
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className="group relative whitespace-nowrap px-3 py-2 text-[13.5px] font-medium transition-colors"
                >
                  <span
                    className={
                      active
                        ? 'font-semibold text-[#14243A]'
                        : 'text-[#374151] transition-colors group-hover:text-[#14243A]'
                    }
                  >
                    {item.label}
                  </span>
                  {active ? (
                    <motion.span
                      layoutId="desktop-nav-active-rule"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-3 bottom-0 h-[2.5px] bg-[#C59B38]"
                    />
                  ) : (
                    <span className="absolute inset-x-3 bottom-0 h-[2px] origin-left scale-x-0 bg-[#C59B38]/80 transition-transform duration-300 group-hover:scale-x-100" />
                  )}
                </NavLink>
              );
            }

            return (
              <div
                key={item.to}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={item.to}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  onClick={() => setOpenDropdown(null)}
                  className="group relative inline-flex items-center gap-1 whitespace-nowrap px-3 py-2 text-[13.5px] font-medium transition-colors"
                >
                  <span
                    className={
                      active || isOpen
                        ? 'font-semibold text-[#14243A]'
                        : 'text-[#374151] transition-colors group-hover:text-[#14243A]'
                    }
                  >
                    {item.label}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#A8822E]' : 'text-[#6B7280] group-hover:text-[#14243A]'
                    }`}
                    aria-hidden="true"
                  />
                  {active ? (
                    <motion.span
                      layoutId="desktop-nav-active-rule"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-3 bottom-0 h-[2.5px] bg-[#C59B38]"
                    />
                  ) : (
                    <span className="absolute inset-x-3 bottom-0 h-[2px] origin-left scale-x-0 bg-[#C59B38]/80 transition-transform duration-300 group-hover:scale-x-100" />
                  )}
                </Link>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-0 top-full pt-3 w-64"
                    >
                      <div className="border border-[#DFD8C8] border-t-2 border-t-[#B89A60] bg-white/98 py-2 shadow-[0_24px_48px_-18px_rgba(13,24,39,0.24)] backdrop-blur-md">
                        {item.children!.map((child) => (
                          <Link
                            key={child.to}
                            to={child.to}
                            className="group/item flex items-center justify-between border-l-2 border-transparent px-4 py-2.5 transition-all hover:border-l-[#B89A60] hover:bg-[#F7F5EF]"
                          >
                            <div>
                              <span className="block text-[13.5px] font-medium text-[#14243A] group-hover/item:text-[#0D1827]">
                                {child.label}
                              </span>
                              {child.note && (
                                <span className="mt-0.5 block text-[11px] text-[#737B84]">
                                  {child.note}
                                </span>
                              )}
                            </div>
                            <ArrowRight
                              className="h-3.5 w-3.5 shrink-0 text-[#B89A60] opacity-0 -translate-x-1 transition-all duration-200 group-hover/item:opacity-100 group-hover/item:translate-x-0"
                              aria-hidden="true"
                            />
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Heritage Gold Admission Enquiry Button & Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            to="/admissions/enquiry"
            className="group hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded-[4px] bg-[#A58233] px-5 py-2.5 text-[13px] font-semibold tracking-[0.01em] text-white shadow-[0_6px_16px_-8px_rgba(165,130,51,0.7)] transition-all duration-250 hover:bg-[#8E6D25] hover:shadow-[0_10px_22px_-8px_rgba(142,109,37,0.75)]"
          >
            <GraduationCap className="h-4 w-4 text-[#F9E7B5]" aria-hidden="true" />
            <span>Admission Enquiry</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-[#F9E7B5] transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex xl:hidden items-center justify-center rounded-[4px] border border-[#DFD8C8] bg-[#FAF8F3] p-2.5 text-[#14243A] transition-colors hover:border-[#B89A60] hover:bg-[#F7F5EF]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Executive Deep-Navy Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden overflow-y-auto border-t border-[#B89A60]/40 bg-[#0B1B2E] text-[#F7F5EF] min-h-[calc(100dvh-4.25rem)]"
          >
            <nav aria-label="Mobile Navigation" className="container-editorial py-6 pb-24 space-y-4">
              {/* Quick School Info Strip inside Mobile Menu */}
              <div className="flex flex-wrap items-center justify-between gap-2 border border-[#B89A60]/30 bg-[#14243A]/70 px-4 py-3 text-[11px] text-[#F7F5EF]/85">
                <a href="tel:+919504342464" className="inline-flex items-center gap-1.5 font-semibold text-[#E5BD67]">
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  +91 95043 42464
                </a>
                <span className="inline-flex items-center gap-1.5 text-[#F7F5EF]/70">
                  <Clock className="h-3.5 w-3.5 text-[#B89A60]" aria-hidden="true" />
                  Mon–Sat · 7:30 AM – 2:30 PM
                </span>
              </div>

              {NAV_ITEMS.map((item) => (
                <div key={item.to} className="border-b border-[#F7F5EF]/10 pb-3.5 last:border-b-0">
                  <Link
                    to={item.to}
                    className="flex items-center justify-between font-editorial text-2xl font-medium text-[#F7F5EF] active:text-[#E5BD67]"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-[#B89A60]/70" aria-hidden="true" />
                  </Link>
                  {item.children && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          className="border border-[#F7F5EF]/15 bg-[#14243A]/70 px-3 py-1.5 text-xs font-medium text-[#F7F5EF]/85 active:border-[#B89A60] active:text-[#E5BD67]"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <Button to="/admissions/enquiry" variant="gold" size="lg" className="w-full sm:w-auto">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  Admission Enquiry
                </Button>
                <Button to="/notices" variant="outline-light" size="lg" className="w-full sm:w-auto">
                  Notice Board
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
