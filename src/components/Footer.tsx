import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MessageSquare } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { OFFICIAL_LOGO_PATH } from '../content/defaultContent';
import { buildWhatsAppLink, sanitizeSafeUrl } from '../utils/validation';

export const Footer: React.FC = () => {
  const { contactConfig, customPages } = useCms();
  const whatsappUrl = buildWhatsAppLink(
    contactConfig.whatsappNumber,
    'Hello Brandline IT, I would like to discuss a project.'
  );

  const footerCustomPages = customPages.filter((p) => p.published && p.showInFooter);

  const socialEntries = [
    { name: 'LinkedIn', url: sanitizeSafeUrl(contactConfig.socialLinks.linkedin) },
    { name: 'Facebook', url: sanitizeSafeUrl(contactConfig.socialLinks.facebook) },
    { name: 'Instagram', url: sanitizeSafeUrl(contactConfig.socialLinks.instagram) },
    { name: 'YouTube', url: sanitizeSafeUrl(contactConfig.socialLinks.youtube) },
    { name: 'X', url: sanitizeSafeUrl(contactConfig.socialLinks.x) },
  ].filter((item) => Boolean(item.url));

  return (
    <footer className="bg-[#1D053D] border-t border-[#642D92]/40 text-[#DDD0F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block" aria-label="Brandline IT Home">
              <img
                src={OFFICIAL_LOGO_PATH}
                alt="Brandline IT — Digital Solution, Real Growth"
                className="h-12 sm:h-14 w-auto max-w-[230px] object-contain"
              />
            </Link>
            <p className="text-sm font-semibold text-white">
              Brandline IT · Digital Solution, Real Growth
            </p>
            <p className="text-sm text-[#DDD0F2] leading-relaxed max-w-sm">
              An IT solutions and digital creative agency combining strategic digital marketing,
              brand design, video production, and modern web development.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-sm font-semibold text-white">Company</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-white transition-colors">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/process" className="hover:text-white transition-colors">
                  Our Process
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white transition-colors">
                  Pricing &amp; Packages
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition-colors">
                  Blog / Insights
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              {footerCustomPages.map((pg) => (
                <li key={pg.id}>
                  <Link to={`/p/${pg.slug}`} className="hover:text-white transition-colors">
                    {pg.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-white">Core Services</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services Overview
                </Link>
              </li>
              <li>
                <Link
                  to="/services/digital-marketing"
                  className="hover:text-white transition-colors"
                >
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link
                  to="/services/graphic-design"
                  className="hover:text-white transition-colors"
                >
                  Graphic Design
                </Link>
              </li>
              <li>
                <Link
                  to="/services/video-editing"
                  className="hover:text-white transition-colors"
                >
                  Video Editing
                </Link>
              </li>
              <li>
                <Link
                  to="/services/web-development"
                  className="hover:text-white transition-colors"
                >
                  Web Development
                </Link>
              </li>
              <li>
                <Link to="/get-a-quote" className="text-[#C49CF0] hover:text-white font-medium transition-colors">
                  Get a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-sm font-semibold text-white">Contact</h2>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C49CF0] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${contactConfig.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {contactConfig.email}
                </a>
              </li>
              {contactConfig.phone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#C49CF0] shrink-0" aria-hidden="true" />
                  <a
                    href={`tel:${contactConfig.phone.replace(/\s+/g, '')}`}
                    className="hover:text-white transition-colors"
                  >
                    {contactConfig.phone}
                  </a>
                </li>
              )}
              {contactConfig.secondaryPhone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#C49CF0] shrink-0" aria-hidden="true" />
                  <a
                    href={`tel:${contactConfig.secondaryPhone.replace(/\s+/g, '')}`}
                    className="hover:text-white transition-colors"
                  >
                    {contactConfig.secondaryPhone}
                  </a>
                </li>
              )}
              {whatsappUrl && (
                <li className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-[#C49CF0] shrink-0" aria-hidden="true" />
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp Consultation
                  </a>
                </li>
              )}
            </ul>
            <p className="text-xs text-[#DDD0F2]/80 pt-1">{contactConfig.businessHours}</p>
            {socialEntries.length > 0 && (
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
                {socialEntries.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#DDD0F2] hover:text-white underline underline-offset-4"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#9A65CE]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#DDD0F2]/80">
          <p>© {new Date().getFullYear()} Brandline IT. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
