import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';

const WHATSAPP_NUMBER = '919504342464';

function WhatsAppSvg({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.01 3.2C8.94 3.2 3.2 8.93 3.2 16c0 2.26.59 4.46 1.72 6.4L3.1 29l6.78-1.78A12.74 12.74 0 0 0 16 28.8c7.07 0 12.8-5.73 12.8-12.8S23.08 3.2 16.01 3.2zm0 23.43c-1.92 0-3.8-.52-5.44-1.5l-.39-.23-4.02 1.05 1.07-3.92-.25-.4a10.6 10.6 0 0 1-1.63-5.63c0-5.86 4.77-10.63 10.65-10.63 2.84 0 5.52 1.11 7.53 3.12a10.58 10.58 0 0 1 3.12 7.52c0 5.87-4.78 10.62-10.64 10.62zm5.84-7.97c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.66s1.14 3.09 1.3 3.3c.16.21 2.24 3.42 5.42 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
    </svg>
  );
}

const QUICK_PROMPTS = [
  {
    label: 'Admission Enquiry',
    note: 'Ask about seat availability & campus visit',
    message:
      'Namaste! I would like to enquire about Admissions at Gurukul Central School, Ghosi, Jehanabad.',
  },
  {
    label: 'General Office Enquiry',
    note: 'School timings, fees & general information',
    message:
      'Namaste! I would like to connect with the Gurukul Central School, Ghosi office for information.',
  },
];

export function WhatsAppFloat() {
  const { pathname } = useLocation();
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);

  if (pathname.startsWith('/admin')) return null;

  const buildLink = (text: string) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

  return (
    <div className="fixed right-4 sm:right-6 bottom-[82px] md:bottom-6 z-40 flex flex-col items-end">
      {/* Quick-Chat Dropdown / Popover Card */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 w-72 sm:w-80 overflow-hidden border border-[#B89A60]/45 bg-white shadow-[0_20px_50px_-15px_rgba(11,27,46,0.45)]"
            role="dialog"
            aria-label="WhatsApp quick contact"
          >
            <div className="flex items-center justify-between bg-[#0B1B2E] px-4 py-3.5 text-[#F7F5EF]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white">
                  <WhatsAppSvg className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-editorial text-lg font-semibold leading-none">
                    Gurukul WhatsApp Desk
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#D9C69F]">
                    Mon–Sat · 7:30 AM – 2:30 PM
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp menu"
                className="p-1 text-[#F7F5EF]/65 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-3.5 space-y-2.5 bg-[#FAF8F3]">
              <p className="px-1 text-xs text-[#5C646E]">
                Choose a topic below to start a direct WhatsApp conversation with the school office:
              </p>
              {QUICK_PROMPTS.map((item) => (
                <a
                  key={item.label}
                  href={buildLink(item.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between border border-[#E2DCCE] bg-white px-3.5 py-3 transition-all hover:border-[#25D366] hover:shadow-sm"
                >
                  <div>
                    <span className="block text-xs font-semibold text-[#14243A] group-hover:text-[#15803D]">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-[#737B84]">{item.note}</span>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#25D366]" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Floating WhatsApp Trigger Button */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close WhatsApp chat options' : 'Chat with Gurukul Central School on WhatsApp'}
        aria-expanded={open}
        whileHover={prefersReduced ? undefined : { scale: 1.06 }}
        whileTap={prefersReduced ? undefined : { scale: 0.96 }}
        className="group relative flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.65)] ring-2 ring-white transition-colors hover:bg-[#1FB858]"
      >
        {/* Subtle breathing ring when closed */}
        {!open && !prefersReduced && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping"
            style={{ animationDuration: '2.8s' }}
          />
        )}
        <span className="relative z-10">
          {open ? <X className="h-5 w-5" /> : <WhatsAppSvg className="h-7 w-7" />}
        </span>
      </motion.button>
    </div>
  );
}
