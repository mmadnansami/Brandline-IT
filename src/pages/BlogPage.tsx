import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { filterBlogPosts } from '../utils/validation';
import { BrandImage } from '../components/BrandImage';
import { CorePageExtraSections } from '../components/PageBlocksRenderer';
import { SeoHead } from '../components/SeoHead';

const BLOG_CATEGORIES = [
  'All',
  'Digital Marketing',
  'Graphic Design',
  'Video Editing',
  'Web Development',
  'Technology',
  'Business Growth',
];

export const BlogPage: React.FC = () => {
  const { blogPosts, pagesConfig } = useCms();
  const pageMeta = pagesConfig.blog;
  const [category, setCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = filterBlogPosts(blogPosts, category, searchQuery);

  return (
    <>
      <SeoHead
        title={pageMeta.seoTitle}
        description={pageMeta.seoDescription}
        canonicalPath="/blog"
      />

      <section className="py-16 lg:py-24 bg-white border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#160535] max-w-3xl text-balance">
            {pageMeta.headline}
          </h1>
          {pageMeta.subtitle && (
            <p className="text-base text-[#433262] max-w-2xl leading-relaxed">
              {pageMeta.subtitle}
            </p>
          )}

          <div className="pt-2 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filter blog categories"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F3ECFF] border border-[#642D92]/15"
            >
              {BLOG_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`whitespace-nowrap shrink-0 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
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
                aria-label="Search blog articles"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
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
              <h2 className="text-xl font-bold text-[#160535]">No Articles Found</h2>
              <p className="text-sm text-[#433262]">
                Adjust your search or category filter to view available insights.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-lg brand-gradient text-xs font-semibold text-white cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((post) => (
                <article
                  key={post.id}
                  className="group rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] overflow-hidden flex flex-col justify-between hover:border-[#642D92]/40 transition-colors"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden">
                      <BrandImage
                        src={post.featuredImageUrl}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        fallbackTitle={post.title}
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#635285]">
                        <span className="text-[#642D92] font-semibold">{post.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.publishedAt}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h2 className="text-lg font-bold text-[#160535] group-hover:text-[#642D92] transition-colors leading-snug">
                        {post.title}
                      </h2>
                      <p className="text-sm text-[#433262] leading-relaxed">{post.excerpt}</p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 border-t border-[#642D92]/12">
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#642D92] hover:text-[#3B126B]"
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      <CorePageExtraSections pageKey="blog" />
    </>
  );
};

export const BlogPostDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { blogPosts } = useCms();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <section className="py-24 bg-[#F7F3FF] text-center px-6">
        <SeoHead title="Article Not Found — Brandline IT" description="Article unavailable." />
        <div className="max-w-lg mx-auto bg-white border border-[#642D92]/15 shadow-[0_2px_14px_rgba(59,18,107,0.05)] rounded-2xl p-8 space-y-4">
          <h1 className="text-2xl font-bold text-[#160535]">Article Not Found</h1>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg brand-gradient text-sm font-semibold text-white"
          >
            Back to Insights
          </Link>
        </div>
      </section>
    );
  }

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <SeoHead
        title={post.seoTitle || `${post.title} — Brandline IT`}
        description={post.seoDescription || post.excerpt}
        canonicalPath={`/blog/${post.slug}`}
      />

      <article className="py-14 lg:py-20 bg-white border-b border-[#642D92]/15">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#642D92] hover:text-[#3B126B]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Blog &amp; Insights</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#635285]">
            <span className="text-[#642D92] font-semibold">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.authorName}</span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#160535] text-balance leading-[1.12]">
            {post.title}
          </h1>

          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#642D92]/20 bg-[#F7F3FF]">
            <BrandImage
              src={post.featuredImageUrl}
              alt={post.title}
              eager
              className="w-full h-full object-cover"
              fallbackTitle={post.title}
            />
          </div>

          <div className="pt-4 space-y-5 text-base text-[#433262] leading-relaxed whitespace-pre-line">
            {post.content}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="py-16 bg-[#F7F3FF]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="text-2xl font-bold text-[#160535]">Related Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/blog/${item.slug}`}
                  className="p-6 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] hover:border-[#642D92]/40 transition-colors space-y-2"
                >
                  <p className="text-xs font-semibold text-[#642D92]">
                    {item.category} · {item.readTime}
                  </p>
                  <h3 className="text-base font-bold text-[#160535]">{item.title}</h3>
                  <p className="text-xs text-[#433262] line-clamp-2">{item.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
