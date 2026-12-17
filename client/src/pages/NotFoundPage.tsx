import { PageLayout } from '../components/layout/PageLayout';
import { SEOHead } from '../components/ui/SEOHead';
import { Button } from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <PageLayout>
      <SEOHead
        title="Page Not Found"
        description="The requested page could not be located on the Gurukul Central School portal."
        noIndex
      />
      <section className="section-spacing bg-[#F7F5EF] text-center">
        <div className="container-editorial max-w-xl py-12">
          <p className="eyebrow">404 · Page Not Found</p>
          <h1 className="mt-3 font-editorial text-5xl font-medium text-[#14243A]">
            This Page Could Not Be Found
          </h1>
          <div className="mx-auto mt-5 h-px w-16 bg-[#B89A60]" />
          <p className="mt-5 text-sm leading-relaxed text-[#5C646E]">
            The link you followed may have moved or no longer exists. Return to the Gurukul Central
            School homepage or explore our admissions and notice board sections.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/" variant="primary">Return Home</Button>
            <Button to="/admissions/enquiry" variant="secondary">Admission Enquiry</Button>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
