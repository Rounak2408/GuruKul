import { OFFICIAL_REFERENCE_SOURCES } from './schoolAssets';

export interface VerifiedField<T> {
  value: T;
  verified: boolean;
  sourceNote: string;
}

export const SCHOOL_IDENTITY = {
  officialName: 'Gurukul Central School',
  shortName: 'Gurukul',
  motto: 'A New Star Of Milestone Education Horizon.',
  pillars: ['Excellence', 'Discipline', 'Skill Development'],
  locationShort: 'Ghosi, Jehanabad, Bihar',
  address: {
    line1: 'SH71, Ghoshi / Khopura, Ghosi Dhampur Road',
    line2: 'Ghosi Block, Jehanabad, Bihar 804406, India',
    full: 'SH71, Ghoshi / Khopura, Ghosi Dhampur Road, Jehanabad, Bihar 804406, India',
    pinCode: '804406',
    district: 'Jehanabad',
    state: 'Bihar',
    country: 'India',
  },
  established: {
    value: '4 September 2009',
    year: '2009',
    verified: true,
    sourceNote: 'Verified across official school profiles (Instagram @guru_kul2009) and UDISE directory.',
  },
  udiseCode: {
    value: '10330202010',
    verified: true,
    sourceNote: 'Independently verified on the Government of India Swachh Vidyalaya Puraskar 2021–22 certificate and Schools.org.in.',
  } as VerifiedField<string>,
  institutionType: 'Co-educational English-Medium School',
  management: 'Private Unaided',
  libraryBooks: '3,900+ Books (UDISE Directory)',
  recordedLevels: {
    summary: 'Pre-Primary, Primary (Classes I–V), Upper Primary (Classes VI–VIII) & Senior Classes up to Class X',
    verificationNote:
      'UDISE directory records Pre-Primary through Class VIII; official Hindustan Olympiad certificates confirm senior student participation up to Class X. Families should confirm active seat availability and official board documentation directly with the school office.',
    affiliationDisclaimer:
      'While the school follows an English-medium CBSE-pattern curriculum as stated on its official profiles, formal affiliation numbers and board registration certificates should be verified directly at the school office.',
  },
  verifiedHonours: [
    {
      year: '2021–22',
      title: 'Swachh Vidyalaya Puraskar — 5-Star District Award (92%)',
      issuer: 'Ministry of Education, Government of India (Presented by DM Jehanabad)',
      detail: 'Awarded 5-Star rating in Operation & Maintenance with 100% score in Safe Water & COVID-19 Preparedness, 95% in Operation & Maintenance, and 92% in Handwashing.',
    },
    {
      year: '2021',
      title: 'Hindustan Olympiad — Jehanabad District Topper (1st Position)',
      issuer: 'Hindustan Times / Felicitation by SP Meenu Kumari, IPS',
      detail: 'Amresh Kumar (Standard 10) secured 1st Position in Jehanabad District, alongside school-wide student felicitation and the Hindustan Gurukul Award shield at the SP Office, Jehanabad.',
    },
  ],
  applyingClasses: [
    'Pre-Primary / Nursery',
    'Kindergarten (LKG / UKG)',
    'Class I',
    'Class II',
    'Class III',
    'Class IV',
    'Class V',
    'Class VI',
    'Class VII',
    'Class VIII',
    'Class IX',
    'Class X',
  ],
  references: OFFICIAL_REFERENCE_SOURCES,
} as const;

export const DEFAULT_SITE_CONTENT = {
  announcement: {
    enabled: true,
    label: 'Admissions & Honours',
    text: 'Admissions Enquiry Open for Upcoming Academic Session · Swachh Vidyalaya Puraskar 5-Star District Awardee (92%) · Ghosi, Jehanabad',
    linkText: 'Submit Admission Enquiry',
    linkUrl: '/admissions/enquiry',
  },
  homepageIntro: {
    eyebrow: 'Established 4 September 2009 · UDISE+ 10330202010',
    heading: 'A New Star of Milestone Education Horizon in Ghosi, Jehanabad.',
    body: 'Located along SH71 on Ghosi Dhampur Road in Jehanabad, Bihar, Gurukul Central School has served families across Ghosi and neighbouring communities since 4 September 2009 as a co-educational, English-medium institution built on Excellence, Discipline, and Skill Development.',
    secondaryBody:
      'From whole-school morning yoga on our open campus ground and disciplined classroom scholarship to district-level honours including the Ministry of Education Swachh Vidyalaya Puraskar (5-Star, 92%) and Hindustan Olympiad 1st Position in Jehanabad District, Gurukul nurtures confident, articulate, and grounded young citizens.',
  },
  principalMessage: {
    name: 'Office of the Principal & Director',
    designation: 'Gurukul Central School, Ghosi, Jehanabad',
    verificationStatus: 'verified' as 'pending' | 'verified',
    quote:
      'True education pairs quiet daily discipline with joyful curiosity—shaping young learners who stand with dignity in both scholarship and service.',
    message:
      'Since our founding on 4 September 2009 along Ghosi Dhampur Road, Gurukul Central School has remained dedicated to bringing structured, attentive English-medium education to the children of Ghosi and Jehanabad.\n\nWhether in morning yoga and assembly on our campus ground, focused classroom instruction, cultural programmes, or district academic competitions like the Hindustan Olympiad, every child is guided to build character alongside competence. Our 5-Star Swachh Vidyalaya Puraskar recognition from the Ministry of Education reflects our daily care for campus cleanliness, safe drinking water, and student wellbeing.',
    signatureText: '',
  },
  contact: {
    address: SCHOOL_IDENTITY.address.full,
    phone: '+91 95043 42464 (Google Profile) · +91 95043 42484 (Office)',
    email: 'muk62041@gmail.com',
    officeHours: 'Monday – Saturday, 7:30 AM – 2:30 PM (Closed Sunday)',
    mapEmbedNote: 'SH71, Ghoshi / Khopura, Ghosi Dhampur Road, Jehanabad, Bihar 804406',
  },
  social: {
    facebook: OFFICIAL_REFERENCE_SOURCES.facebook,
    instagram: OFFICIAL_REFERENCE_SOURCES.instagram,
    googleProfile: OFFICIAL_REFERENCE_SOURCES.googleShare,
    schoolDirectory: OFFICIAL_REFERENCE_SOURCES.schoolDirectory,
  },
  mediaOverrides: {} as Record<string, string>,
};
