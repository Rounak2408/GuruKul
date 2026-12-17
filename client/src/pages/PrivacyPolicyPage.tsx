import { PageLayout } from '../components/layout/PageLayout';
import { PageHero } from '../components/layout/PageHero';
import { SEOHead } from '../components/ui/SEOHead';
import { SCHOOL_IDENTITY } from '../data/schoolIdentity';

export default function PrivacyPolicyPage() {
  return (
    <PageLayout>
      <SEOHead
        title="Privacy Policy"
        description="Data stewardship, parent enquiry privacy, and institutional data protection principles of Gurukul Central School, Ghosi, Jehanabad, Bihar."
        path="/privacy-policy"
      />

      <PageHero
        eyebrow="Governance & Data Stewardship"
        title="Privacy Policy"
        description="How Gurukul Central School handles parent enquiries, contact messages, and student photography responsibly."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
        backgroundAsset="campusMasterplan"
      />

      <section className="section-spacing bg-white">
        <div className="container-editorial max-w-3xl space-y-8 text-sm leading-relaxed text-[#5C646E]">
          <div>
            <h2 className="font-editorial text-3xl font-medium text-[#14243A]">
              1. Information We Collect
            </h2>
            <p className="mt-3">
              When parents, guardians, or visitors submit an Admission Enquiry or Contact Message on
              the official portal of {SCHOOL_IDENTITY.officialName}, we collect only the minimal
              information necessary to respond: parent/guardian name, telephone number, email
              address, prospective student name, applying class, and the accompanying message. We do
              not solicit Aadhaar numbers, financial account details, or sensitive medical records
              through public web forms.
            </p>
          </div>

          <div>
            <h2 className="font-editorial text-3xl font-medium text-[#14243A]">
              2. Purpose &amp; Access Controls
            </h2>
            <p className="mt-3">
              Submitted enquiries and messages are accessed exclusively by authorised school
              administrators for admissions communication and parent assistance. Administrative
              actions are protected by role-based access controls and logged for institutional
              accountability. We never sell, rent, or trade family contact data to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-editorial text-3xl font-medium text-[#14243A]">
              3. Student Photography &amp; Authenticity
            </h2>
            <p className="mt-3">
              Photographs published on this website are restricted to authentic campus and school
              activity images sourced from {SCHOOL_IDENTITY.officialName}&apos;s official channels.
              Parents or guardians who wish to request removal of a specific student photograph from
              the online gallery may contact the school office directly.
            </p>
          </div>

          <div>
            <h2 className="font-editorial text-3xl font-medium text-[#14243A]">
              4. Retention &amp; Deletion Requests
            </h2>
            <p className="mt-3">
              Admission enquiry records are retained only as long as required for the active
              admission cycle and statutory school administration. To request correction or removal
              of an enquiry record, please write to or visit the school office at{' '}
              {SCHOOL_IDENTITY.address.full}.
            </p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
