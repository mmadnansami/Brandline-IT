import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, MessageSquare } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { buildWhatsAppLink, validateInquiryInput } from '../utils/validation';

interface InquiryFormProps {
  mode: 'contact' | 'quote';
  defaultService?: string;
}

const SERVICE_OPTIONS = [
  'Digital Marketing',
  'Graphic Design',
  'Video Editing',
  'Web Development',
  'Full-Stack Brand & Growth Package',
];

const BUDGET_OPTIONS = [
  'To be scoped during Discovery',
  'Standard Package Tier',
  'Multi-Service Retainer',
  'Custom Enterprise Scope',
];

const TIMELINE_OPTIONS = [
  'Immediate (1–2 Weeks)',
  'Standard (3–6 Weeks)',
  'Flexible (1–3 Months)',
  'Ongoing Monthly Partnership',
];

export const InquiryForm: React.FC<InquiryFormProps> = ({ mode, defaultService = '' }) => {
  const { submitInquiry, contactConfig } = useCms();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [company, setCompany] = useState('');
  const [interestedService, setInterestedService] = useState(defaultService || 'Digital Marketing');
  const [budget, setBudget] = useState('To be scoped during Discovery');
  const [timeline, setTimeline] = useState('Standard (3–6 Weeks)');
  const [projectGoals, setProjectGoals] = useState('');
  const [projectDetails, setProjectDetails] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedResult, setSubmittedResult] = useState<{
    id: string;
    emailDispatched: boolean;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const payload = {
      inquiryType: mode,
      fullName,
      email,
      phone,
      whatsapp,
      company,
      interestedService,
      budget,
      timeline: mode === 'quote' ? timeline : '',
      projectGoals: mode === 'quote' ? projectGoals : '',
      projectDetails,
      websiteTrap,
    };

    const validation = validateInquiryInput(payload);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      const result = await submitInquiry(payload);
      setSubmittedResult(result);
      setFullName('');
      setEmail('');
      setPhone('');
      setWhatsapp('');
      setCompany('');
      setProjectGoals('');
      setProjectDetails('');
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? 'Unable to submit your inquiry right now. Please verify your connection and try again.'
          : 'Submission failed.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppLink(
    contactConfig.whatsappNumber,
    `Hello Brandline IT, I just submitted an inquiry (${interestedService}).`
  );

  if (submittedResult) {
    return (
      <div
        role="status"
        className="brand-surface rounded-2xl p-8 space-y-5"
        data-testid="inquiry-success"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#642D92] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-[#160535]">
              {mode === 'quote' ? 'Quote Request Received' : 'Message Received'}
            </h3>
            <p className="text-sm text-[#433262] leading-relaxed">
              Thank you for contacting Brandline IT. Your inquiry has been securely recorded under
              reference <span className="font-mono font-semibold text-[#160535]">{submittedResult.id}</span> and
              queued for review by our team.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setSubmittedResult(null)}
            className="px-4 py-2.5 rounded-lg border border-[#642D92]/35 bg-[#F7F3FF] text-sm font-medium text-[#3B126B] hover:bg-[#EDE4FF] transition-colors cursor-pointer"
          >
            Submit Another Inquiry
          </button>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg brand-gradient text-sm font-semibold text-white"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              Continue on WhatsApp
            </a>
          )}
        </div>
      </div>
    );
  }

  const inputClass =
    'w-full px-4 py-3 rounded-lg bg-[#FBF9FF] border border-[#642D92]/20 text-sm text-[#160535] placeholder-[#6B5B8C]/70 focus:outline-none focus:border-[#642D92] focus:ring-2 focus:ring-[#642D92]/15 transition-colors';

  return (
    <form onSubmit={handleSubmit} noValidate className="brand-surface rounded-2xl p-6 sm:p-8 space-y-5">
      {/* Honeypot spam protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`websiteTrap-${mode}`}>Website</label>
        <input
          id={`websiteTrap-${mode}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteTrap}
          onChange={(e) => setWebsiteTrap(e.target.value)}
        />
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
        >
          <AlertCircle className="w-5 h-5 shrink-0 text-red-600" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {fieldErrors.form && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
        >
          <AlertCircle className="w-5 h-5 shrink-0 text-red-600" aria-hidden="true" />
          <span>{fieldErrors.form}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`fullName-${mode}`} className="block text-sm font-medium text-[#160535] mb-1.5">
            Full Name <span className="text-[#642D92]">*</span>
          </label>
          <input
            id={`fullName-${mode}`}
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor={`email-${mode}`} className="block text-sm font-medium text-[#160535] mb-1.5">
            Email Address <span className="text-[#642D92]">*</span>
          </label>
          <input
            id={`email-${mode}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={inputClass}
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor={`phone-${mode}`} className="block text-sm font-medium text-[#160535] mb-1.5">
            Phone Number <span className="text-[#642D92]">*</span>
          </label>
          <input
            id={`phone-${mode}`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 555 000 0000"
            className={inputClass}
          />
          {fieldErrors.phone && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor={`whatsapp-${mode}`} className="block text-sm font-medium text-[#160535] mb-1.5">
            WhatsApp Number
          </label>
          <input
            id={`whatsapp-${mode}`}
            type="tel"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="Optional WhatsApp contact"
            className={inputClass}
          />
          {fieldErrors.whatsapp && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.whatsapp}</p>
          )}
        </div>

        <div>
          <label htmlFor={`company-${mode}`} className="block text-sm font-medium text-[#160535] mb-1.5">
            Company Name <span className="text-xs text-[#635285]">(Optional)</span>
          </label>
          <input
            id={`company-${mode}`}
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Organization or brand name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`service-${mode}`} className="block text-sm font-medium text-[#160535] mb-1.5">
            Interested Service <span className="text-[#642D92]">*</span>
          </label>
          <select
            id={`service-${mode}`}
            value={interestedService}
            onChange={(e) => setInterestedService(e.target.value)}
            className={inputClass}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.interestedService && (
            <p className="mt-1.5 text-xs text-red-700">{fieldErrors.interestedService}</p>
          )}
        </div>

        <div>
          <label htmlFor={`budget-${mode}`} className="block text-sm font-medium text-[#160535] mb-1.5">
            Project Budget
          </label>
          <select
            id={`budget-${mode}`}
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={inputClass}
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {mode === 'quote' && (
          <div>
            <label htmlFor="timeline-quote" className="block text-sm font-medium text-[#160535] mb-1.5">
              Target Timeline
            </label>
            <select
              id="timeline-quote"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              className={inputClass}
            >
              {TIMELINE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {mode === 'quote' && (
        <div>
          <label htmlFor="projectGoals-quote" className="block text-sm font-medium text-[#160535] mb-1.5">
            Primary Business Goals
          </label>
          <input
            id="projectGoals-quote"
            type="text"
            value={projectGoals}
            onChange={(e) => setProjectGoals(e.target.value)}
            placeholder="e.g., Launch corporate website, establish brand identity, grow social leads"
            className={inputClass}
          />
        </div>
      )}

      <div>
        <label htmlFor={`details-${mode}`} className="block text-sm font-medium text-[#160535] mb-1.5">
          Project Details <span className="text-[#642D92]">*</span>
        </label>
        <textarea
          id={`details-${mode}`}
          rows={5}
          required
          value={projectDetails}
          onChange={(e) => setProjectDetails(e.target.value)}
          placeholder="Tell us about your deliverables, goals, and any reference links..."
          className={inputClass}
        />
        {fieldErrors.projectDetails && (
          <p className="mt-1.5 text-xs text-red-700">{fieldErrors.projectDetails}</p>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg brand-gradient text-sm font-semibold text-white hover:brightness-110 disabled:opacity-60 transition-all cursor-pointer shadow-md shadow-[#3B126B]/20"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
          <span>
            {submitting
              ? 'Submitting...'
              : mode === 'quote'
              ? 'Request Project Quote'
              : 'Send Inquiry'}
          </span>
        </button>
        <p className="text-xs text-[#635285]">
          All inquiries are stored securely and reviewed directly by our team.
        </p>
      </div>
    </form>
  );
};
