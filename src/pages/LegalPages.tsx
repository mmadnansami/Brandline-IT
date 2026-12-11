import React from 'react';
import { useCms } from '../context/CmsContext';
import { SeoHead } from '../components/SeoHead';

export const PrivacyPolicyPage: React.FC = () => {
  const { legalConfig } = useCms();

  return (
    <>
      <SeoHead
        title="Privacy Policy — Brandline IT"
        description="Read the Brandline IT privacy policy covering contact inquiries, data handling, and security."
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
    </>
  );
};

export const TermsPage: React.FC = () => {
  const { legalConfig } = useCms();

  return (
    <>
      <SeoHead
        title="Terms & Conditions — Brandline IT"
        description="Read the Brandline IT terms and conditions governing website usage and project engagements."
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
    </>
  );
};
