import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';
import { dataStore } from '../repositories/dataStore.js';

export const DEFAULT_GALLERY_CATEGORIES = [
  {
    slug: 'campus',
    name: 'Campus & Architecture',
    description: 'Real exterior views of Gurukul Central School along SH71, Ghosi Dhampur Road, and the multi-story campus expansion plan.',
    displayOrder: 1,
    active: true,
  },
  {
    slug: 'classrooms',
    name: 'Classrooms & Academics',
    description: 'Uniformed Gurukul students in classrooms, senior batch mentorship, and the CCTV-monitored school office.',
    displayOrder: 2,
    active: true,
  },
  {
    slug: 'sports-yoga',
    name: 'Morning Yoga & Sports',
    description: 'Whole-school morning yoga sessions, assembly discipline, and inter-school sports parades on the open campus field.',
    displayOrder: 3,
    active: true,
  },
  {
    slug: 'annual-functions',
    name: 'Annual Day & Cultural Programmes',
    description: 'Annual Day stage celebrations, traditional performances, and National Day tricolor ceremonies.',
    displayOrder: 4,
    active: true,
  },
  {
    slug: 'student-life',
    name: 'Student Life & Community',
    description: 'Student trophy celebrations, ceremonial welcome guards, civic tributes, and everyday campus spirit.',
    displayOrder: 5,
    active: true,
  },
  {
    slug: 'awards-honours',
    name: 'Awards, Honours & Press',
    description: 'Government of India Swachh Vidyalaya Puraskar (5-Star, 92%), Hindustan Olympiad District Topper, and SP/DM felicitations.',
    displayOrder: 6,
    active: true,
  },
];

export const VERIFIED_GALLERY_IMAGES = [
  {
    title: 'Gurukul Central School Campus, Students & Faculty',
    caption: 'Students in signature red-and-white checkered uniforms with teachers in front of the Gurukul building.',
    altText: 'Gurukul Central School students and faculty in front of the campus building in Ghosi, Jehanabad',
    categorySlug: 'campus',
    imageUrl: '/images/gurukul/campus-building-students-hero.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Campus Academic Building & Expansion Showcase',
    caption: 'Standing green-and-white academic block surrounded by green fields paired with the expansion elevation.',
    altText: 'Gurukul Central School building amidst green fields and expansion plan',
    categorySlug: 'campus',
    imageUrl: '/images/gurukul/campus-building-aerial-expansion.jpg',
    sourceNote: 'Official Facebook Page (@mukesh6204)',
  },
  {
    title: 'Multi-Story Campus Architectural Masterplan',
    caption: 'Official architectural elevation rendering for Gurukul Central School, Ghosi.',
    altText: 'Architectural masterplan elevation of Gurukul Central School Ghosi',
    categorySlug: 'campus',
    imageUrl: '/images/gurukul/campus-architectural-masterplan.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Senior Students in Classroom Uniform',
    caption: 'Senior boys seated at classroom desks in Gurukul uniform shirts and red ties.',
    altText: 'Senior students inside a classroom at Gurukul Central School Ghosi',
    categorySlug: 'classrooms',
    imageUrl: '/images/gurukul/classroom-senior-students-desks.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Principal’s Office, CCTV Monitoring & Students',
    caption: 'School leadership and uniformed senior scholars in the CCTV-monitored campus office.',
    altText: 'Gurukul Central School Principal office with CCTV surveillance monitor and students',
    categorySlug: 'classrooms',
    imageUrl: '/images/gurukul/classroom-faculty-students-group.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Senior Batch Mentorship Session',
    caption: 'Senior batch scholars gathered with school leadership during campus celebrations.',
    altText: 'Senior batch students with teachers inside Gurukul Central School',
    categorySlug: 'classrooms',
    imageUrl: '/images/gurukul/classroom-indoor-celebration.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Classroom Camaraderie — Senior Batch',
    caption: 'Senior scholars sharing a candid moment inside their classroom.',
    altText: 'Senior Gurukul Central School boys inside classroom',
    categorySlug: 'classrooms',
    imageUrl: '/images/gurukul/senior-boys-classroom-portrait.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Whole-School Morning Yoga & Pranayama',
    caption: 'Hundreds of uniformed students seated in disciplined rows across the campus field practicing morning yoga.',
    altText: 'Gurukul Central School students practicing morning yoga on the campus ground',
    categorySlug: 'sports-yoga',
    imageUrl: '/images/gurukul/morning-yoga-field-session.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Morning Assembly & Guided Wellness',
    caption: 'Educator addressing the entire school from the podium during morning yoga and assembly.',
    altText: 'Morning assembly and guided yoga from the campus podium at Gurukul Central School',
    categorySlug: 'sports-yoga',
    imageUrl: '/images/gurukul/morning-assembly-yoga-podium.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Sports Tournament & Tricolor Opening Parade',
    caption: 'Participating athletes and Gurukul students carrying the Indian tricolor on the sports ground.',
    altText: 'Inter-school sports tournament parade with Gurukul Central School students',
    categorySlug: 'sports-yoga',
    imageUrl: '/images/gurukul/playground-tricolor-parade.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Annual Day Stage — Official School Banner & Crest',
    caption: 'Faculty, guests, and students celebrating Annual Day under the motto "A New Star Of Milestone Education Horizon."',
    altText: 'Gurukul Central School Annual Day celebration stage with school crest and banner',
    categorySlug: 'annual-functions',
    imageUrl: '/images/gurukul/annual-day-stage-banner.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'National Day Tricolor Presentation',
    caption: 'Students wearing "GURUKUL (GHOSI)" sashes presenting the Indian flag alongside faculty and dignitaries.',
    altText: 'Gurukul Central School students holding Indian tricolor flag on National Day',
    categorySlug: 'annual-functions',
    imageUrl: '/images/gurukul/national-day-tricolor-students.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Traditional Cultural Performance — Lord Krishna Attire',
    caption: 'Primary student performing with flute and peacock-feather crown at the Annual Cultural Function.',
    altText: 'Young Gurukul Central School performer in traditional Krishna attire',
    categorySlug: 'annual-functions',
    imageUrl: '/images/gurukul/cultural-krishna-costume-performance.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Evening Cultural & Sports Felicitation',
    caption: 'Dignitaries honouring Gurukul Central School leadership with a memento trophy.',
    altText: 'Evening trophy presentation to Gurukul Central School leadership',
    categorySlug: 'annual-functions',
    imageUrl: '/images/gurukul/cultural-evening-trophy-stage.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Annual Sports & Cultural Awards Stage',
    caption: 'Presentation of championship trophies during the Ghosi celebration.',
    altText: 'Annual sports and cultural trophy presentation at Gurukul Central School',
    categorySlug: 'annual-functions',
    imageUrl: '/images/gurukul/annual-function-felicitation.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Faculty & Girl Scholars Trophy Celebration',
    caption: 'Female faculty and girl students celebrating trophy and medal achievements together.',
    altText: 'Female faculty and girl students of Gurukul Central School holding trophy',
    categorySlug: 'student-life',
    imageUrl: '/images/gurukul/female-faculty-students-trophy.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'National Day Civic Gathering with Bihar Police Officers',
    caption: 'Local police officials, community leaders, and uniformed Gurukul students at the National Day assembly.',
    altText: 'Bihar Police officers, faculty, and Gurukul students at National Day ceremony',
    categorySlug: 'student-life',
    imageUrl: '/images/gurukul/national-day-dignitaries-police.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Student Tricolor Tribute with Visiting Police Officers',
    caption: 'Young Gurukul student in tricolor sash alongside visiting police officers and school leadership.',
    altText: 'Young Gurukul student with Bihar Police officers and school leadership',
    categorySlug: 'student-life',
    imageUrl: '/images/gurukul/national-day-police-student-tribute.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Ceremonial Student Welcome Guard',
    caption: 'Uniformed girl students in "GURUKUL (GHOSI)" sashes welcoming dignitaries with marigold garlands.',
    altText: 'Gurukul Central School students in ceremonial sashes with marigold garlands',
    categorySlug: 'student-life',
    imageUrl: '/images/gurukul/ground-welcome-garland-lineup.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Community Engagement at Ghosi Regional Programme',
    caption: 'Gurukul students honouring visiting Chief Guests on stage in Ghosi, Jehanabad.',
    altText: 'Gurukul students honouring guests at Ghosi community event',
    categorySlug: 'student-life',
    imageUrl: '/images/gurukul/community-welcome-garland-stage.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Hindustan Gurukul Award Shield — SP Office, Jehanabad',
    caption: 'School Principal and senior teacher receiving the LIC Hindustan Olympiad shield from SP Meenu Kumari, IPS.',
    altText: 'Gurukul Central School Principal receiving Hindustan Olympiad award from SP Meenu Kumari IPS',
    categorySlug: 'awards-honours',
    imageUrl: '/images/gurukul/principal-olympiad-shield-sp.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Swachh Vidyalaya Puraskar Presentation by DM Jehanabad',
    caption: 'District Magistrate presenting the 5-Star Swachh Vidyalaya Puraskar 2021–22 certificate to Gurukul leadership.',
    altText: 'District Magistrate presenting Swachh Vidyalaya Puraskar to Gurukul Central School leadership',
    categorySlug: 'awards-honours',
    imageUrl: '/images/gurukul/principal-swachh-vidyalaya-dm.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Hindustan Olympiad Achievers & Faculty at SP Office',
    caption: 'Gurukul scholars and leadership felicitated by SP Meenu Kumari, IPS in Jehanabad.',
    altText: 'Gurukul Central School Hindustan Olympiad achievers at SP Office Jehanabad',
    categorySlug: 'awards-honours',
    imageUrl: '/images/gurukul/olympiad-sp-office-felicitation.jpg',
    sourceNote: 'Official Facebook Page (@mukesh6204)',
  },
  {
    title: 'Girl Scholar Honoured at Hindustan Olympiad',
    caption: 'Senior Gurukul student receiving her Hindustan Olympiad certificate from SP Meenu Kumari, IPS.',
    altText: 'Gurukul Central School girl student receiving Hindustan Olympiad certificate',
    categorySlug: 'awards-honours',
    imageUrl: '/images/gurukul/olympiad-girl-student-award.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Junior Scholar Honoured at Hindustan Olympiad',
    caption: 'Young Gurukul scholar receiving his Hindustan Olympiad certificate in Jehanabad.',
    altText: 'Young Gurukul Central School scholar receiving Hindustan Olympiad certificate',
    categorySlug: 'awards-honours',
    imageUrl: '/images/gurukul/olympiad-junior-student-award.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Swachh Vidyalaya Puraskar 2021–22 Certificate (5-Star, 92%)',
    caption: 'Ministry of Education District Level Award in Operation & Maintenance (UDISE+ 10330202010).',
    altText: 'Official Swachh Vidyalaya Puraskar 2021-22 5-Star certificate for Gurukul Central School',
    categorySlug: 'awards-honours',
    imageUrl: '/images/gurukul/award-swachh-vidyalaya-certificate-1.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Swachh Vidyalaya Puraskar 2021–22 — Second Category Award',
    caption: 'District-level 5-Star recognition for campus cleanliness, sanitation, and safe water.',
    altText: 'Second Swachh Vidyalaya Puraskar 2021-22 certificate for Gurukul Central School',
    categorySlug: 'awards-honours',
    imageUrl: '/images/gurukul/award-swachh-vidyalaya-certificate-2.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Local Print Media Feature — Swachh Vidyalaya Honour',
    caption: 'Jehanabad Hindi newspaper coverage highlighting Gurukul Central School among the district’s honoured schools.',
    altText: 'Newspaper clipping covering Gurukul Central School Swachh Vidyalaya Puraskar award',
    categorySlug: 'awards-honours',
    imageUrl: '/images/gurukul/press-coverage-swachh-vidyalaya.webp',
    sourceNote: 'Official Google Business Profile — Gurukul Central School, Ghosi',
  },
  {
    title: 'Hindustan Olympiad 2021 — District Topper Certificate (1st Position)',
    caption: 'Amresh Kumar (Standard 10, Gurukul Central School) securing 1st Position in Jehanabad District.',
    altText: 'Hindustan Olympiad 2021 1st Position District Topper Certificate for Amresh Kumar of Gurukul Central School',
    categorySlug: 'awards-honours',
    imageUrl: '/images/gurukul/award-hindustan-olympiad-topper.jpg',
    sourceNote: 'Official Facebook Page (@mukesh6204)',
  },
];

export const DEFAULT_SITE_CONTENT_PAYLOAD = {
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
    verificationStatus: 'verified',
    quote:
      'True education pairs quiet daily discipline with joyful curiosity—shaping young learners who stand with dignity in both scholarship and service.',
    message:
      'Since our founding on 4 September 2009 along Ghosi Dhampur Road, Gurukul Central School has remained dedicated to bringing structured, attentive English-medium education to the children of Ghosi and Jehanabad.\n\nWhether in morning yoga and assembly on our campus ground, focused classroom instruction, cultural programmes, or district academic competitions like the Hindustan Olympiad, every child is guided to build character alongside competence. Our 5-Star Swachh Vidyalaya Puraskar recognition from the Ministry of Education reflects our daily care for campus cleanliness, safe drinking water, and student wellbeing.',
    signatureText: '',
  },
  contact: {
    address: 'SH71, Ghoshi / Khopura, Ghosi Dhampur Road, Jehanabad, Bihar 804406, India',
    phone: '+91 95043 42464 (Google Profile) · +91 95043 42484 (Office)',
    email: 'muk62041@gmail.com',
    officeHours: 'Monday – Saturday, 7:30 AM – 2:30 PM (Closed Sunday)',
    mapEmbedNote: 'SH71, Ghoshi / Khopura, Ghosi Dhampur Road, Jehanabad, Bihar 804406',
  },
  social: {
    facebook: 'https://www.facebook.com/mukesh6204/',
    instagram: 'https://www.instagram.com/guru_kul2009/',
    googleProfile: 'https://share.google/CAsspkji0Hd2WwjYr',
    schoolDirectory: 'https://schools.org.in/jehanabad/10330202010/gurukul-central-school.html',
  },
  mediaOverrides: {},
};

export async function ensureSeedData(): Promise<void> {
  // 1. Ensure default super_admin user exists
  const existingAdmin = await dataStore.findOne('AdminUsers', { email: env.adminEmail.toLowerCase() });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(env.adminPassword, 12);
    await dataStore.create('AdminUsers', {
      email: env.adminEmail.toLowerCase(),
      passwordHash,
      name: env.adminName,
      role: 'super_admin',
      active: true,
    });
    console.info(`[Seed] Initial super_admin provisioned: ${env.adminEmail}`);
  }

  // 2. Ensure gallery categories exist
  const catCount = await dataStore.count('GalleryCategories');
  if (catCount === 0) {
    for (const category of DEFAULT_GALLERY_CATEGORIES) {
      await dataStore.create('GalleryCategories', category);
    }
  }

  // 3. Ensure all 29 verified local photographs are seeded in GalleryImages
  const imgCount = await dataStore.count('GalleryImages');
  if (imgCount === 0) {
    for (let i = 0; i < VERIFIED_GALLERY_IMAGES.length; i++) {
      const img = VERIFIED_GALLERY_IMAGES[i];
      await dataStore.create('GalleryImages', {
        ...img,
        storage: 'local',
        verificationStatus: 'verified',
        permissionStatus: 'authorized',
        published: true,
        displayOrder: i + 1,
        uploadedBy: 'system-verified-archive',
      });
    }
    console.info(`[Seed] Seeded ${VERIFIED_GALLERY_IMAGES.length} verified school gallery photographs.`);
  }

  // 4. Ensure default site content document exists
  const existingSiteContent = await dataStore.findOne('Pages', { key: 'site_content' });
  if (!existingSiteContent) {
    await dataStore.upsertByField('Pages', 'key', 'site_content', {
      data: DEFAULT_SITE_CONTENT_PAYLOAD,
      updatedBy: 'system-seed',
    });
  }

  // 5. Ensure authentic institutional notices exist
  const noticeCount = await dataStore.count('Notices');
  if (noticeCount === 0) {
    await dataStore.create('Notices', {
      title: 'Online Admission Enquiry Open for Upcoming Academic Session',
      summary:
        'Parents and guardians in Ghosi and Jehanabad may submit an Admission Enquiry online or visit the campus office on SH71, Ghosi Dhampur Road (Mon–Sat, 7:30 AM – 2:30 PM).',
      content:
        'Families seeking English-medium admission at Gurukul Central School, Ghosi may submit an online Admission Enquiry via this portal to receive a reference code, or contact the campus office directly (+91 95043 42464 / +91 95043 42484) during working hours (Monday to Saturday, 7:30 AM – 2:30 PM). Campus visits and document verification are conducted in person at the school office.',
      category: 'admissions',
      priority: 'important',
      status: 'published',
      publishAt: new Date().toISOString(),
      createdBy: 'system-seed',
    });

    await dataStore.create('Notices', {
      title: 'School Timings & Office Hours — Monday to Saturday',
      summary:
        'Standard working hours for Gurukul Central School, Ghosi are 7:30 AM to 2:30 PM, Monday through Saturday (Closed Sunday).',
      content:
        'Parents visiting for admissions enquiries, fee guidance, or teacher interaction are requested to visit during working school hours (7:30 AM – 2:30 PM, Monday to Saturday) along SH71, Ghoshi / Khopura, Ghosi Dhampur Road, Jehanabad – 804406.',
      category: 'general',
      priority: 'normal',
      status: 'published',
      publishAt: new Date(Date.now() - 86400000 * 3).toISOString(),
      createdBy: 'system-seed',
    });

    await dataStore.create('Notices', {
      title: 'Campus Health, Safe Water & Swachh Vidyalaya Standards',
      summary:
        'Gurukul Central School maintains 5-Star Swachh Vidyalaya standards (92% district rating, 100% safe water score) across campus facilities.',
      content:
        'Following our Ministry of Education Swachh Vidyalaya Puraskar 5-Star District Award, Gurukul Central School continues to prioritize clean drinking water, hygienic washrooms, daily morning yoga, and CCTV-monitored campus safety for all students.',
      category: 'academic',
      priority: 'normal',
      status: 'published',
      publishAt: new Date(Date.now() - 86400000 * 6).toISOString(),
      createdBy: 'system-seed',
    });
  }

  // 6. Ensure authentic verified News & Events exist (each with a real verified cover photo!)
  const eventCount = await dataStore.count('Events');
  if (eventCount === 0) {
    await dataStore.create('Events', {
      slug: 'swachh-vidyalaya-puraskar-5-star-district-award',
      title: 'Gurukul Central School Honoured with 5-Star Swachh Vidyalaya Puraskar (92%)',
      excerpt:
        'Ministry of Education, Government of India recognised Gurukul Central School, Ghosi (UDISE+ 10330202010) with the District Level 5-Star Award presented by DM Jehanabad.',
      body:
        'Gurukul Central School, Ghosi has been honoured with the prestigious Swachh Vidyalaya Puraskar 2021–22 District Level Award by the Department of School Education & Literacy, Ministry of Education, Government of India.\n\nSelected among the top 12 schools across Jehanabad District and felicitated by District Magistrate Richi Pandey, the school earned an overall 5-Star Rating (92%) in Operation & Maintenance, including 100% scores in Safe Water and COVID-19 Preparedness, 95% in Operation & Maintenance, and 92% in Handwashing with Soap.\n\nThe recognition—also featured in Jehanabad regional print media—reflects the shared daily commitment of our teachers, staff, and students to a clean, healthy, and welcoming campus environment.',
      eventDate: '2022-06-30T05:30:00.000Z',
      location: 'District Collectorate Auditorium, Jehanabad',
      category: 'academic',
      coverImageUrl: '/images/gurukul/principal-swachh-vidyalaya-dm.webp',
      coverImageAlt: 'Gurukul Central School leadership receiving Swachh Vidyalaya Puraskar from DM Jehanabad',
      status: 'published',
      featured: true,
      createdBy: 'system-seed',
    });

    await dataStore.create('Events', {
      slug: 'hindustan-olympiad-district-topper-sp-jehanabad-felicitation',
      title: 'Hindustan Olympiad District Topper & Felicitation by SP Meenu Kumari, IPS',
      excerpt:
        'Amresh Kumar (Class 10) secured 1st Position in Jehanabad District in Hindustan Olympiad 2021; Gurukul scholars and leadership received honours at the SP Office, Jehanabad.',
      body:
        'In a proud milestone for Ghosi and Jehanabad, Gurukul Central School scholars earned district-level distinction in the Hindustan Olympiad powered by Hindustan Times. Amresh Kumar of Standard 10 achieved 1st Position (District Topper) across Jehanabad District.\n\nSchool leadership, senior faculty, and participating Gurukul scholars wearing ceremonial "GURUKUL (GHOSI)" sashes were personally felicitated at the Office of the Superintendent of Police, Jehanabad by SP Meenu Kumari, IPS, who presented the LIC Hindustan Olympiad — Hindustan Gurukul Award shield to the institution alongside student certificates of excellence.',
      eventDate: '2021-03-24T05:30:00.000Z',
      location: 'Office of the Superintendent of Police, Jehanabad',
      category: 'academic',
      coverImageUrl: '/images/gurukul/olympiad-sp-office-felicitation.jpg',
      coverImageAlt: 'Gurukul Central School Hindustan Olympiad achievers felicitated by SP Meenu Kumari IPS',
      status: 'published',
      featured: true,
      createdBy: 'system-seed',
    });

    await dataStore.create('Events', {
      slug: 'annual-day-celebration-milestone-education-horizon',
      title: 'Annual Day Celebration — Cultural Performances & Student Felicitation',
      excerpt:
        'Students, teachers, parents, and community guests gathered on the decorated campus stage under the school banner: "A New Star Of Milestone Education Horizon."',
      body:
        'Gurukul Central School’s Annual Day brings together the entire school community—students from Pre-Primary to senior classes, faculty members, parents, and local dignitaries—to celebrate a year of academic growth and artistic expression.\n\nFrom traditional cultural performances and musical recitations by our youngest learners to stage awards and leadership addresses, Annual Day embodies the warmth, confidence, and discipline of student life at Gurukul.',
      eventDate: '2024-02-15T05:30:00.000Z',
      location: 'Gurukul Central School Campus, SH71, Ghosi',
      category: 'cultural',
      coverImageUrl: '/images/gurukul/annual-day-stage-banner.webp',
      coverImageAlt: 'Gurukul Central School Annual Day celebration stage with school crest and banner',
      status: 'published',
      featured: false,
      createdBy: 'system-seed',
    });

    await dataStore.create('Events', {
      slug: 'morning-yoga-wellness-and-inter-school-sports-spirit',
      title: 'Whole-School Morning Yoga & Outdoor Sports Spirit in Ghosi',
      excerpt:
        'Daily morning yoga and pranayama across our spacious campus field complement inter-school sports parades and physical education.',
      body:
        'At Gurukul Central School, physical vitality and mental stillness go hand in hand with classroom study. Hundreds of students gather across the open campus ground in crisp uniforms for guided morning yoga, breathing exercises, and structured assemblies.\n\nOur spacious ground also hosts patriotic parades and community sporting events, cultivating teamwork, stamina, and fair play among students from Ghosi and neighbouring villages.',
      eventDate: '2024-06-21T05:30:00.000Z',
      location: 'Gurukul Central School Campus Ground, Ghosi',
      category: 'sports',
      coverImageUrl: '/images/gurukul/morning-yoga-field-session.webp',
      coverImageAlt: 'Hundreds of Gurukul Central School students practicing morning yoga on the campus ground',
      status: 'published',
      featured: false,
      createdBy: 'system-seed',
    });
  }
}
