import { PageLayout } from '../components/layout/PageLayout';
import { PageHero } from '../components/layout/PageHero';
import { SEOHead } from '../components/ui/SEOHead';
import { HeritageImage } from '../components/ui/HeritageImage';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { useSiteContent } from '../context/SiteContentContext';

export default function PrincipalsDeskPage() {
  const { content } = useSiteContent();
  const pm = content.principalMessage;

  return (
    <PageLayout>
      <SEOHead
        title="Principal's Desk"
        description="Message from the Office of the Principal & Director of Gurukul Central School, Ghosi, Jehanabad, Bihar."
        path="/about/principals-desk"
      />

      <PageHero
        eyebrow="Institutional Leadership"
        title="From the Principal's Desk"
        description="Stewardship, discipline, and our enduring commitment to every student and family in Ghosi, Jehanabad."
        breadcrumbs={[
          { label: 'About', to: '/about' },
          { label: "Principal's Desk" },
        ]}
        backgroundAsset="principalOfficeCctvStudents"
        backgroundPosition="top"
      />

      <section className="section-spacing bg-white">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-5 space-y-5">
            <HeritageImage
              assetKey="principalOlympiadShield"
              aspect="4/3"
              objectPosition="top"
              framed
              caption="Principal & senior faculty receiving the LIC Hindustan Olympiad — Hindustan Gurukul Award shield from SP Meenu Kumari, IPS."
            />
            <HeritageImage
              assetKey="principalSwachhVidyalayaDm"
              aspect="4/3"
              objectPosition="top"
              caption="Receiving the Ministry of Education Swachh Vidyalaya Puraskar 2021–22 (5-Star, 92%) from District Magistrate, Jehanabad."
            />
            <div className="border border-[#E5E1D8] bg-[#F7F5EF] p-5">
              <p className="font-editorial text-xl font-semibold text-[#14243A]">{pm.name}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.15em] text-[#737B84]">
                {pm.designation}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <blockquote className="border-l-2 border-[#B89A60] pl-6 font-editorial text-2xl sm:text-3xl italic leading-snug text-[#14243A]">
              &ldquo;{pm.quote}&rdquo;
            </blockquote>

            <div className="mt-8 space-y-5 text-base leading-relaxed text-[#252B32] whitespace-pre-line">
              <p>{pm.message}</p>
            </div>

            <div className="mt-10">
              <HeritageImage
                assetKey="officeSeniorMentorship"
                aspect="16/9"
                objectPosition="top"
                framed
                caption="Mentoring senior scholars inside the Principal’s Office at Gurukul Central School, Ghosi."
              />
            </div>

            <div className="mt-8 border-t border-[#E5E1D8] pt-6">
              {pm.signatureText && (
                <p className="font-editorial text-3xl italic text-[#14243A] mb-2">
                  {pm.signatureText}
                </p>
              )}
              <p className="font-editorial text-xl font-semibold text-[#14243A]">{pm.name}</p>
              <p className="text-xs uppercase tracking-[0.16em] text-[#737B84] mt-0.5">
                {pm.designation}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/admissions/enquiry" variant="primary">
                Admission Enquiry
              </Button>
              <Button to="/contact" variant="secondary">
                Contact School Office
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </PageLayout>
  );
}
