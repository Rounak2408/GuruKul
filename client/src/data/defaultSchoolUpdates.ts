import type { EventItem, NoticeItem } from '../types';

/**
 * Verified authentic institutional notices & school milestones for Gurukul Central School,
 * Ghosi, Jehanabad. Rendered immediately and used as a graceful fallback whenever the live
 * CMS backend API is offline or when deployed as a static frontend on Vercel.
 */
export const DEFAULT_NOTICES: NoticeItem[] = [
  {
    id: 'gcs-notice-admissions-open',
    title: 'Online Admission Enquiry Open for Upcoming Academic Session',
    summary:
      'Parents and guardians in Ghosi and Jehanabad may submit an Admission Enquiry online or visit the campus office on SH71, Ghosi Dhampur Road (Mon–Sat, 7:30 AM – 2:30 PM).',
    content:
      'Families seeking English-medium admission at Gurukul Central School, Ghosi may submit an online Admission Enquiry via this portal to receive a reference code, or contact the campus office directly (+91 95043 42464 / +91 95043 42484) during working hours (Monday to Saturday, 7:30 AM – 2:30 PM). Campus visits and document verification are conducted in person at the school office.',
    category: 'admissions',
    priority: 'important',
    status: 'published',
    publishAt: '2026-04-01T05:30:00.000Z',
    createdAt: '2026-04-01T05:30:00.000Z',
  },
  {
    id: 'gcs-notice-school-timings',
    title: 'School Timings & Office Hours — Monday to Saturday',
    summary:
      'Standard working hours for Gurukul Central School, Ghosi are 7:30 AM to 2:30 PM, Monday through Saturday (Closed Sunday).',
    content:
      'Parents visiting for admissions enquiries, fee guidance, or teacher interaction are requested to visit during working school hours (7:30 AM – 2:30 PM, Monday to Saturday) along SH71, Ghoshi / Khopura, Ghosi Dhampur Road, Jehanabad – 804406.',
    category: 'general',
    priority: 'normal',
    status: 'published',
    publishAt: '2026-03-25T05:30:00.000Z',
    createdAt: '2026-03-25T05:30:00.000Z',
  },
  {
    id: 'gcs-notice-swachh-standards',
    title: 'Campus Health, Safe Water & Swachh Vidyalaya Standards',
    summary:
      'Gurukul Central School maintains 5-Star Swachh Vidyalaya standards (92% district rating, 100% safe water score) across campus facilities.',
    content:
      'Following our Ministry of Education Swachh Vidyalaya Puraskar 5-Star District Award, Gurukul Central School continues to prioritize clean drinking water, hygienic washrooms, daily morning yoga, and CCTV-monitored campus safety for all students.',
    category: 'academic',
    priority: 'normal',
    status: 'published',
    publishAt: '2026-03-18T05:30:00.000Z',
    createdAt: '2026-03-18T05:30:00.000Z',
  },
];

export const DEFAULT_EVENTS: EventItem[] = [
  {
    id: 'gcs-event-swachh-vidyalaya',
    slug: 'swachh-vidyalaya-puraskar-5-star-district-award',
    title: 'Gurukul Central School Honoured with 5-Star Swachh Vidyalaya Puraskar (92%)',
    excerpt:
      'Ministry of Education, Government of India recognised Gurukul Central School, Ghosi (UDISE+ 10330202010) with the District Level 5-Star Award presented by DM Jehanabad.',
    body: 'Gurukul Central School, Ghosi has been honoured with the prestigious Swachh Vidyalaya Puraskar 2021–22 District Level Award by the Department of School Education & Literacy, Ministry of Education, Government of India.\n\nSelected among the top 12 schools across Jehanabad District and felicitated by District Magistrate Richi Pandey, the school earned an overall 5-Star Rating (92%) in Operation & Maintenance, including 100% scores in Safe Water and COVID-19 Preparedness, 95% in Operation & Maintenance, and 92% in Handwashing with Soap.\n\nThe recognition—also featured in Jehanabad regional print media—reflects the shared daily commitment of our teachers, staff, and students to a clean, healthy, and welcoming campus environment.',
    eventDate: '2022-06-30T05:30:00.000Z',
    location: 'District Collectorate Auditorium, Jehanabad',
    category: 'academic',
    coverImageUrl: '/images/gurukul/principal-swachh-vidyalaya-dm.webp',
    coverImageAlt: 'Gurukul Central School leadership receiving Swachh Vidyalaya Puraskar from DM Jehanabad',
    status: 'published',
    featured: true,
    createdAt: '2022-06-30T05:30:00.000Z',
  },
  {
    id: 'gcs-event-hindustan-olympiad',
    slug: 'hindustan-olympiad-district-topper-sp-jehanabad-felicitation',
    title: 'Hindustan Olympiad District Topper & Felicitation by SP Meenu Kumari, IPS',
    excerpt:
      'Amresh Kumar (Class 10) secured 1st Position in Jehanabad District in Hindustan Olympiad 2021; Gurukul scholars and leadership received honours at the SP Office, Jehanabad.',
    body: 'In a proud milestone for Ghosi and Jehanabad, Gurukul Central School scholars earned district-level distinction in the Hindustan Olympiad powered by Hindustan Times. Amresh Kumar of Standard 10 achieved 1st Position (District Topper) across Jehanabad District.\n\nSchool leadership, senior faculty, and participating Gurukul scholars wearing ceremonial "GURUKUL (GHOSI)" sashes were personally felicitated at the Office of the Superintendent of Police, Jehanabad by SP Meenu Kumari, IPS, who presented the LIC Hindustan Olympiad — Hindustan Gurukul Award shield to the institution alongside student certificates of excellence.',
    eventDate: '2021-03-24T05:30:00.000Z',
    location: 'Office of the Superintendent of Police, Jehanabad',
    category: 'academic',
    coverImageUrl: '/images/gurukul/olympiad-sp-office-felicitation.jpg',
    coverImageAlt: 'Gurukul Central School Hindustan Olympiad achievers felicitated by SP Meenu Kumari IPS',
    status: 'published',
    featured: true,
    createdAt: '2021-03-24T05:30:00.000Z',
  },
  {
    id: 'gcs-event-annual-day',
    slug: 'annual-day-celebration-milestone-education-horizon',
    title: 'Annual Day Celebration — Cultural Performances & Student Felicitation',
    excerpt:
      'Students, teachers, parents, and community guests gathered on the decorated campus stage under the school banner: "A New Star Of Milestone Education Horizon."',
    body: 'Gurukul Central School’s Annual Day brings together the entire school community—students from Pre-Primary to senior classes, faculty members, parents, and local dignitaries—to celebrate a year of academic growth and artistic expression.\n\nFrom traditional cultural performances and musical recitations by our youngest learners to stage awards and leadership addresses, Annual Day embodies the warmth, confidence, and discipline of student life at Gurukul.',
    eventDate: '2024-02-15T05:30:00.000Z',
    location: 'Gurukul Central School Campus, SH71, Ghosi',
    category: 'cultural',
    coverImageUrl: '/images/gurukul/annual-day-stage-banner.webp',
    coverImageAlt: 'Gurukul Central School Annual Day celebration stage with school crest and banner',
    status: 'published',
    featured: false,
    createdAt: '2024-02-15T05:30:00.000Z',
  },
  {
    id: 'gcs-event-morning-yoga-sports',
    slug: 'morning-yoga-wellness-and-inter-school-sports-spirit',
    title: 'Whole-School Morning Yoga & Outdoor Sports Spirit in Ghosi',
    excerpt:
      'Daily morning yoga and pranayama across our spacious campus field complement inter-school sports parades and physical education.',
    body: 'At Gurukul Central School, physical vitality and mental stillness go hand in hand with classroom study. Hundreds of students gather across the open campus ground in crisp uniforms for guided morning yoga, breathing exercises, and structured assemblies.\n\nOur spacious ground also hosts patriotic parades and community sporting events, cultivating teamwork, stamina, and fair play among students from Ghosi and neighbouring villages.',
    eventDate: '2024-06-21T05:30:00.000Z',
    location: 'Gurukul Central School Campus Ground, Ghosi',
    category: 'sports',
    coverImageUrl: '/images/gurukul/morning-yoga-field-session.webp',
    coverImageAlt: 'Hundreds of Gurukul Central School students practicing morning yoga on the campus ground',
    status: 'published',
    featured: false,
    createdAt: '2024-06-21T05:30:00.000Z',
  },
];
