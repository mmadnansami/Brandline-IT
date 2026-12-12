import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { HERO_IMAGE_PATH } from '../content/defaultContent';
import { BrandImage } from '../components/BrandImage';
import { CorePageExtraSections } from '../components/PageBlocksRenderer';
import { SeoHead } from '../components/SeoHead';

export const AboutPage: React.FC = () => {
  const { aboutConfig, pagesConfig } = useCms();

  return (
    <>
      <SeoHead
        title={pagesConfig.about.seoTitle || 'About Us — Brandline IT'}
        description={
          pagesConfig.about.seoDescription ||
          'Learn about Brandline IT, our mission, vision, core values, and unified expertise across digital marketing, graphic design, video editing, and web development.'
        }
        canonicalPath="/about"
      />

      {/* About Brandline IT Hero */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#160535] text-balance leading-[1.1]">
              {aboutConfig.headline}
            </h1>
            <p className="text-base sm:text-lg text-[#433262] leading-relaxed">
              {aboutConfig.subtitle}
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] rounded-2xl overflow-hidden border border-[#642D92]/20 bg-[#F7F3FF] shadow-lg shadow-[#3B126B]/10">
              <BrandImage
                src={HERO_IMAGE_PATH}
                alt="Brandline IT creative studio"
                eager
                className="w-full h-full object-cover"
                fallbackTitle="Brandline IT"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story, Mission, Vision */}
      <section className="py-20 bg-[#F7F3FF] border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#160535]">Our Story</h2>
            <p className="text-base text-[#433262] leading-relaxed">{aboutConfig.story}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] space-y-3">
              <h2 className="text-2xl font-bold text-[#160535]">Our Mission</h2>
              <p className="text-sm sm:text-base text-[#433262] leading-relaxed">
                {aboutConfig.mission}
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] space-y-3">
              <h2 className="text-2xl font-bold text-[#160535]">Our Vision</h2>
              <p className="text-sm sm:text-base text-[#433262] leading-relaxed">
                {aboutConfig.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-[#160535]">Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {aboutConfig.coreValues.map((val) => (
              <div key={val.title} className="brand-tinted-surface rounded-2xl p-6 space-y-2">
                <h3 className="text-lg font-bold text-[#160535]">{val.title}</h3>
                <p className="text-sm text-[#433262] leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Expertise */}
      <section className="py-20 bg-[#F7F3FF] border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#160535]">Our Expertise</h2>
            <p className="text-sm sm:text-base text-[#433262] leading-relaxed">
              {aboutConfig.expertiseSummary}
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-[#160535]">What Makes Us Different</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {aboutConfig.differentiators.map((diff) => (
                <div key={diff.title} className="bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] rounded-2xl p-6 space-y-2">
                  <h3 className="text-lg font-bold text-[#160535]">{diff.title}</h3>
                  <p className="text-sm text-[#433262] leading-relaxed">{diff.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-[#642D92]/20 space-y-3">
            <h2 className="text-2xl font-bold text-[#160535]">Our Commitment</h2>
            <p className="text-base text-[#433262] leading-relaxed max-w-3xl">
              {aboutConfig.commitmentStatement}
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl font-extrabold text-[#160535]">
            Ready to Partner With Brandline IT?
          </h2>
          <p className="text-base text-[#433262]">
            Explore our four core disciplines or start a scoped project conversation today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/get-a-quote"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg brand-gradient text-sm font-semibold text-white shadow-md shadow-[#3B126B]/20 hover:brightness-110 transition-all"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border border-[#642D92]/35 bg-[#F7F3FF] text-sm font-semibold text-[#3B126B] hover:bg-[#EDE4FF] transition-colors"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
      <CorePageExtraSections pageKey="about" />
    </>
  );
};
