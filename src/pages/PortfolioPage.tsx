import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { filterProjects } from '../utils/validation';
import { BrandImage } from '../components/BrandImage';
import { SeoHead } from '../components/SeoHead';

const CATEGORIES = [
  'All',
  'Digital Marketing',
  'Graphic Design',
  'Video Editing',
  'Web Development',
];

export const PortfolioPage: React.FC = () => {
  const { projects } = useCms();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = filterProjects(projects, selectedCategory, searchQuery);

  return (
    <>
      <SeoHead
        title="Portfolio — Brandline IT"
        description="Explore Brandline IT portfolio showcases across Digital Marketing, Graphic Design, Video Editing, and Web Development."
        canonicalPath="/portfolio"
      />

      <section className="py-16 lg:py-24 bg-white border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#160535] max-w-3xl text-balance">
            Selected Work &amp; Studio Showcases
          </h1>
          <p className="text-base text-[#433262] max-w-2xl leading-relaxed">
            Browse projects across our four core disciplines: Digital Marketing, Graphic Design,
            Video Editing, and Web Development.
          </p>

          <div className="pt-2 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter portfolio categories"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F3ECFF] border border-[#642D92]/15"
            >
              {CATEGORIES.map((cat) => {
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

            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-[#642D92] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search portfolio projects"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#FBF9FF] border border-[#642D92]/20 text-sm text-[#160535] placeholder-[#6B5B8C]/70 focus:outline-none focus:border-[#642D92]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F7F3FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="p-12 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] text-center space-y-3">
              <h2 className="text-xl font-bold text-[#160535]">No Matching Projects Found</h2>
              <p className="text-sm text-[#433262]">
                Try clearing your search keyword or selecting another service category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-lg brand-gradient text-xs font-semibold text-white cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {filtered.map((project) => (
                <article
                  key={project.id}
                  className="group rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] overflow-hidden flex flex-col justify-between hover:border-[#642D92]/40 transition-colors"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden">
                      <BrandImage
                        src={project.thumbnailUrl}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        fallbackTitle={project.title}
                      />
                    </div>
                    <div className="p-6 sm:p-7 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#642D92] font-medium">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#635285] font-normal">
                          {project.isSampleTemplate ? 'Studio Showcase' : project.clientLabel}
                        </span>
                      </div>
                      <h2 className="text-xl font-bold text-[#160535]">{project.title}</h2>
                      <p className="text-sm text-[#433262] leading-relaxed">{project.summary}</p>
                    </div>
                  </div>
                  <div className="px-6 sm:px-7 pb-6 pt-3 border-t border-[#642D92]/12 flex items-center justify-between">
                    <Link
                      to={`/portfolio/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#642D92] hover:text-[#3B126B]"
                    >
                      <span>View Project Details</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
