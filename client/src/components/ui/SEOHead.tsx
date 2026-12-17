import { useEffect } from 'react';
import { SCHOOL_IDENTITY } from '../../data/schoolIdentity';

interface BreadcrumbEntry {
  name: string;
  path: string;
}

interface SEOHeadProps {
  title: string;
  description: string;
  path?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  keywords?: string;
  breadcrumbs?: BreadcrumbEntry[];
  noIndex?: boolean;
  structuredData?: Record<string, unknown>;
}

const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') ||
  (typeof window !== 'undefined' && window.location.origin.startsWith('http')
    ? window.location.origin
    : 'https://gurukulcentralschoolghosi.in');

const DEFAULT_OG_IMAGE = '/og-logo.png';
const DEFAULT_KEYWORDS =
  'Gurukul Central School Ghosi, Gurukul Central School Jehanabad, School in Ghosi Bihar, English Medium School Jehanabad, Best School in Ghosi 804406, SH71 Ghosi Dhampur Road School, Swachh Vidyalaya Puraskar Jehanabad';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

export function SEOHead({
  title,
  description,
  path = '/',
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  keywords,
  breadcrumbs,
  noIndex = false,
  structuredData,
}: SEOHeadProps) {
  useEffect(() => {
    const fullTitle = title.includes('Gurukul Central School')
      ? title
      : `${title} | ${SCHOOL_IDENTITY.officialName}, Ghosi, Jehanabad`;
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;
    const resolvedOgImage = ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`;

    document.title = fullTitle;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'keywords', keywords ? `${keywords}, ${DEFAULT_KEYWORDS}` : DEFAULT_KEYWORDS);
    upsertMeta('name', 'author', SCHOOL_IDENTITY.officialName);
    upsertMeta(
      'name',
      'robots',
      noIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    // Local Geo SEO for Ghosi, Jehanabad, Bihar
    upsertMeta('name', 'geo.region', 'IN-BR');
    upsertMeta('name', 'geo.placename', 'Ghosi, Jehanabad, Bihar');

    // Open Graph (WhatsApp, Facebook, LinkedIn rich previews)
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', `${SCHOOL_IDENTITY.officialName}, Ghosi`);
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:image', resolvedOgImage);
    upsertMeta('property', 'og:image:secure_url', resolvedOgImage);
    upsertMeta('property', 'og:image:type', resolvedOgImage.endsWith('.png') ? 'image/png' : 'image/webp');
    upsertMeta('property', 'og:image:alt', `${SCHOOL_IDENTITY.officialName}, Ghosi, Jehanabad — Official Emblem`);
    upsertMeta('property', 'og:image:width', '1200');
    upsertMeta('property', 'og:image:height', '630');
    upsertMeta('property', 'og:logo', `${SITE_URL}/logo-512.png`);

    // Twitter / X Card
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', resolvedOgImage);

    // Canonical Link
    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    // Rich Verified JSON-LD @graph (School + WebSite + BreadcrumbList)
    const ldId = 'gcs-structured-data';
    let script = document.getElementById(ldId) as HTMLScriptElement | null;

    if (!noIndex) {
      const schoolEntity = {
        '@type': ['School', 'EducationalOrganization'],
        '@id': `${SITE_URL}/#school`,
        name: SCHOOL_IDENTITY.officialName,
        alternateName: ['Gurukul Central School Ghosi', 'Gurukul Central School, Jehanabad'],
        slogan: SCHOOL_IDENTITY.motto,
        description:
          'Co-educational English-medium school established on 4 September 2009 along SH71, Ghoshi / Khopura, Ghosi Dhampur Road, Jehanabad, Bihar 804406. Recipient of the Ministry of Education Swachh Vidyalaya Puraskar 2021-22 (5-Star, 92%).',
        url: SITE_URL,
        logo: `${SITE_URL}/logo-512.png`,
        image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
        foundingDate: '2009-09-04',
        identifier: {
          '@type': 'PropertyValue',
          name: 'UDISE+ Code',
          value: SCHOOL_IDENTITY.udiseCode.value,
        },
        telephone: '+91-95043-42464',
        email: 'muk62041@gmail.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: SCHOOL_IDENTITY.address.line1,
          addressLocality: 'Ghosi, Jehanabad',
          addressRegion: 'Bihar',
          postalCode: SCHOOL_IDENTITY.address.pinCode,
          addressCountry: 'IN',
        },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Ghosi Block, Jehanabad' },
          { '@type': 'AdministrativeArea', name: 'Jehanabad District, Bihar' },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '07:30',
            closes: '14:30',
          },
        ],
        award: [
          'Swachh Vidyalaya Puraskar 2021-22 District Level 5-Star Award (92%) — Ministry of Education, Government of India',
          'Hindustan Olympiad 2021 Jehanabad District Topper (1st Position) & Hindustan Gurukul Award',
        ],
        sameAs: [
          SCHOOL_IDENTITY.references.facebook,
          SCHOOL_IDENTITY.references.instagram,
          SCHOOL_IDENTITY.references.googleShare,
          SCHOOL_IDENTITY.references.schoolDirectory,
        ],
      };

      const websiteEntity = {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${SCHOOL_IDENTITY.officialName}, Ghosi, Jehanabad`,
        inLanguage: 'en-IN',
        publisher: { '@id': `${SITE_URL}/#school` },
      };

      const graph: Record<string, unknown>[] = [schoolEntity, websiteEntity];

      // Auto-build BreadcrumbList for inner pages
      const resolvedCrumbs: BreadcrumbEntry[] =
        breadcrumbs ??
        (normalizedPath !== '/'
          ? [
              { name: 'Home', path: '/' },
              { name: title, path: normalizedPath },
            ]
          : []);

      if (resolvedCrumbs.length > 0) {
        graph.push({
          '@type': 'BreadcrumbList',
          itemListElement: resolvedCrumbs.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: c.name,
            item: `${SITE_URL}${c.path.startsWith('/') ? c.path : `/${c.path}`}`,
          })),
        });
      }

      if (structuredData) {
        graph.push(structuredData);
      }

      if (!script) {
        script = document.createElement('script');
        script.id = ldId;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      });
    } else if (script) {
      script.remove();
    }
  }, [title, description, path, ogType, ogImage, keywords, breadcrumbs, noIndex, structuredData]);

  return null;
}
