import { ArrowRight } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { PageHero } from '../components/layout/PageHero';
import { SEOHead } from '../components/ui/SEOHead';
import { HeritageImage } from '../components/ui/HeritageImage';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { Button } from '../components/ui/Button';

const LIFE_PILLARS = [
  {
    title: 'Annual Functions & Traditional Cultural Stage',
    assetKey: 'culturalKrishnaPerformance' as const,
    description:
      'Festive Annual Day celebrations showcasing music, traditional drama, recitations, and artistic confidence from Pre-Primary through senior grades.',
  },
  {
    title: 'Morning Yoga, Sports & Outdoor Athletics',
    assetKey: 'playgroundSportsParade' as const,
    description:
      'Daily ground-wide yoga and pranayama alongside inter-school football and athletic tournaments cultivating vitality and fair play.',
  },
  {
    title: 'National Days & Civic Responsibility',
    assetKey: 'nationalDayPoliceStudentTribute' as const,
    description:
      'Proud Independence Day and Republic Day ceremonies uniting students, local Bihar Police officers, community leaders, and teachers under the Indian tricolor.',
  },
  {
    title: 'Hospitality, Teamwork & Stage Honours',
    assetKey: 'culturalEveningTrophy' as const,
    description:
      'Ceremonial student welcome guards, regional tournaments in Ghosi, and evening trophy presentations nurturing leadership and poise.',
  },
];

export default function StudentLifePage() {
  return (
    <PageLayout>
      <SEOHead
        title="Student Life"
        description="Experience authentic student life at Gurukul Central School, Ghosi — Annual Day, cultural performances, morning yoga, sports parades, and community celebrations."
        path="/student-life"
      />

      <PageHero
        eyebrow="Campus Culture & Spirit"
        title="Student Life"
        description="Where academic rigour meets cultural pride, whole-school yoga, sporting energy, and civic fellowship in Ghosi, Jehanabad."
        breadcrumbs={[{ label: 'Student Life' }]}
        backgroundAsset="annualFunctionFelicitation"
        backgroundPosition="top"
      />

      <section className="section-spacing bg-white">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Vibrant Everyday Traditions"
            title="Life Beyond the Classroom at Gurukul"
            subtitle="Every photograph below captures real Gurukul Central School students participating in sports, cultural festivals, and community honours."
          />

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {LIFE_PILLARS.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.06}>
                <article className="h-full border border-[#E5E1D8] bg-[#FAF9F5] overflow-hidden flex flex-col">
                  <HeritageImage
                    assetKey={pillar.assetKey}
                    aspect="16/10"
                    objectPosition="top"
                    framed
                    showCaption={false}
                  />
                  <div className="p-7 flex-1">
                    <span className="eyebrow">0{i + 1}</span>
                    <h3 className="mt-2 font-editorial text-2xl font-medium text-[#14243A]">
                      {pillar.title}
                    </h3>
                    <div className="my-3.5 h-px w-10 bg-[#B89A60]" />
                    <p className="text-sm leading-relaxed text-[#5C646E]">{pillar.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Additional Photo Triptych */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <HeritageImage
              assetKey="communityWelcomeStage"
              aspect="4/3"
              objectPosition="top"
              caption="Students honouring Chief Guests at regional programme in Ghosi."
            />
            <HeritageImage
              assetKey="femaleFacultyStudentsTrophy"
              aspect="4/3"
              objectPosition="top"
              caption="Faculty and girl scholars celebrating trophy and medal victories."
            />
            <HeritageImage
              assetKey="groundWelcomeLineup"
              aspect="4/3"
              objectPosition="top"
              caption="Ceremonial student welcome guard in 'GURUKUL (GHOSI)' sashes."
            />
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Button to="/gallery" variant="primary">
              Open Complete 29-Photo Gallery <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/news" variant="secondary">
              School News &amp; Events
            </Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
