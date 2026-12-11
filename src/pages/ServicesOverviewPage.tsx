import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { BrandImage } from '../components/BrandImage';
import { SeoHead } from '../components/SeoHead';

export const ServicesOverviewPage: React.FC = () => {
  const { services } = useCms();

  return (
    <>
      <SeoHead
        title="Services — Brandline IT"
        description="Explore Brandline IT services: Digital Marketing, Graphic Design, Video Editing, and Web Development."
        canonicalPath="/services"
      />

      <section className="py-16 lg:py-24 bg-white border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#160535] max-w-3xl text-balance">
            Integrated Creative &amp; Technical Services Built for Real Growth.
          </h1>
          <p className="text-base sm:text-lg text-[#433262] max-w-2xl leading-relaxed">
            Every discipline operates within one unified agency workflow—aligning strategy, visual
            identity, video production, and modern web development.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#F7F3FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {services.map((service) => (
            <article
              key={service.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_14px_rgba(59,18,107,0.05)] overflow-hidden items-stretch"
            >
              <div className="lg:col-span-5 min-h-[240px]">
                <BrandImage
                  src={service.imageUrl}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  fallbackTitle={service.title}
                />
              </div>
              <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#160535]">
                    {service.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#433262] leading-relaxed">
                    {service.overview}
                  </p>
                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#433262]">
                    {service.offerings.map((item) => (
                      <div key={item} className="flex items-center gap-2">
                        <span className="text-[#642D92] font-bold" aria-hidden="true">·</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#642D92]/15 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg brand-gradient text-sm font-semibold text-white shadow-sm shadow-[#3B126B]/20 hover:brightness-110 transition-all"
                  >
                    <span>Explore {service.title}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/get-a-quote?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#642D92]/35 bg-[#F7F3FF] text-sm font-semibold text-[#3B126B] hover:bg-[#EDE4FF] transition-colors"
                  >
                    Get a Quote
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
