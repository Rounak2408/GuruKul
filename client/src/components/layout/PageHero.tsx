import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SCHOOL_ASSETS, type SchoolAssetKey } from '../../data/schoolAssets';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  backgroundAsset?: SchoolAssetKey;
  backgroundUrl?: string;
  backgroundPosition?: 'center' | 'top';
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  backgroundAsset = 'heroCampusMain',
  backgroundUrl,
  backgroundPosition = 'center',
}: PageHeroProps) {
  const imageSrc = backgroundUrl || SCHOOL_ASSETS[backgroundAsset]?.sourceUrl;
  const imageAlt = SCHOOL_ASSETS[backgroundAsset]?.altText || 'Gurukul Central School, Ghosi';

  return (
    <section className="relative overflow-hidden bg-[#0D1827] text-[#F7F5EF] border-b-2 border-[#B89A60]">
      {/* Full-bleed Authentic Background Photography */}
      {imageSrc && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={imageSrc}
            alt={imageAlt}
            loading="eager"
            className={`h-full w-full object-cover ${
              backgroundPosition === 'top' ? 'object-top' : 'object-center'
            } opacity-50 scale-[1.01]`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D1827]/95 via-[#14243A]/82 to-[#14243A]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D1827]/85 via-transparent to-[#0D1827]/45" />
        </div>
      )}

      <div className="container-editorial relative z-10 py-12 sm:py-16 lg:py-20">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#F7F5EF]/75">
            <li>
              <Link to="/" className="hover:text-[#D9C69F] transition-colors">
                Home
              </Link>
            </li>
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3 w-3 text-[#B89A60]" aria-hidden="true" />
                {crumb.to && idx < breadcrumbs.length - 1 ? (
                  <Link to={crumb.to} className="hover:text-[#D9C69F] transition-colors">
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
        </nav>

        <Reveal>
          <p className="eyebrow-light">{eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-medium leading-[1.06] text-[#F7F5EF] drop-shadow-sm">
            {title}
          </h1>
          <div className="mt-5 h-px w-20 bg-[#B89A60]" aria-hidden="true" />
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#F7F5EF]/88">
            {description}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
