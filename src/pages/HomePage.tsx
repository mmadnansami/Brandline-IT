import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { HERO_IMAGE_PATH, PROCESS_STEPS } from '../content/defaultContent';
import { BrandImage } from '../components/BrandImage';
import { CorePageExtraSections } from '../components/PageBlocksRenderer';
import { SeoHead } from '../components/SeoHead';

const PORTFOLIO_FILTER_MAP = [
  { label: 'All', category: 'All' },
  { label: 'Marketing', category: 'Digital Marketing' },
  { label: 'Design', category: 'Graphic Design' },
  { label: 'Video', category: 'Video Editing' },
  { label: 'Development', category: 'Web Development' },
];

export const HomePage: React.FC = () => {
  const { homeConfig, pagesConfig, services, projects, testimonials, faqs } = useCms();
  const [portfolioFilter, setPortfolioFilter] = useState('All');
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id ?? null);

  const visibleProjects = projects
    .filter((p) => (portfolioFilter === 'All' ? true : p.category === portfolioFilter))
    .slice(0, 4);

  return (
    <>
      <SeoHead
        title={pagesConfig.home.seoTitle || 'Brandline IT — Digital Solution, Real Growth'}
        description={
          pagesConfig.home.seoDescription ||
          'Brandline IT is an IT solutions and digital creative agency specializing in Digital Marketing, Graphic Design, Video Editing, and Web Development.'
        }
        canonicalPath="/"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-14 pb-20 lg:pt-20 lg:pb-28 border-b border-[#642D92]/15">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-36 right-0 w-[38rem] h-[38rem] rounded-full bg-[#9A65CE]/12 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#642D92]/8 blur-[120px]"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <h1 className="font-display font-extrabold tracking-tight text-[#160535] text-balance leading-[1.08] text-[clamp(2.25rem,4vw,3.75rem)]">
                {homeConfig.heroHeadline}
              </h1>
              <p className="text-base sm:text-lg text-[#433262] leading-relaxed max-w-xl">
                {homeConfig.heroSubtitle}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/get-a-quote"
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-6 py-3.5 rounded-lg brand-gradient text-sm font-semibold text-white hover:brightness-110 transition-all duration-150 shadow-md shadow-[#3B126B]/20"
                >
                  <span>{homeConfig.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-6 py-3.5 rounded-lg border border-[#642D92]/35 bg-[#F7F3FF] text-sm font-semibold text-[#3B126B] hover:border-[#642D92] hover:bg-[#EDE4FF] transition-colors duration-150"
                >
                  {homeConfig.heroSecondaryCta}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-[#642D92]/20 bg-[#1A0536] shadow-xl shadow-[#3B126B]/10"
              >
                <BrandImage
                  src={HERO_IMAGE_PATH}
                  alt="Brandline IT creative technology studio workspace"
                  eager
                  className="w-full h-full object-cover"
                  fallbackTitle="Brandline IT Studio"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#160535]/90 via-[#160535]/30 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex items-center justify-between gap-4 text-xs leading-relaxed text-[#E9DDFB]">
                  <span>Digital Marketing · Graphic Design · Video Editing · Web Development</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 lg:py-20 bg-[#F7F3FF] border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#160535] text-balance">
                {homeConfig.introHeadline}
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4">
              <p className="text-base text-[#433262] leading-relaxed">{homeConfig.introBody}</p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#642D92] hover:text-[#3B126B] transition-colors"
              >
                <span>Read Our Agency Profile</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#160535]">
                {homeConfig.servicesHeadline}
              </h2>
              <p className="text-base text-[#433262]">{homeConfig.servicesSubtitle}</p>
            </div>
            <Link
              to="/services"
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 text-sm font-semibold text-[#642D92] hover:text-[#3B126B] transition-colors"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service) => (
              <article
                key={service.id}
                className="group brand-surface rounded-2xl overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-[#642D92]/35 flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#F7F3FF] border-b border-[#642D92]/15">
                  <BrandImage
                    src={service.imageUrl}
                    alt={`${service.title} by Brandline IT`}
                    eager
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackTitle={service.title}
                  />
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <h3 className="text-xl font-bold text-[#160535]">{service.title}</h3>
                    <p className="text-sm text-[#433262] leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                  <div className="pt-3 flex items-center justify-between border-t border-[#642D92]/15">
                    <span className="text-xs text-[#635285] truncate max-w-[65%]">
                      {service.offerings.slice(0, 3).join(' · ')}
                    </span>
                    <Link
                      to={`/services/${service.slug}`}
                      className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-[#642D92] group-hover:text-[#3B126B] transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Brandline IT */}
      <section className="py-20 bg-[#F7F3FF] border-y border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#160535]">
              Why Choose Brandline IT
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {homeConfig.whyChooseItems.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] space-y-2.5"
              >
                <h3 className="text-lg font-bold text-[#160535]">{item.title}</h3>
                <p className="text-sm text-[#433262] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Portfolio */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#160535]">
                Featured Portfolio
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter portfolio by category"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F3ECFF] border border-[#642D92]/15"
            >
              {PORTFOLIO_FILTER_MAP.map((tab) => {
                const active = portfolioFilter === tab.category;
                return (
                  <button
                    key={tab.label}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPortfolioFilter(tab.category)}
                    className={`whitespace-nowrap shrink-0 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'brand-gradient text-white shadow-sm'
                        : 'text-[#3B126B] hover:text-[#160535] hover:bg-white/70'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleProjects.map((project) => (
              <Link
                key={project.id}
                to={`/portfolio/${project.slug}`}
                className="group brand-surface rounded-2xl overflow-hidden flex flex-col hover:border-[#642D92]/40 transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#F7F3FF]">
                  <BrandImage
                    src={project.thumbnailUrl}
                    alt={project.title}
                    eager
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackTitle={project.title}
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#642D92] font-medium">
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#635285]">
                      {project.isSampleTemplate ? 'Studio Showcase' : project.clientLabel}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#160535] group-hover:text-[#642D92] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#433262] leading-relaxed">{project.summary}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex justify-center pt-2">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#642D92]/35 bg-[#F7F3FF] text-sm font-semibold text-[#3B126B] hover:bg-[#EDE4FF] hover:border-[#642D92] transition-colors"
            >
              <span>Explore Full Portfolio &amp; Case Studies</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Our Working Process */}
      <section className="py-20 bg-[#F7F3FF] border-y border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#160535]">
                Our Working Process
              </h2>
            </div>
            <Link
              to="/process"
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 text-sm font-semibold text-[#642D92] hover:text-[#3B126B] transition-colors"
            >
              <span>Detailed Process Overview</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.id}
                className="p-6 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] space-y-2.5"
              >
                <h3 className="text-lg font-bold text-[#160535]">{step.title}</h3>
                <p className="text-sm text-[#433262] leading-relaxed">{step.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#160535]">Testimonials</h2>
            <p className="text-sm text-[#433262]">
              Client feedback and verified collaboration perspectives from Brandline IT engagements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.slice(0, 4).map((t) => (
              <blockquote
                key={t.id}
                className="p-7 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] space-y-4 flex flex-col justify-between"
              >
                <p className="text-sm sm:text-base text-[#160535] leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="pt-3 border-t border-[#642D92]/15 flex items-center justify-between gap-4 text-xs text-[#433262]">
                  <div>
                    <span className="font-semibold text-[#160535]">{t.authorName}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>
                      {t.authorRole}, {t.company}
                    </span>
                  </div>
                  {t.verified && (
                    <span className="text-[#642D92] font-medium whitespace-nowrap shrink-0">
                      Verified Client
                    </span>
                  )}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-20 bg-[#F7F3FF]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="text-3xl font-bold tracking-tight text-[#160535]">
              Frequently Asked Questions
            </h2>
            <Link
              to="/faq"
              className="whitespace-nowrap shrink-0 text-sm font-semibold text-[#642D92] hover:text-[#3B126B]"
            >
              View All FAQs
            </Link>
          </div>

          <div className="space-y-3">
            {faqs.slice(0, 4).map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="brand-surface rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#F7F3FF]/70 transition-colors"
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
                    <div className="px-6 pb-5 text-sm text-[#433262] leading-relaxed border-t border-[#642D92]/15 pt-4 bg-[#FCF9FF]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CorePageExtraSections pageKey="home" />

      {/* Final CTA */}
      <section className="py-20 bg-white border-t border-[#642D92]/15">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#160535] text-balance">
            {homeConfig.finalCtaHeadline}
          </h2>
          <p className="text-base text-[#433262] max-w-2xl mx-auto">
            {homeConfig.finalCtaSubtitle}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              to="/get-a-quote"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg brand-gradient text-sm font-semibold text-white hover:brightness-110 transition-all shadow-md shadow-[#3B126B]/20"
            >
              <span>{homeConfig.finalCtaButton}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-[#642D92]/35 bg-[#F7F3FF] text-sm font-semibold text-[#3B126B] hover:border-[#642D92] hover:bg-[#EDE4FF] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
