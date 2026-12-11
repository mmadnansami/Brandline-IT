import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { SeoHead } from '../components/SeoHead';

export const FaqPage: React.FC = () => {
  const { faqs } = useCms();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const categories = ['All', ...Array.from(new Set(faqs.map((f) => f.category)))];
  const filtered =
    selectedCategory === 'All' ? faqs : faqs.filter((f) => f.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="Frequently Asked Questions — Brandline IT"
        description="Answers to common questions about Brandline IT services, workflow, pricing, and ongoing project support."
        canonicalPath="/faq"
      />

      <section className="py-16 lg:py-24 bg-white border-b border-[#642D92]/15">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#160535] text-balance">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-[#433262] leading-relaxed">
            Clear answers on how Brandline IT scopes, delivers, and supports digital projects.
          </p>

          <div
            role="tablist"
            aria-label="Filter FAQ categories"
            className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F3ECFF] border border-[#642D92]/15"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`whitespace-nowrap shrink-0 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'brand-gradient text-white shadow-sm'
                      : 'text-[#3B126B] hover:text-[#160535] hover:bg-white/70'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F7F3FF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          {filtered.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-xl bg-white border border-[#642D92]/15 shadow-[0_2px_10px_rgba(59,18,107,0.03)] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#160535]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#642D92] shrink-0 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-4 border-t border-[#642D92]/12 text-sm text-[#433262] leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-10 text-center space-y-4">
            <p className="text-sm text-[#433262]">Still have a project-specific question?</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg brand-gradient text-sm font-semibold text-white shadow-md shadow-[#3B126B]/20 hover:brightness-110 transition-all"
            >
              <span>Ask Our Team</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
