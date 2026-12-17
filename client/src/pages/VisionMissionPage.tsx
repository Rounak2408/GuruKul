import { ArrowRight } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { PageHero } from '../components/layout/PageHero';
import { SEOHead } from '../components/ui/SEOHead';
import { HeritageImage } from '../components/ui/HeritageImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';

const CORE_VALUES = [
  {
    numeral: '01',
    title: 'Excellence in Scholarship',
    body: 'Cultivating fluent English reading, clear writing, logical mathematics, and analytical curiosity—reflected in our students’ district-level Olympiad honours.',
  },
  {
    numeral: '02',
    title: 'Daily Discipline & Wellness',
    body: 'Ground-wide morning yoga, pranayama, punctuality, uniform pride, and clean campus habits recognised with a 5-Star Swachh Vidyalaya Puraskar.',
  },
  {
    numeral: '03',
    title: 'Inclusive Co-Education',
    body: 'Providing a safe, CCTV-supervised, encouraging learning environment where girls and boys achieve equally in classrooms, cultural programmes, and competitions.',
  },
  {
    numeral: '04',
    title: 'Skill Development & Civic Pride',
    body: 'Preparing rural and semi-urban youth of Ghosi and Jehanabad with stage poise, community service values, and confidence for the wider world.',
  },
];

export default function VisionMissionPage() {
  return (
    <PageLayout>
      <SEOHead
        title="Vision & Mission"
        description="The motto, educational vision, mission, and core institutional pillars of Gurukul Central School, Ghosi, Jehanabad, Bihar."
        path="/about/vision-mission"
      />

      <PageHero
        eyebrow="Philosophy & Purpose"
        title="Vision & Mission"
        description="A New Star Of Milestone Education Horizon — guided by Excellence, Discipline, and Skill Development."
        breadcrumbs={[
          { label: 'About', to: '/about' },
          { label: 'Vision & Mission' },
        ]}
        backgroundAsset="nationalDayPoliceStudentTribute"
        backgroundPosition="top"
      />

      <section className="section-spacing bg-white">
        <div className="container-editorial grid gap-8 lg:grid-cols-2">
          <Reveal className="border border-[#E5E1D8] border-t-2 border-t-[#B89A60] bg-[#F7F5EF] p-9 sm:p-11">
            <p className="eyebrow">Our Vision</p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-medium text-[#14243A]">
              Nurturing Thoughtful, Self-Reliant Citizens
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#252B32]">
              To stand as Jehanabad’s most trusted centre of English-medium schooling—recognised for
              quiet academic rigour, healthy mind-and-body routines, campus cleanliness, and the
              steady formation of capable, ethical young leaders.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="border border-[#E5E1D8] border-t-2 border-t-[#14243A] bg-white p-9 sm:p-11">
            <p className="eyebrow">Our Mission</p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl font-medium text-[#14243A]">
              Daily Consistency in Teaching and Care
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#5C646E]">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B89A60]" />
                <span>Deliver attentive English-medium instruction grounded in strong literacy, numeracy, and conceptual clarity.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B89A60]" />
                <span>Pair academic growth with morning yoga, sports, cultural heritage, and patriotic civic participation.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B89A60]" />
                <span>Maintain transparent, welcoming partnerships with families across Ghosi and Jehanabad.</span>
              </li>
            </ul>
          </Reveal>
        </div>

        {/* Authentic Visual Proof of Philosophy in Action */}
        <div className="container-editorial mt-14 grid gap-6 md:grid-cols-2">
          <Reveal>
            <HeritageImage
              assetKey="morningAssemblyPodium"
              aspect="16/10"
              framed
              caption="Discipline in Practice: Whole-school morning assembly and yoga guidance across the campus ground."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <HeritageImage
              assetKey="femaleFacultyStudentsTrophy"
              aspect="16/10"
              objectPosition="top"
              framed
              caption="Empowerment & Achievement: Gurukul female faculty and girl scholars celebrating trophy honours."
            />
          </Reveal>
        </div>
      </section>

      <section className="section-spacing bg-[#F7F5EF] border-t border-[#E5E1D8]">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Foundational Pillars"
            title="Core Institutional Values"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {CORE_VALUES.map((val, i) => (
              <Reveal key={val.numeral} delay={i * 0.06}>
                <div className="h-full border border-[#DCD5C5] bg-white p-8">
                  <span className="font-editorial text-3xl font-semibold text-[#B89A60]">
                    {val.numeral}
                  </span>
                  <h3 className="mt-3 font-editorial text-2xl font-medium text-[#14243A]">
                    {val.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C646E]">{val.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Button to="/about/principals-desk" variant="primary">
              Principal&apos;s Desk <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/academics" variant="secondary">
              Explore Academics
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
