import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { BrandImage } from '../components/BrandImage';
import { SeoHead } from '../components/SeoHead';

export const CaseStudiesPage: React.FC = () => {
  const { caseStudies } = useCms();

  return (
    <>
      <SeoHead
        title="Case Studies — Brandline IT"
        description="Examine Brandline IT case studies detailing project challenges, creative strategy, execution, and verified business outcomes."
        canonicalPath="/case-studies"
      />

      <section className="py-16 lg:py-24 bg-white border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#160535] max-w-3xl text-balance">
            Strategy, Execution &amp; Verified Outcomes
          </h1>
          <p className="text-base text-[#433262] max-w-2xl leading-relaxed">
            In-depth documentation of how Brandline IT solves business challenges across marketing,
            design, video, and web engineering.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#F7F3FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {caseStudies.map((cs) => (
            <article
              key={cs.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] overflow-hidden items-stretch"
            >
              <div className="lg:col-span-5 min-h-[240px]">
                <BrandImage
                  src={cs.thumbnailUrl}
                  alt={cs.title}
                  className="w-full h-full object-cover"
                  fallbackTitle={cs.title}
                />
              </div>
              <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#642D92] font-medium">
                    <span>{cs.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#635285] font-normal">{cs.clientIndustry}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-[#160535]">{cs.title}</h2>
                  <p className="text-sm sm:text-base text-[#433262] leading-relaxed">
                    {cs.overview}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#642D92]/12 flex items-center justify-between">
                  <span className="text-xs text-[#635285]">
                    {cs.isSampleTemplate ? 'Case Study Framework' : 'Verified Case Study'}
                  </span>
                  <Link
                    to={`/case-studies/${cs.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#642D92] hover:text-[#3B126B]"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};

export const CaseStudyDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { caseStudies } = useCms();
  const cs = caseStudies.find((item) => item.slug === slug);

  if (!cs) {
    return (
      <section className="py-24 bg-[#F7F3FF] text-center px-6">
        <SeoHead title="Case Study Not Found — Brandline IT" description="Case study unavailable." />
        <div className="max-w-lg mx-auto bg-white border border-[#642D92]/15 shadow-[0_2px_14px_rgba(59,18,107,0.05)] rounded-2xl p-8 space-y-4">
          <h1 className="text-2xl font-bold text-[#160535]">Case Study Not Found</h1>
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg brand-gradient text-sm font-semibold text-white"
          >
            Back to Case Studies
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <SeoHead
        title={`${cs.title} — Brandline IT Case Study`}
        description={cs.overview}
        canonicalPath={`/case-studies/${cs.slug}`}
      />

      <section className="py-14 lg:py-20 bg-white border-b border-[#642D92]/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#642D92] hover:text-[#3B126B]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Case Studies</span>
          </Link>
          <p className="text-xs font-semibold text-[#642D92]">
            {cs.category} · {cs.clientIndustry}
          </p>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#160535] text-balance">
            {cs.title}
          </h1>
          <p className="text-base sm:text-lg text-[#433262] leading-relaxed">{cs.overview}</p>
          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#642D92]/20 bg-[#F7F3FF]">
            <BrandImage
              src={cs.thumbnailUrl}
              alt={cs.title}
              eager
              className="w-full h-full object-cover"
              fallbackTitle={cs.title}
            />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F7F3FF]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] space-y-2">
              <h2 className="text-lg font-bold text-[#160535]">Project Challenge</h2>
              <p className="text-sm text-[#433262] leading-relaxed">{cs.challenge}</p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] space-y-2">
              <h2 className="text-lg font-bold text-[#160535]">Strategy</h2>
              <p className="text-sm text-[#433262] leading-relaxed">{cs.strategy}</p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] space-y-2">
              <h2 className="text-lg font-bold text-[#160535]">Creative Execution</h2>
              <p className="text-sm text-[#433262] leading-relaxed">{cs.execution}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] space-y-4">
              <h2 className="text-xl font-bold text-[#160535]">Solutions Delivered</h2>
              <ul className="space-y-2.5 text-sm text-[#433262]">
                {cs.solutionsDelivered.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#642D92] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-7 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] space-y-4">
              <h2 className="text-xl font-bold text-[#160535]">Results</h2>
              <ul className="space-y-2.5 text-sm text-[#433262]">
                {cs.results.map((r) => (
                  <li key={r} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#642D92] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
