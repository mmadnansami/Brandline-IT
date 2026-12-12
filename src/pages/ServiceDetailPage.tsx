import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { PROCESS_STEPS } from '../content/defaultContent';
import { BrandImage } from '../components/BrandImage';
import { SeoHead } from '../components/SeoHead';

interface ServiceDetailPageProps {
  slug: string;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ slug }) => {
  const { services, projects, faqs } = useCms();
  const service = services.find((s) => s.slug === slug) ?? services[0];

  const relatedProjects = projects.filter((p) => p.category === service.title).slice(0, 2);
  const serviceFaqs = faqs.slice(0, 4);

  return (
    <>
      <SeoHead
        title={`${service.title} — Brandline IT`}
        description={service.shortDescription}
        canonicalPath={`/services/${service.slug}`}
      />

      {/* Service Hero */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#160535] text-balance">
              {service.title}
            </h1>
            <p className="text-base sm:text-lg text-[#433262] leading-relaxed">
              {service.shortDescription}
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to={`/get-a-quote?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg brand-gradient text-sm font-semibold text-white shadow-md shadow-[#3B126B]/20 hover:brightness-110 transition-all"
              >
                <span>Get a Quote for {service.title}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#642D92]/35 bg-[#F7F3FF] text-sm font-semibold text-[#3B126B] hover:bg-[#EDE4FF] transition-colors"
              >
                View Packages
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] rounded-2xl overflow-hidden border border-[#642D92]/20 bg-[#F7F3FF] shadow-lg shadow-[#3B126B]/10">
              <BrandImage
                src={service.imageUrl}
                alt={service.title}
                eager
                className="w-full h-full object-cover"
                fallbackTitle={service.title}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service Overview & What We Offer */}
      <section className="py-20 bg-[#F7F3FF] border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#160535]">
              Strategic {service.title} Built Around Measurable Goals
            </h2>
            <p className="text-base text-[#433262] leading-relaxed">{service.overview}</p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-lg font-bold text-[#160535]">What We Offer</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.offerings.map((item) => (
                <div
                  key={item}
                  className="p-4 rounded-xl bg-white border border-[#642D92]/15 shadow-[0_1px_8px_rgba(59,18,107,0.04)] flex items-center gap-3"
                >
                  <span className="text-sm font-medium text-[#160535]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Features, Benefits, Deliverables */}
      <section className="py-20 bg-white border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="brand-surface rounded-2xl p-7 space-y-4">
            <h2 className="text-xl font-bold text-[#160535]">Key Features</h2>
            <ul className="space-y-3 text-sm text-[#433262]">
              {service.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#642D92] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="brand-surface rounded-2xl p-7 space-y-4">
            <h2 className="text-xl font-bold text-[#160535]">Business Benefits</h2>
            <ul className="space-y-3 text-sm text-[#433262]">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#642D92] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="brand-surface rounded-2xl p-7 space-y-4">
            <h2 className="text-xl font-bold text-[#160535]">Deliverables</h2>
            <ul className="space-y-3 text-sm text-[#433262]">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#642D92] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Working Process */}
      <section className="py-20 bg-[#F7F3FF] border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#160535]">
              Our {service.title} Process
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.id}
                className="p-6 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_10px_rgba(59,18,107,0.04)] space-y-2"
              >
                <h3 className="text-base font-bold text-[#160535]">{step.title}</h3>
                <p className="text-sm text-[#433262]">{step.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-20 bg-white border-b border-[#642D92]/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#160535]">Related Showcases</h2>
              <Link to="/portfolio" className="text-sm font-semibold text-[#642D92] hover:text-[#3B126B]">
                All Projects
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProjects.map((proj) => (
                <Link
                  key={proj.id}
                  to={`/portfolio/${proj.slug}`}
                  className="brand-surface rounded-2xl overflow-hidden group hover:border-[#642D92]/40 transition-colors"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-[#F7F3FF]">
                    <BrandImage
                      src={proj.thumbnailUrl}
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform"
                      fallbackTitle={proj.title}
                    />
                  </div>
                  <div className="p-6 space-y-2">
                    <p className="text-xs font-medium text-[#642D92]">
                      {proj.category} · {proj.isSampleTemplate ? 'Studio Showcase' : proj.clientLabel}
                    </p>
                    <h3 className="text-lg font-bold text-[#160535]">{proj.title}</h3>
                    <p className="text-sm text-[#433262]">{proj.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs & Get a Quote CTA */}
      <section className="py-20 bg-[#F7F3FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl font-bold text-[#160535]">Service Questions</h2>
            <div className="space-y-3">
              {serviceFaqs.map((faq) => (
                <div key={faq.id} className="p-5 rounded-xl bg-white border border-[#642D92]/15 space-y-2">
                  <h3 className="text-sm font-semibold text-[#160535]">{faq.question}</h3>
                  <p className="text-sm text-[#433262]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-8 rounded-2xl bg-white border border-[#642D92]/25 shadow-md shadow-[#3B126B]/5 space-y-4">
            <h2 className="text-2xl font-bold text-[#160535]">
              Ready to Scope Your {service.title} Project?
            </h2>
            <p className="text-sm text-[#433262] leading-relaxed">
              Share your requirements and receive a structured proposal covering deliverables,
              timelines, and package options.
            </p>
            <Link
              to={`/get-a-quote?service=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg brand-gradient text-sm font-semibold text-white shadow-md shadow-[#3B126B]/20 hover:brightness-110 transition-all"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
