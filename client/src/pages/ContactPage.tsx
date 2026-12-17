import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { PageHero } from '../components/layout/PageHero';
import { SEOHead } from '../components/ui/SEOHead';
import { HeritageImage } from '../components/ui/HeritageImage';
import { ContactForm } from '../components/forms/ContactForm';
import { useSiteContent } from '../context/SiteContentContext';

export default function ContactPage() {
  const { content } = useSiteContent();

  return (
    <PageLayout>
      <SEOHead
        title="Contact Us"
        description="Campus location, phone (+91 95043 42464), email (muk62041@gmail.com), office hours (Mon–Sat, 7:30 AM – 2:30 PM), and directions for Gurukul Central School, SH71, Ghosi, Jehanabad, Bihar 804406."
        path="/contact"
      />

      <PageHero
        eyebrow="Reach the Campus"
        title="Contact Gurukul Central School"
        description="Visit our campus along SH71, Ghoshi / Khopura, Ghosi Dhampur Road, Jehanabad, Bihar 804406 — Monday to Saturday, 7:30 AM – 2:30 PM."
        breadcrumbs={[{ label: 'Contact' }]}
        backgroundAsset="campusMasterplan"
      />

      <section className="section-spacing bg-[#F7F5EF]">
        <div className="container-editorial grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <HeritageImage
              assetKey="campusBuildingExpansion"
              aspect="16/10"
              objectPosition="top"
              framed
              caption="Gurukul Central School exterior along SH71, Ghosi Dhampur Road, Jehanabad."
            />

            <div className="border border-[#E5E1D8] bg-white p-8 space-y-6">
              <div>
                <p className="eyebrow">Verified Office Details</p>
                <h2 className="mt-2 font-editorial text-3xl font-medium text-[#14243A]">
                  School Administration
                </h2>
              </div>

              <div className="space-y-4 text-sm text-[#5C646E]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#8F733D]" />
                  <div>
                    <p className="font-semibold text-[#14243A]">Campus Address</p>
                    <p className="mt-0.5 leading-relaxed">{content.contact.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-1 h-4 w-4 shrink-0 text-[#8F733D]" />
                  <div>
                    <p className="font-semibold text-[#14243A]">Telephone</p>
                    <p className="mt-0.5">{content.contact.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-1 h-4 w-4 shrink-0 text-[#8F733D]" />
                  <div>
                    <p className="font-semibold text-[#14243A]">Email</p>
                    <a href={`mailto:${content.contact.email}`} className="mt-0.5 block hover:text-[#14243A] underline underline-offset-4">
                      {content.contact.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-[#8F733D]" />
                  <div>
                    <p className="font-semibold text-[#14243A]">School &amp; Office Hours</p>
                    <p className="mt-0.5">{content.contact.officeHours}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E5E1D8] pt-5 flex flex-wrap gap-3 text-xs">
                <a
                  href={content.social.googleProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#14243A] px-4 py-2 font-semibold uppercase tracking-[0.14em] text-[#14243A] hover:bg-[#14243A] hover:text-white transition-colors"
                >
                  Google Profile <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={content.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#D7D2C6] px-4 py-2 font-semibold uppercase tracking-[0.14em] text-[#5C646E] hover:border-[#14243A] hover:text-[#14243A]"
                >
                  Facebook <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <ContactForm />

            {/* Interactive Campus Map */}
            <div className="border border-[#E5E1D8] bg-white overflow-hidden">
              <div className="px-6 py-4 border-b border-[#E5E1D8] flex items-center justify-between">
                <p className="eyebrow">Campus Location Map · SH71, Ghosi, Jehanabad</p>
                <a
                  href={content.social.googleProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#14243A] hover:text-[#8F733D] inline-flex items-center gap-1"
                >
                  Open in Google Maps <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <iframe
                title="Gurukul Central School, Ghosi, Jehanabad Location Map"
                src="https://www.google.com/maps?q=Gurukul+Central+School,+SH71,+Ghoshi,+Khopura,+Bihar+804406&output=embed"
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
