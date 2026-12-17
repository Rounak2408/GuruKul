import { ShieldCheck } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { PageHero } from '../components/layout/PageHero';
import { SEOHead } from '../components/ui/SEOHead';
import { HeritageImage } from '../components/ui/HeritageImage';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';

const VERIFIED_FACILITIES = [
  {
    title: 'Instructional Classrooms & Private Academic Block',
    assetKey: 'seniorBoysClassroom' as const,
    status: 'Verified · Standing Multi-Story Private Building',
    description:
      'Well-ventilated instructional classrooms equipped with wooden desks for focused English-medium instruction from Pre-Primary through senior grades, supported by an ongoing multi-story expansion vision.',
  },
  {
    title: 'CCTV-Monitored Campus & Safe Administration',
    assetKey: 'principalOfficeCctvStudents' as const,
    status: 'Verified · Active Campus Surveillance',
    description:
      'Multi-camera CCTV monitoring directly overseen from the Principal’s Office ensures a secure, disciplined, and attentive environment for students throughout school hours (7:30 AM – 2:30 PM).',
  },
  {
    title: '5-Star Hygiene, Safe Water & 3,900+ Book Library',
    assetKey: 'swachhVidyalayaCert2' as const,
    status: 'Ministry of Education Swachh Vidyalaya Puraskar (92% · 5-Star)',
    description:
      'Independently assessed under the Government of India Swachh Vidyalaya Puraskar 2021–22 with 100% scores in Safe Water and COVID-19 Preparedness, 95% in Operation & Maintenance, and 92% in Handwashing—paired with a 3,900+ book school library recorded in UDISE+ 10330202010.',
  },
  {
    title: 'Spacious Morning Yoga, Assembly & Sports Ground',
    assetKey: 'morningAssemblyPodium' as const,
    status: 'Verified · Open Campus Ground',
    description:
      'A large open field accommodating hundreds of uniformed students for daily morning yoga, pranayama, patriotic flag ceremonies, and inter-school sports parades.',
  },
];

export default function FacilitiesPage() {
  return (
    <PageLayout>
      <SEOHead
        title="Campus Facilities"
        description="Verified facilities at Gurukul Central School, Ghosi, Jehanabad — classrooms, CCTV campus monitoring, 5-Star Swachh Vidyalaya water & hygiene, 3,900+ book library, and spacious yoga & sports ground."
        path="/campus/facilities"
      />

      <PageHero
        eyebrow="Campus Infrastructure"
        title="Verified Facilities"
        description="Documented campus facilities combining 5-star cleanliness standards, CCTV safety, a 3,900+ book library, and open playing fields."
        breadcrumbs={[
          { label: 'Campus', to: '/campus' },
          { label: 'Facilities' },
        ]}
        backgroundAsset="campusBuildingExpansion"
        backgroundPosition="top"
      />

      <section className="section-spacing bg-white">
        <div className="container-editorial">
          <div className="mb-12 flex items-start gap-3 border border-[#B89A60]/45 bg-[#F7F5EF] p-5 text-xs leading-relaxed text-[#5C646E]">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#8F733D]" aria-hidden="true" />
            <p>
              <strong className="text-[#14243A]">Verified Infrastructure Standards:</strong> Every
              facility highlighted below is independently documented through Gurukul Central
              School’s real photographs, UDISE+ record (10330202010), and Ministry of Education
              Swachh Vidyalaya Puraskar evaluation.
            </p>
          </div>

          <div className="space-y-16">
            {VERIFIED_FACILITIES.map((item, idx) => (
              <Reveal key={item.title}>
                <div
                  className={`grid items-center gap-10 lg:grid-cols-12 ${
                    idx % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                  }`}
                >
                  <div className="lg:col-span-6">
                    <HeritageImage
                      assetKey={item.assetKey}
                      aspect="16/10"
                      objectPosition="top"
                      framed
                      caption={item.title}
                    />
                  </div>
                  <div className="lg:col-span-6 space-y-4">
                    <span className="eyebrow">Facility 0{idx + 1}</span>
                    <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#14243A]">
                      {item.title}
                    </h2>
                    <div className="h-px w-14 bg-[#B89A60]" />
                    <p className="text-base leading-relaxed text-[#5C646E]">{item.description}</p>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8F733D]">
                      {item.status}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 border border-[#E5E1D8] bg-[#F7F5EF] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-editorial text-2xl font-medium text-[#14243A]">
                Inspect Our Campus in Person
              </h3>
              <p className="mt-1 text-sm text-[#5C646E]">
                Visit our campus along SH71, Ghosi Dhampur Road Monday to Saturday (7:30 AM – 2:30 PM).
              </p>
            </div>
            <Button to="/admissions/enquiry" variant="primary" className="shrink-0">
              Schedule a Visit
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
