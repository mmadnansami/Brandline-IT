import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '../data/defaultContent';
import { SeoHead } from '../components/SeoHead';

export const ProcessPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Our Process — Brandline IT"
        description="Discover Brandline IT's six-phase client workflow: Discovery, Strategy, Planning, Execution, Review, and Delivery."
        canonicalPath="/process"
      />

      <section className="py-16 lg:py-24 bg-white border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#160535] max-w-3xl text-balance">
            A Six-Stage Delivery Model Built for Clarity and Execution.
          </h1>
          <p className="text-base sm:text-lg text-[#433262] max-w-2xl leading-relaxed">
            Every Brandline IT engagement moves through six structured phases so goals, timelines,
            revisions, and deliverables stay transparent from day one.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#F7F3FF] border-b border-[#642D92]/15">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.id}
              className="p-7 sm:p-8 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
            >
              <div className="md:col-span-4">
                <h2 className="text-2xl font-bold text-[#160535]">{step.title}</h2>
              </div>
              <div className="md:col-span-8 space-y-2">
                <p className="text-base font-medium text-[#160535]">{step.summary}</p>
                <p className="text-sm text-[#433262] leading-relaxed">{step.details}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="text-3xl font-bold text-[#160535]">
            Start With Discovery
          </h2>
          <p className="text-base text-[#433262]">
            Tell us about your objectives and we will prepare a clear strategy and deliverable plan.
          </p>
          <Link
            to="/get-a-quote"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg brand-gradient text-sm font-semibold text-white shadow-md shadow-[#3B126B]/20 hover:brightness-110 transition-all"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
};
