import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { InquiryForm } from '../components/InquiryForm';
import { PROCESS_STEPS } from '../content/defaultContent';
import { useCms } from '../context/CmsContext';
import { CorePageExtraSections } from '../components/PageBlocksRenderer';
import { SeoHead } from '../components/SeoHead';

export const GetQuotePage: React.FC = () => {
  const { pagesConfig } = useCms();
  const pageMeta = pagesConfig['get-a-quote'];
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  return (
    <>
      <SeoHead
        title={pageMeta.seoTitle}
        description={pageMeta.seoDescription}
        canonicalPath="/get-a-quote"
      />

      <section className="py-16 lg:py-20 bg-white border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#160535] max-w-3xl text-balance">
            {pageMeta.headline}
          </h1>
          <p className="text-base text-[#433262] max-w-2xl leading-relaxed">
            {pageMeta.subtitle}
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#F7F3FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <InquiryForm mode="quote" defaultService={preselectedService} />
          </div>

          <aside className="lg:col-span-4 p-7 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] space-y-5">
            <h2 className="text-lg font-bold text-[#160535]">What Happens Next</h2>
            <ol className="space-y-4">
              {PROCESS_STEPS.slice(0, 4).map((step) => (
                <li key={step.title} className="space-y-1">
                  <span className="text-xs font-semibold text-[#642D92]">
                    {step.title}
                  </span>
                  <p className="text-xs text-[#433262] leading-relaxed">{step.summary}</p>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
      <CorePageExtraSections pageKey="get-a-quote" />
    </>
  );
};
