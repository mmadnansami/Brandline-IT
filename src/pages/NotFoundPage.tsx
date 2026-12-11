import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export const NotFoundPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Page Not Found (404) — Brandline IT"
        description="The requested page could not be found on Brandline IT."
      />
      <section className="py-28 bg-[#F7F3FF] text-center px-6">
        <div className="max-w-lg mx-auto brand-surface rounded-2xl p-10 space-y-5">
          <p className="text-xs font-mono tabular-nums font-semibold text-[#642D92]">Error 404</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#160535]">Page Not Found</h1>
          <p className="text-sm sm:text-base text-[#433262] leading-relaxed">
            The page you requested does not exist or may have been moved. Return to our homepage or
            explore our services.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg brand-gradient text-sm font-semibold text-white shadow-md shadow-[#3B126B]/20 hover:brightness-110 transition-all"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center px-5 py-2.5 rounded-lg border border-[#642D92]/35 bg-[#F7F3FF] text-sm font-semibold text-[#3B126B] hover:bg-[#EDE4FF] hover:border-[#642D92] transition-colors"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
