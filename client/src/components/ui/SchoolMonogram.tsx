import { useSiteContent } from '../../context/SiteContentContext';

interface SchoolMonogramProps {
  variant?: 'navy' | 'ivory';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Renders the Gurukul Central School heritage crest (shield, open book, torch of knowledge,
 * twin golden laurels, and GURUKUL banner ribbon). Automatically yields to any uploaded custom
 * official logo URL configured via Admin CMS (`mediaOverrides.officialLogo`).
 */
export function SchoolMonogram({ size = 'md' }: SchoolMonogramProps) {
  const { content } = useSiteContent();
  const logoUrl = content.mediaOverrides?.officialLogo;

  const dimensions = {
    sm: 'h-10 w-10',
    md: 'h-13 w-13',
    lg: 'h-16 w-16',
  }[size];

  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt="Gurukul Central School emblem"
        className={`${dimensions} object-contain shrink-0`}
      />
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      className={`${dimensions} shrink-0 select-none`}
      role="img"
      aria-label="Gurukul Central School Crest"
    >
      <defs>
        <linearGradient id="gcs-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E4C472" />
          <stop offset="50%" stopColor="#C1963A" />
          <stop offset="100%" stopColor="#946F23" />
        </linearGradient>
        <linearGradient id="gcs-navy" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#173050" />
          <stop offset="100%" stopColor="#0A182B" />
        </linearGradient>
        <linearGradient id="gcs-flame" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFE082" />
          <stop offset="60%" stopColor="#D99B2E" />
          <stop offset="100%" stopColor="#A66D14" />
        </linearGradient>
      </defs>

      {/* Left Golden Laurel Wreath */}
      <g fill="url(#gcs-gold)">
        <path d="M29 88 C16 74 13 51 24 31" fill="none" stroke="url(#gcs-gold)" strokeWidth="2.1" strokeLinecap="round" />
        <ellipse cx="22" cy="36" rx="2.6" ry="5.5" transform="rotate(-24 22 36)" />
        <ellipse cx="18.5" cy="45" rx="2.7" ry="5.8" transform="rotate(-14 18.5 45)" />
        <ellipse cx="17" cy="55" rx="2.7" ry="6" transform="rotate(-4 17 55)" />
        <ellipse cx="17.5" cy="65" rx="2.7" ry="6" transform="rotate(10 17.5 65)" />
        <ellipse cx="20.5" cy="75" rx="2.6" ry="5.8" transform="rotate(24 20.5 75)" />
        <ellipse cx="25.5" cy="83" rx="2.5" ry="5.5" transform="rotate(38 25.5 83)" />
        {/* Inner leaves */}
        <ellipse cx="27" cy="41" rx="2.2" ry="4.8" transform="rotate(18 27 41)" />
        <ellipse cx="24.5" cy="51" rx="2.3" ry="5" transform="rotate(24 24.5 51)" />
        <ellipse cx="24" cy="61" rx="2.3" ry="5" transform="rotate(32 24 61)" />
        <ellipse cx="26" cy="71" rx="2.3" ry="5" transform="rotate(42 26 71)" />
      </g>

      {/* Right Golden Laurel Wreath (Mirrored) */}
      <g fill="url(#gcs-gold)" transform="translate(120, 0) scale(-1, 1)">
        <path d="M29 88 C16 74 13 51 24 31" fill="none" stroke="url(#gcs-gold)" strokeWidth="2.1" strokeLinecap="round" />
        <ellipse cx="22" cy="36" rx="2.6" ry="5.5" transform="rotate(-24 22 36)" />
        <ellipse cx="18.5" cy="45" rx="2.7" ry="5.8" transform="rotate(-14 18.5 45)" />
        <ellipse cx="17" cy="55" rx="2.7" ry="6" transform="rotate(-4 17 55)" />
        <ellipse cx="17.5" cy="65" rx="2.7" ry="6" transform="rotate(10 17.5 65)" />
        <ellipse cx="20.5" cy="75" rx="2.6" ry="5.8" transform="rotate(24 20.5 75)" />
        <ellipse cx="25.5" cy="83" rx="2.5" ry="5.5" transform="rotate(38 25.5 83)" />
        <ellipse cx="27" cy="41" rx="2.2" ry="4.8" transform="rotate(18 27 41)" />
        <ellipse cx="24.5" cy="51" rx="2.3" ry="5" transform="rotate(24 24.5 51)" />
        <ellipse cx="24" cy="61" rx="2.3" ry="5" transform="rotate(32 24 61)" />
        <ellipse cx="26" cy="71" rx="2.3" ry="5" transform="rotate(42 26 71)" />
      </g>

      {/* Central Heritage Shield */}
      <path
        d="M60 10 C67 16 77 18.5 87 19.5 L87 58 C87 77 75 90 60 99 C45 90 33 77 33 58 L33 19.5 C43 18.5 53 16 60 10 Z"
        fill="url(#gcs-navy)"
        stroke="url(#gcs-gold)"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Subtle Inner Gold Shield Trim */}
      <path
        d="M60 15.5 C66 20.5 74.5 22.8 82.5 23.8 L82.5 57.5 C82.5 73.8 72.4 85 60 93 C47.6 85 37.5 73.8 37.5 57.5 L37.5 23.8 C45.5 22.8 54 20.5 60 15.5 Z"
        fill="none"
        stroke="#E4C472"
        strokeWidth="0.8"
        strokeOpacity="0.45"
      />

      {/* Torch of Knowledge */}
      <path
        d="M60 21 C63.5 26 65.5 30.5 64 34.5 C63 36.8 61.6 38 60 38.5 C58.4 38 57 36.8 56 34.5 C54.5 30.5 56.5 26 60 21 Z"
        fill="url(#gcs-flame)"
      />
      <path
        d="M60 27 C61.5 29.8 62.2 32.2 61.4 34.2 C60.9 35.3 60.4 35.8 60 36 C59.6 35.8 59.1 35.3 58.6 34.2 C57.8 32.2 58.5 29.8 60 27 Z"
        fill="#FFF3C4"
      />
      {/* Torch Cup & Handle */}
      <path d="M54 39.5 H66 L63.2 46 H56.8 Z" fill="url(#gcs-gold)" />
      <rect x="58.4" y="45.5" width="3.2" height="24" fill="url(#gcs-gold)" />

      {/* Open Ivory Book */}
      <path
        d="M60 51 C54 47.5 46.5 47 41.5 49.5 L41.5 72.5 C46.8 70.5 54 71.2 60 75 C66 71.2 73.2 70.5 78.5 72.5 L78.5 49.5 C73.5 47 66 47.5 60 51 Z"
        fill="#FAF8F2"
        stroke="url(#gcs-gold)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Book Spine & Page Lines */}
      <line x1="60" y1="51" x2="60" y2="75" stroke="url(#gcs-gold)" strokeWidth="1.6" />
      <g stroke="#B89A60" strokeWidth="1" strokeOpacity="0.65" strokeLinecap="round">
        <line x1="45.5" y1="54.5" x2="55.5" y2="56" />
        <line x1="45.5" y1="59" x2="55.5" y2="60.5" />
        <line x1="45.5" y1="63.5" x2="55.5" y2="65" />
        <line x1="64.5" y1="56" x2="74.5" y2="54.5" />
        <line x1="64.5" y1="60.5" x2="74.5" y2="59" />
        <line x1="64.5" y1="65" x2="74.5" y2="63.5" />
      </g>

      {/* Bottom Curved GURUKUL Ribbon Banner */}
      <path
        d="M17 81 L32 86 L29 98 L14 91 L19.5 86.5 Z"
        fill="#0B192C"
        stroke="url(#gcs-gold)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M103 81 L88 86 L91 98 L106 91 L100.5 86.5 Z"
        fill="#0B192C"
        stroke="url(#gcs-gold)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M27 89 C46 84 74 84 93 89 L90.5 104 C73 99.5 47 99.5 29.5 104 Z"
        fill="url(#gcs-navy)"
        stroke="url(#gcs-gold)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text
        x="60"
        y="98.2"
        textAnchor="middle"
        fontFamily="Georgia, 'Cormorant Garamond', serif"
        fontSize="10.5"
        fontWeight="700"
        letterSpacing="1.6"
        fill="#F7F5EF"
      >
        GURUKUL
      </text>
    </svg>
  );
}
