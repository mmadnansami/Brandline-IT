import React from 'react';
import { useParams } from 'react-router-dom';
import { useCms } from '../context/CmsContext';
import { SeoHead } from '../components/SeoHead';
import { RenderPageBlock } from '../components/PageBlocksRenderer';
import { NotFoundPage } from './NotFoundPage';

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
          <RenderPageBlock key={sec.id || `sec-${idx}`} section={sec} index={idx} />
        ))
      )}
    </>
  );
};
