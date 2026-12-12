import React from 'react';
import { useCms } from '../context/CmsContext';
import { CorePageExtraSections } from '../components/PageBlocksRenderer';
import { SeoHead } from '../components/SeoHead';

export const PrivacyPolicyPage: React.FC = () => {
  const { legalConfig, pagesConfig } = useCms();
  const pageMeta = pagesConfig['privacy-policy'];

  return (
    <>
      <SeoHead
        title={pageMeta.seoTitle}
        description={pageMeta.seoDescription}
        canonicalPath="/privacy-policy"
      />
      <section className="py-16 lg:py-24 bg-[#F7F3FF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#160535]">
            {legalConfig.privacyPolicyTitle}
          </h1>
          <div className="brand-surface rounded-2xl p-8 text-sm sm:text-base text-[#433262] leading-relaxed whitespace-pre-line">
            {legalConfig.privacyPolicyBody}
          </div>
        </div>
      </section>
      <CorePageExtraSections pageKey="privacy-policy" />
    </>
  );
};

export const TermsPage: React.FC = () => {
  const { legalConfig, pagesConfig } = useCms();
  const pageMeta = pagesConfig['terms-and-conditions'];

  return (
    <>
      <SeoHead
        title={pageMeta.seoTitle}
        description={pageMeta.seoDescription}
        canonicalPath="/terms-and-conditions"
      />
      <section className="py-16 lg:py-24 bg-[#F7F3FF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#160535]">
            {legalConfig.termsTitle}
          </h1>
          <div className="brand-surface rounded-2xl p-8 text-sm sm:text-base text-[#433262] leading-relaxed whitespace-pre-line">
            {legalConfig.termsBody}
          </div>
        </div>
      </section>
      <CorePageExtraSections pageKey="terms-and-conditions" />
    </>
  );
};
