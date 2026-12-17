import { ArrowRight, MapPin } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { PageHero } from '../components/layout/PageHero';
import { SEOHead } from '../components/ui/SEOHead';
import { HeritageImage } from '../components/ui/HeritageImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';
import { SCHOOL_IDENTITY } from '../data/schoolIdentity';

export default function CampusPage() {
  return (
    <PageLayout>
      <SEOHead
        title="Campus Overview"
        description="Explore the real campus building, morning assembly grounds, and expansion masterplan of Gurukul Central School along SH71, Ghosi, Jehanabad, Bihar 804406."
        path="/campus"
      />

      <PageHero
        eyebrow="SH71 · Ghosi, Jehanabad"
        title="Campus Overview"
        description="Surrounded by open green fields along State Highway 71, Gurukul Central School provides sunlit classrooms, expansive assembly grounds, and a safe, 5-star hygiene environment."
        breadcrumbs={[{ label: 'Campus' }]}
        backgroundAsset="campusMasterplan"
      />

      <section className="section-spacing bg-white">
        <div className="container-editorial grid gap-12 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-7">
            <HeritageImage
              assetKey="campusBuildingExpansion"
              aspect="4/3"
              objectPosition="top"
              framed
              caption="Standing green-and-white campus block amid open fields along SH71 & multi-story expansion vision."
            />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 space-y-5">
            <SectionHeading
              eyebrow="Setting & Accessibility"
              title="A Grounded Campus Built for Everyday Focus"
            />
            <p className="text-base leading-relaxed text-[#252B32]">
              Located directly along State Highway 71 (Ghosi Dhampur Road) in Ghoshi / Khopura,
              Jehanabad, the school is easily accessible for families from Ghosi block and
              surrounding villages.
            </p>
            <p className="text-sm leading-relaxed text-[#5C646E]">
              Our standing multi-story private building is complemented by an expansive open ground
              used daily for whole-school morning yoga, national flag ceremonies, and sports, along
              with a 3,900+ book library and active CCTV campus monitoring.
            </p>
            <div className="flex items-start gap-2.5 border-t border-[#E5E1D8] pt-4 text-xs text-[#5C646E]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8F733D]" />
              <span>{SCHOOL_IDENTITY.address.full}</span>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Button to="/campus/facilities" variant="primary">
                Inspect Facilities <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/gallery/campus" variant="secondary">
                Campus Gallery
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-spacing bg-[#F7F5EF] border-t border-[#E5E1D8]">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Visual Campus Tour"
            title="Campus Architecture, Grounds & Administration"
          />
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <HeritageImage
              assetKey="heroCampusMain"
              aspect="4/3"
              framed
              caption="Students & teachers in front of the main campus facade, Ghosi."
            />
            <HeritageImage
              assetKey="morningYogaField"
              aspect="4/3"
              framed
              caption="Expansive open school ground during whole-school morning yoga."
            />
            <HeritageImage
              assetKey="principalOfficeCctvStudents"
              aspect="4/3"
              objectPosition="top"
              framed
              caption="CCTV-monitored school administration & welcoming campus office."
            />
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
