import { Link } from 'react-router-dom';
import { GraduationCap, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { SchoolMonogram } from '../ui/SchoolMonogram';
import { useSiteContent } from '../../context/SiteContentContext';
import { SCHOOL_IDENTITY } from '../../data/schoolIdentity';

function FacebookIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.13c-.29-.04-1.3-.13-2.47-.13-2.44 0-4.12 1.49-4.12 4.23v2.37H7.44v3.2h2.76V22h3.3z" />
    </svg>
  );
}

function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function GoogleIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.35 11.1h-9.18v2.98h5.27c-.23 1.48-1.74 4.34-5.27 4.34-3.17 0-5.76-2.63-5.76-5.87s2.59-5.87 5.76-5.87c1.81 0 3.02.77 3.71 1.43l2.53-2.45C16.79 4.14 14.68 3.2 12.17 3.2 7.1 3.2 3 7.31 3 12.55s4.1 9.35 9.17 9.35c5.29 0 8.8-3.72 8.8-8.95 0-.6-.07-1.06-.15-1.52l.53-.33z" />
    </svg>
  );
}

export function Footer() {
  const { content, notices } = useSiteContent();
  const recentNotices = notices.slice(0, 2);

  return (
    <footer className="bg-[#0D1827] text-[#F7F5EF] border-t-2 border-[#B89A60]">
      <div className="container-editorial py-12 lg:py-14">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Verified Location */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <SchoolMonogram variant="ivory" size="md" />
              <div>
                <p className="font-editorial text-2xl font-semibold leading-none text-[#F7F5EF]">
                  Gurukul Central School
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#D9C69F]">
                  Ghosi, Jehanabad · Bihar
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#F7F5EF]/75 max-w-sm">
              A co-educational, English-medium institution serving students and families in Ghosi,
              Jehanabad, Bihar. Committed to academic clarity, character, and institutional transparency.
            </p>
            <div className="space-y-2.5 pt-2 text-xs text-[#F7F5EF]/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B89A60]" aria-hidden="true" />
                <span>{content.contact.address}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B89A60]" aria-hidden="true" />
                <span>{content.contact.phone}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B89A60]" aria-hidden="true" />
                <span>{content.contact.email}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B89A60]" aria-hidden="true" />
                <span>{content.contact.officeHours}</span>
              </p>
            </div>
          </div>

          {/* Institutional Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9C69F]">
              Institution
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F5EF]/75">
              <li><Link to="/about" className="hover:text-[#F7F5EF] transition-colors">About Gurukul</Link></li>
              <li><Link to="/about/vision-mission" className="hover:text-[#F7F5EF] transition-colors">Vision & Mission</Link></li>
              <li><Link to="/about/principals-desk" className="hover:text-[#F7F5EF] transition-colors">Principal&apos;s Desk</Link></li>
              <li><Link to="/academics" className="hover:text-[#F7F5EF] transition-colors">Academics</Link></li>
              <li><Link to="/academics/curriculum" className="hover:text-[#F7F5EF] transition-colors">Curriculum</Link></li>
            </ul>
          </div>

          {/* Campus & Admissions */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9C69F]">
              Campus & Admissions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F5EF]/75">
              <li><Link to="/campus" className="hover:text-[#F7F5EF] transition-colors">Campus Overview</Link></li>
              <li><Link to="/campus/facilities" className="hover:text-[#F7F5EF] transition-colors">Facilities</Link></li>
              <li><Link to="/student-life" className="hover:text-[#F7F5EF] transition-colors">Student Life</Link></li>
              <li><Link to="/gallery" className="hover:text-[#F7F5EF] transition-colors">Photo Gallery</Link></li>
              <li><Link to="/admissions" className="hover:text-[#F7F5EF] transition-colors">Admissions Overview</Link></li>
              <li><Link to="/admissions/enquiry" className="hover:text-[#D9C69F] font-medium transition-colors">Admission Enquiry</Link></li>
            </ul>
          </div>

          {/* Notices & Public References */}
          <div className="lg:col-span-3 space-y-6">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9C69F]">
                Important Notices
              </h3>
              <ul className="mt-4 space-y-3">
                {recentNotices.length > 0 ? (
                  recentNotices.map((n) => (
                    <li key={n.id} className="border-l border-[#B89A60]/45 pl-3">
                      <Link
                        to="/notices"
                        className="block text-xs font-medium text-[#F7F5EF]/90 hover:text-[#D9C69F] leading-snug"
                      >
                        {n.title}
                      </Link>
                      <span className="mt-1 block text-[11px] text-[#F7F5EF]/50">
                        {new Date(n.publishAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </li>
                  ))
                ) : (
                  <li className="text-xs text-[#F7F5EF]/60">
                    Visit the <Link to="/notices" className="underline text-[#D9C69F]">Notice Board</Link> for official circulars.
                  </li>
                )}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9C69F]">
                Public Channels
              </h3>
              <div className="mt-3.5 flex items-center gap-3">
                <a
                  href={content.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Facebook"
                  aria-label="Gurukul Central School on Facebook"
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F5EF]/20 bg-[#14243A]/70 text-[#D9C69F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B89A60] hover:bg-[#B89A60] hover:text-[#09121E]"
                >
                  <FacebookIcon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                </a>
                <a
                  href={content.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Instagram"
                  aria-label="Gurukul Central School on Instagram"
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F5EF]/20 bg-[#14243A]/70 text-[#D9C69F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B89A60] hover:bg-[#B89A60] hover:text-[#09121E]"
                >
                  <InstagramIcon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                </a>
                <a
                  href={content.social.googleProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Google Business Profile"
                  aria-label="Gurukul Central School on Google"
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F5EF]/20 bg-[#14243A]/70 text-[#D9C69F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B89A60] hover:bg-[#B89A60] hover:text-[#09121E]"
                >
                  <GoogleIcon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                </a>
                <a
                  href={content.social.schoolDirectory}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="UDISE School Listing"
                  aria-label="Gurukul Central School UDISE Directory Listing"
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F5EF]/20 bg-[#14243A]/70 text-[#D9C69F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B89A60] hover:bg-[#B89A60] hover:text-[#09121E]"
                >
                  <GraduationCap className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Governance Bar */}
      <div className="border-t border-[#F7F5EF]/10 bg-[#09121E] pb-20 md:pb-0">
        <div className="container-editorial flex flex-col sm:flex-row items-center justify-between gap-4 py-5 text-xs text-[#F7F5EF]/60">
          <p>
            © {new Date().getFullYear()} {SCHOOL_IDENTITY.officialName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/notices" className="hover:text-[#F7F5EF]">Notice Board</Link>
            <Link to="/privacy-policy" className="hover:text-[#F7F5EF]">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-[#F7F5EF]">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
