import React from 'react';
import { Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { buildWhatsAppLink } from '../utils/validation';
import { InquiryForm } from '../components/InquiryForm';
import { SeoHead } from '../components/SeoHead';

export const ContactPage: React.FC = () => {
  const { contactConfig } = useCms();
  const whatsappUrl = buildWhatsAppLink(
    contactConfig.whatsappNumber,
    'Hello Brandline IT, I would like to get in touch regarding a project.'
  );

  return (
    <>
      <SeoHead
        title="Contact Us — Brandline IT"
        description="Reach Brandline IT to discuss Digital Marketing, Graphic Design, Video Editing, or Web Development projects."
        canonicalPath="/contact"
      />

      <section className="py-16 lg:py-24 bg-white border-b border-[#642D92]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#160535] max-w-3xl text-balance">
            Let&rsquo;s Discuss Your Next Digital Initiative.
          </h1>
          <p className="text-base text-[#433262] max-w-2xl leading-relaxed">
            Send us your inquiry using the form below or connect through our direct contact
            channels.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#F7F3FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_12px_rgba(59,18,107,0.04)] space-y-5">
              <h2 className="text-xl font-bold text-[#160535]">Direct Contact</h2>

              <div className="space-y-4 text-sm text-[#433262]">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#642D92] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block text-xs text-[#635285]">Email</span>
                    <a
                      href={`mailto:${contactConfig.email}`}
                      className="text-[#160535] font-medium hover:text-[#642D92] break-all"
                    >
                      {contactConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#642D92] shrink-0 mt-1" aria-hidden="true" />
                  <div className="space-y-0.5">
                    <span className="block text-xs text-[#635285]">Phone</span>
                    <a
                      href={`tel:${contactConfig.phone.replace(/[^\d+]/g, '')}`}
                      className="block text-[#160535] font-medium hover:text-[#642D92]"
                    >
                      {contactConfig.phone}
                    </a>
                    {contactConfig.secondaryPhone && (
                      <a
                        href={`tel:${contactConfig.secondaryPhone.replace(/[^\d+]/g, '')}`}
                        className="block text-[#160535] font-medium hover:text-[#642D92]"
                      >
                        {contactConfig.secondaryPhone}
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#642D92] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block text-xs text-[#635285]">Business Hours</span>
                    <span className="text-[#160535] font-medium">{contactConfig.businessHours}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#642D92] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <span className="block text-xs text-[#635285]">Office</span>
                    <span className="text-[#160535] font-medium">
                      {contactConfig.officeAddressNote}
                    </span>
                  </div>
                </div>
              </div>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-lg brand-gradient text-sm font-semibold text-white shadow-md shadow-[#3B126B]/20 hover:brightness-110 transition-all"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-8">
            <InquiryForm mode="contact" />
          </div>
        </div>
      </section>
    </>
  );
};
