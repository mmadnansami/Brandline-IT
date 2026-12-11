import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { sanitizeSafeUrl } from '../utils/validation';
import { BrandImage } from '../components/BrandImage';
import { SeoHead } from '../components/SeoHead';
import { NotFoundPage } from './NotFoundPage';
import type { PageSection } from '../types/cms';

function isInternalRoute(url: string): boolean {
  return url.startsWith('/');
}

const SectionCtaLink: React.FC<{
  label: string;
  url: string;
  variant?: 'primary' | 'secondary';
}> = ({ label, url, variant = 'primary' }) => {
  const safeUrl = sanitizeSafeUrl(url);
  if (!label || !safeUrl) return null;

  const className =
    variant === 'primary'
      ? 'inline-flex items-center gap-2 px-6 py-3 rounded-lg brand-gradient text-sm font-semibold text-white shadow-md shadow-[#3B126B]/20 hover:brightness-110 transition-all'
      : 'inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#642D92]/35 bg-[#F7F3FF] text-sm font-semibold text-[#3B126B] hover:bg-[#EDE4FF] transition-colors';

  if (isInternalRoute(safeUrl)) {
    return (
      <Link to={safeUrl} className={className}>
        <span>{label}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    );
  }

  return (
    <a href={safeUrl} target="_blank" rel="noopener noreferrer" className={className}>
      <span>{label}</span>
      <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </a>
  );
};

const RenderSection: React.FC<{ section: PageSection; index: number }> = ({ section, index }) => {
  const isAlternateBg = index % 2 === 1;
  const bgClass = isAlternateBg ? 'bg-[#F7F3FF]' : 'bg-white';

  if (section.type === 'hero') {
    const hasImage = Boolean(sanitizeSafeUrl(section.imageUrl));
    return (
      <section className={`py-16 lg:py-24 ${bgClass} border-b border-[#642D92]/15`}>
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 ${
            hasImage ? 'lg:grid-cols-12' : ''
          } gap-10 items-center`}
        >
          <div className={hasImage ? 'lg:col-span-7 space-y-5' : 'max-w-3xl space-y-5'}>
            {section.heading && (
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#160535] text-balance leading-[1.1]">
                {section.heading}
              </h1>
            )}
            {section.subheading && (
              <p className="text-base sm:text-lg text-[#433262] leading-relaxed">
                {section.subheading}
              </p>
            )}
            {section.body && (
              <div className="text-sm sm:text-base text-[#433262] leading-relaxed whitespace-pre-line">
                {section.body}
              </div>
            )}
            {section.ctaLabel && section.ctaUrl && (
              <div className="pt-2">
                <SectionCtaLink label={section.ctaLabel} url={section.ctaUrl} />
              </div>
            )}
          </div>
          {hasImage && (
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#642D92]/20 bg-[#F7F3FF] shadow-[0_8px_24px_rgba(59,18,107,0.08)]">
                <BrandImage
                  src={section.imageUrl}
                  alt={section.heading || 'Page hero visual'}
                  eager
                  className="w-full h-full object-cover"
                  fallbackTitle={section.heading}
                />
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  if (section.type === 'text_image') {
    const hasImage = Boolean(sanitizeSafeUrl(section.imageUrl));
    return (
      <section className={`py-16 lg:py-20 ${bgClass} border-b border-[#642D92]/15`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className={hasImage ? 'lg:col-span-6 space-y-4' : 'lg:col-span-10 space-y-4'}>
            {section.heading && (
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#160535]">
                {section.heading}
              </h2>
            )}
            {section.subheading && (
              <p className="text-base font-medium text-[#642D92]">{section.subheading}</p>
            )}
            {section.body && (
              <div className="text-sm sm:text-base text-[#433262] leading-relaxed whitespace-pre-line">
                {section.body}
              </div>
            )}
            {section.ctaLabel && section.ctaUrl && (
              <div className="pt-2">
                <SectionCtaLink label={section.ctaLabel} url={section.ctaUrl} variant="secondary" />
              </div>
            )}
          </div>
          {hasImage && (
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#642D92]/20 bg-white shadow-[0_4px_18px_rgba(59,18,107,0.06)]">
                <BrandImage
                  src={section.imageUrl}
                  alt={section.heading || 'Section visual'}
                  className="w-full h-full object-cover"
                  fallbackTitle={section.heading}
                />
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  if (section.type === 'cards_grid') {
    return (
      <section className={`py-16 lg:py-20 ${bgClass} border-b border-[#642D92]/15`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {(section.heading || section.subheading) && (
            <div className="max-w-2xl space-y-3">
              {section.heading && (
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#160535]">
                  {section.heading}
                </h2>
              )}
              {section.subheading && (
                <p className="text-sm sm:text-base text-[#433262] leading-relaxed">
                  {section.subheading}
                </p>
              )}
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {section.cards.map((card) => (
              <article
                key={card.id}
                className="rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {card.imageUrl && sanitizeSafeUrl(card.imageUrl) && (
                    <div className="aspect-[16/10] overflow-hidden border-b border-[#642D92]/12">
                      <BrandImage
                        src={card.imageUrl}
                        alt={card.title}
                        className="w-full h-full object-cover"
                        fallbackTitle={card.title}
                      />
                    </div>
                  )}
                  <div className="p-6 space-y-2.5">
                    <h3 className="text-lg font-bold text-[#160535]">{card.title}</h3>
                    <p className="text-sm text-[#433262] leading-relaxed whitespace-pre-line">
                      {card.description}
                    </p>
                  </div>
                </div>
                {card.linkLabel && card.linkUrl && sanitizeSafeUrl(card.linkUrl) && (
                  <div className="px-6 pb-6 pt-2">
                    <SectionCtaLink
                      label={card.linkLabel}
                      url={card.linkUrl}
                      variant="secondary"
                    />
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (section.type === 'gallery') {
    const urls = (section.galleryUrls || []).filter((u) => Boolean(sanitizeSafeUrl(u)));
    return (
      <section className={`py-16 lg:py-20 ${bgClass} border-b border-[#642D92]/15`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {(section.heading || section.subheading) && (
            <div className="max-w-2xl space-y-3">
              {section.heading && (
                <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#160535]">
                  {section.heading}
                </h2>
              )}
              {section.subheading && (
                <p className="text-sm sm:text-base text-[#433262] leading-relaxed">
                  {section.subheading}
                </p>
              )}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {urls.map((url, idx) => (
              <div
                key={`${url}-${idx}`}
                className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#642D92]/15 bg-white shadow-[0_2px_12px_rgba(59,18,107,0.04)]"
              >
                <BrandImage
                  src={url}
                  alt={section.heading ? `${section.heading} ${idx + 1}` : 'Gallery visual'}
                  className="w-full h-full object-cover"
                  fallbackTitle={section.heading}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (section.type === 'cta_banner') {
    return (
      <section className={`py-16 lg:py-20 ${bgClass}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#24084C] text-white p-8 sm:p-12 shadow-[0_12px_32px_rgba(36,8,76,0.18)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              {section.heading && (
                <h2 className="text-2xl sm:text-3xl font-bold text-white">{section.heading}</h2>
              )}
              {(section.subheading || section.body) && (
                <p className="text-sm sm:text-base text-[#E4D6FA] leading-relaxed">
                  {section.subheading || section.body}
                </p>
              )}
            </div>
            {section.ctaLabel && section.ctaUrl && (
              <div className="shrink-0">
                <SectionCtaLink label={section.ctaLabel} url={section.ctaUrl} />
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // rich_text fallback
  return (
    <section className={`py-16 lg:py-20 ${bgClass} border-b border-[#642D92]/15`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        {section.heading && (
          <h2 className="text-2xl sm:text-3xl font-bold text-[#160535]">{section.heading}</h2>
        )}
        {section.subheading && (
          <p className="text-base font-medium text-[#642D92]">{section.subheading}</p>
        )}
        {section.body && (
          <div className="text-sm sm:text-base text-[#433262] leading-relaxed whitespace-pre-line">
            {section.body}
          </div>
        )}
        {section.ctaLabel && section.ctaUrl && (
          <div className="pt-2">
            <SectionCtaLink label={section.ctaLabel} url={section.ctaUrl} variant="secondary" />
          </div>
        )}
      </div>
    </section>
  );
};

export const CustomPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { customPages, loading } = useCms();

  const page = customPages.find((p) => p.slug === slug && p.published);

  if (loading && !page) {
    return (
      <section className="py-24 bg-[#F7F3FF] text-center px-6">
        <p className="text-sm text-[#433262]">Loading page...</p>
      </section>
    );
  }

  if (!page) {
    return <NotFoundPage />;
  }

  return (
    <>
      <SeoHead
        title={page.seoTitle || `${page.title} — Brandline IT`}
        description={page.seoDescription || `${page.title} on Brandline IT.`}
        canonicalPath={`/p/${page.slug}`}
      />
      {page.sections.length === 0 ? (
        <section className="py-20 bg-white border-b border-[#642D92]/15">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#160535]">{page.title}</h1>
            <p className="text-base text-[#433262]">{page.seoDescription}</p>
          </div>
        </section>
      ) : (
        page.sections.map((sec, idx) => (
          <RenderSection key={sec.id || `sec-${idx}`} section={sec} index={idx} />
        ))
      )}
    </>
  );
};
