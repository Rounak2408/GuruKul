import { ArrowRight, CheckCircle2, Clock, FileText, MapPin } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { PageHero } from '../components/layout/PageHero';
import { SEOHead } from '../components/ui/SEOHead';
import { HeritageImage } from '../components/ui/HeritageImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { SCHOOL_IDENTITY } from '../data/schoolIdentity';

const STEPS = [
  {
    step: 'Step 01',
    title: 'Submit Online Admission Enquiry',
    detail:
      'Complete our concise Admission Enquiry form with parent/guardian contact details, prospective student name, and desired class. You will immediately receive a reference code.',
  },
  {
    step: 'Step 02',
    title: 'Campus Visit & Office Interaction',
    detail:
      'Visit Gurukul Central School on SH71, Ghosi Dhampur Road (Monday – Saturday, 7:30 AM – 2:30 PM) to inspect classrooms, meet leadership, and confirm current seat availability.',
  },
  {
    step: 'Step 03',
    title: 'Document Verification & Enrolment',
    detail:
      'Submit standard school-required documents directly at the campus office to complete registration in accordance with institutional norms.',
  },
];

export default function AdmissionsPage() {
  return (
    <PageLayout>
      <SEOHead
        title="Admissions"
        description="Admissions process, school timings, and online enquiry for Gurukul Central School, SH71, Ghosi, Jehanabad, Bihar."
        path="/admissions"
      />

      <PageHero
        eyebrow="Joining Gurukul"
        title="Admissions"
        description="Welcoming families across Ghosi and Jehanabad to a disciplined, 5-star hygiene English-medium learning community."
        breadcrumbs={[{ label: 'Admissions' }]}
        backgroundAsset="nationalDayTricolor"
        backgroundPosition="top"
      />

      <section className="section-spacing bg-white">
        <div className="container-editorial">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-8">
              <SectionHeading
                eyebrow="Admissions Pathway"
                title="Three Straightforward Steps"
                subtitle="Admissions are confirmed directly through our campus office following an in-person interaction and document verification."
              />

              <div className="space-y-5">
                {STEPS.map((s, idx) => (
                  <Reveal key={s.step} delay={idx * 0.08}>
                    <div className="border border-[#E5E1D8] bg-[#FAF9F5] p-7">
                      <span className="eyebrow">{s.step}</span>
                      <h3 className="mt-2 font-editorial text-2xl font-medium text-[#14243A]">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5C646E]">{s.detail}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div className="grid gap-5 sm:grid-cols-2 pt-2">
                <HeritageImage
                  assetKey="communityWelcomeStage"
                  aspect="4/3"
                  objectPosition="top"
                  framed
                  caption="Warm Gurukul student hospitality & community engagement in Ghosi."
                />
                <HeritageImage
                  assetKey="olympiadGirlAward"
                  aspect="4/3"
                  objectPosition="top"
                  framed
                  caption="District-level academic mentoring recognised across Jehanabad."
                />
              </div>
            </div>

            <Reveal delay={0.12} className="lg:col-span-5 space-y-6">
              <div className="border border-[#B89A60]/45 bg-[#14243A] p-8 text-[#F7F5EF]">
                <p className="eyebrow-light">Begin Today</p>
                <h3 className="mt-2 font-editorial text-3xl font-medium">
                  Register an Admission Enquiry
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F5EF]/80">
                  Register your ward&apos;s interest online to receive a unique reference number and
                  coordinate your campus tour with the school office.
                </p>
                <div className="mt-6">
                  <Button to="/admissions/enquiry" variant="gold" className="w-full">
                    Open Enquiry Form <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="border border-[#E5E1D8] bg-[#F7F5EF] p-7 space-y-4">
                <h3 className="font-editorial text-2xl font-medium text-[#14243A]">
                  Office Hours &amp; Parent Guidance
                </h3>
                <ul className="space-y-3 text-xs leading-relaxed text-[#5C646E]">
                  <li className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8F733D]" />
                    <span>Monday – Saturday, 7:30 AM – 2:30 PM (Closed Sunday)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8F733D]" />
                    <span>{SCHOOL_IDENTITY.recordedLevels.summary}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#8F733D]" />
                    <span>
                      Printed fee structure and document checklists are provided directly by the
                      campus office during visits.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8F733D]" />
                    <span>Campus Office: {SCHOOL_IDENTITY.address.full}</span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
