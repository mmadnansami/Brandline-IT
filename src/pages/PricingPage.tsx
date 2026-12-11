import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import type { ServiceCategory } from '../types/cms';
import { SeoHead } from '../components/SeoHead';

const PACKAGE_CATEGORIES: ServiceCategory[] = [
  'Digital Marketing',
  'Graphic Design',
  'Video Editing',
  'Web Development',
];

export const PricingPage: React.FC = () => {
  const { packages } = useCms();
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'All'>('All');

  const visibleCategories =
    selectedCategory === 'All' ? PACKAGE_CATEGORIES : [selectedCategory];

  return (
    <>
      <SeoHead
        title="Pricing & Packages — Brandline IT"
        description="Explore editable service packages across Digital Marketing, Graphic Design, Video Editing, and Web Development, or request a custom scope."
        canonicalPath="/pricing"
      />

      <section className="py-16 lg:py-24 bg-white border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#160535] max-w-3xl text-balance">
            Transparent Package Structures Tailored to Your Scope.
          </h1>
          <p className="text-base text-[#433262] max-w-2xl leading-relaxed">
            Packages are organized across our four core disciplines. Exact investment figures are
            scoped around your requirements via a tailored project quote.
          </p>

          <div
            role="tablist"
            aria-label="Filter pricing by service category"
            className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F3ECFF] border border-[#642D92]/15"
          >
            {(['All', ...PACKAGE_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`whitespace-nowrap shrink-0 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    active ? 'brand-gradient text-white shadow-sm' : 'text-[#3B126B] hover:text-[#160535] hover:bg-white/70'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F7F3FF] border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {visibleCategories.map((category) => {
            const categoryPackages = packages.filter((p) => p.category === category);
            return (
              <div key={category} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#642D92]/15 pb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-[#160535]">{category} Packages</h2>
                  </div>
                  <Link
                    to={`/get-a-quote?service=${encodeURIComponent(category)}`}
                    className="text-xs font-semibold text-[#642D92] hover:text-[#3B126B]"
                  >
                    Request Custom {category} Scope
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {categoryPackages.map((pkg) => (
                    <div
                      key={pkg.id}
                      className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between space-y-6 bg-white ${
                        pkg.highlighted
                          ? 'border-2 border-[#642D92] shadow-lg shadow-[#3B126B]/10'
                          : 'border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)]'
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="text-xl font-bold text-[#160535]">{pkg.name}</h3>
                            <p className="text-xs text-[#635285] mt-1">{pkg.billingNote}</p>
                          </div>
                          <p className="text-lg font-bold font-mono tabular-nums text-[#642D92]">
                            {pkg.priceDisplay}
                          </p>
                        </div>

                        <p className="text-sm text-[#433262] leading-relaxed">{pkg.description}</p>

                        <div className="grid grid-cols-2 gap-3 py-3 border-y border-[#642D92]/15 text-xs">
                          <div>
                            <span className="block text-[#635285]">Delivery</span>
                            <span className="font-semibold text-[#160535]">{pkg.deliveryTime}</span>
                          </div>
                          <div>
                            <span className="block text-[#635285]">Revisions</span>
                            <span className="font-semibold text-[#160535]">{pkg.revisions}</span>
                          </div>
                        </div>

                        <ul className="space-y-2.5 text-sm text-[#433262]">
                          {pkg.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2.5">
                              <Check
                                className="w-4 h-4 text-[#642D92] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Link
                        to={`/get-a-quote?service=${encodeURIComponent(category)}&package=${encodeURIComponent(pkg.name)}`}
                        className={`inline-flex items-center justify-center gap-2 w-full py-3 rounded-lg text-sm font-semibold transition-all ${
                          pkg.highlighted
                            ? 'brand-gradient text-white hover:brightness-110 shadow-md shadow-[#3B126B]/20'
                            : 'border border-[#642D92]/35 bg-[#F7F3FF] text-[#3B126B] hover:bg-[#EDE4FF] hover:border-[#642D92]'
                        }`}
                      >
                        <span>Request {pkg.name}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Custom Package Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 brand-tinted-surface rounded-2xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#160535]">
              Need a Custom Multi-Service Package?
            </h2>
            <p className="text-sm sm:text-base text-[#433262] leading-relaxed">
              Combine Digital Marketing, Graphic Design, Video Editing, and Web Development into a
              single cohesive retainer or project scope built around your exact goals and schedule.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              to="/get-a-quote?service=Full-Stack%20Brand%20%26%20Growth%20Package"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg brand-gradient text-sm font-semibold text-white shadow-md shadow-[#3B126B]/20 hover:brightness-110 transition-all"
            >
              <span>Build Custom Scope</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
