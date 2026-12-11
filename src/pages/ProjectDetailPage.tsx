import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { BrandImage } from '../components/BrandImage';
import { SeoHead } from '../components/SeoHead';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { projects } = useCms();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="py-24 bg-[#F7F3FF] text-center px-6">
        <SeoHead
          title="Project Not Found — Brandline IT"
          description="The requested project could not be located."
        />
        <div className="max-w-lg mx-auto bg-white border border-[#642D92]/15 shadow-[0_2px_14px_rgba(59,18,107,0.05)] rounded-2xl p-8 space-y-4">
          <h1 className="text-2xl font-bold text-[#160535]">Project Not Found</h1>
          <p className="text-sm text-[#433262]">
            This project may have been unpublished or moved.
          </p>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg brand-gradient text-sm font-semibold text-white"
          >
            Back to Portfolio
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <SeoHead
        title={`${project.title} — Brandline IT Portfolio`}
        description={project.summary}
        canonicalPath={`/portfolio/${project.slug}`}
      />

      <section className="py-14 lg:py-20 bg-white border-b border-[#642D92]/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#642D92] hover:text-[#3B126B]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="space-y-3">
            <p className="text-xs font-semibold text-[#642D92]">
              {project.category} ·{' '}
              {project.isSampleTemplate ? 'Studio Showcase' : project.clientLabel}
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#160535] text-balance">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-[#433262] leading-relaxed">
              {project.description}
            </p>
          </div>

          <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#642D92]/20 bg-[#F7F3FF]">
            <BrandImage
              src={project.thumbnailUrl}
              alt={project.title}
              eager
              className="w-full h-full object-cover"
              fallbackTitle={project.title}
            />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F7F3FF] border-b border-[#642D92]/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-7 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] space-y-3">
            <h2 className="text-xl font-bold text-[#160535]">Project Objectives</h2>
            <p className="text-sm sm:text-base text-[#433262] leading-relaxed">
              {project.objective || 'Defined during client discovery.'}
            </p>
          </div>
          <div className="p-7 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] space-y-3">
            <h2 className="text-xl font-bold text-[#160535]">Creative &amp; Technical Solution</h2>
            <p className="text-sm sm:text-base text-[#433262] leading-relaxed">
              {project.solution || 'Tailored multi-disciplinary execution.'}
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-7 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] space-y-4">
            <h2 className="text-xl font-bold text-[#160535]">Deliverables</h2>
            <ul className="space-y-2.5 text-sm text-[#433262]">
              {project.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#642D92] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-7 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] space-y-4">
            <h2 className="text-xl font-bold text-[#160535]">Verified Outcomes</h2>
            <ul className="space-y-2.5 text-sm text-[#433262]">
              {project.results.map((r) => (
                <li key={r} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#642D92] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {project.galleryUrls.length > 1 && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-4">
            <h2 className="text-xl font-bold text-[#160535]">Project Gallery</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {project.galleryUrls.map((url, idx) => (
                <div
                  key={`${url}-${idx}`}
                  className="aspect-[4/3] rounded-xl overflow-hidden border border-[#642D92]/20 bg-white"
                >
                  <BrandImage
                    src={url}
                    alt={`${project.title} gallery item ${idx + 1}`}
                    className="w-full h-full object-cover"
                    fallbackTitle={project.title}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="py-16 bg-white text-center px-6">
        <div className="max-w-2xl mx-auto space-y-4">
          <h2 className="text-2xl font-bold text-[#160535]">
            Planning a Similar {project.category} Project?
          </h2>
          <Link
            to={`/get-a-quote?service=${encodeURIComponent(project.category)}`}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg brand-gradient text-sm font-semibold text-white shadow-md shadow-[#3B126B]/20 hover:brightness-110 transition-all"
          >
            <span>Request a Custom Quote</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
};
