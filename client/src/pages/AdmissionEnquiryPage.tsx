import { MapPin, ShieldCheck, Clock, Phone } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { PageHero } from '../components/layout/PageHero';
import { SEOHead } from '../components/ui/SEOHead';
import { HeritageImage } from '../components/ui/HeritageImage';
import { AdmissionEnquiryForm } from '../components/forms/AdmissionEnquiryForm';
import { useSiteContent } from '../context/SiteContentContext';

export default function AdmissionEnquiryPage() {
  const { content } = useSiteContent();

  return (
    <PageLayout>
      <SEOHead
        title="Admission Enquiry"
        description="Submit an official admission enquiry for Gurukul Central School, Ghosi, Jehanabad, Bihar."
        path="/admissions/enquiry"
      />

      <PageHero
        eyebrow="Admissions Desk"
        title="Admission Enquiry"
        description="Submit your ward's details below to initiate a conversation with the Gurukul Central School admissions office."
        breadcrumbs={[
          { label: 'Admissions', to: '/admissions' },
          { label: 'Admission Enquiry' },
        ]}
        backgroundAsset="groundWelcomeLineup"
        backgroundPosition="top"
      />

      <section className="section-spacing bg-[#F7F5EF]">
        <div className="container-editorial grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8">
            <AdmissionEnquiryForm />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <HeritageImage
              assetKey="campusBuildingExpansion"
              aspect="4/3"
              objectPosition="top"
              framed
              caption="Gurukul Central School, SH71, Ghosi Dhampur Road, Jehanabad."
            />

            <div className="border border-[#E5E1D8] bg-white p-7 space-y-4">
              <p className="eyebrow">Campus Office</p>
              <h3 className="font-editorial text-2xl font-medium text-[#14243A]">
                In-Person Assistance
              </h3>
              <div className="space-y-3 text-xs leading-relaxed text-[#5C646E]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8F733D]" />
                  <span>{content.contact.address}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8F733D]" />
                  <span>{content.contact.phone}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8F733D]" />
                  <span>{content.contact.officeHours}</span>
                </p>
              </div>
            </div>

            <div className="border border-[#E5E1D8] bg-white p-7 space-y-3">
              <div className="flex items-center gap-2 text-[#14243A]">
                <ShieldCheck className="h-4 w-4 text-[#8F733D]" />
                <h3 className="font-editorial text-xl font-semibold">Data Minimisation</h3>
              </div>
              <p className="text-xs leading-relaxed text-[#5C646E]">
                In keeping with student privacy principles, this online enquiry form requests only
                basic contact information and applying class. Sensitive documents are verified solely
                in person at the school office.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </PageLayout>
  );
}
