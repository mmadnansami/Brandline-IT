import React, { useState } from 'react';
import { CheckCircle2, Save } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import type {
  AboutConfigData,
  AnalyticsConfigData,
  ContactConfigData,
  HomeConfigData,
  LegalConfigData,
} from '../../types/cms';

export const AdminSiteSettingsPanel: React.FC = () => {
  const {
    homeConfig,
    aboutConfig,
    contactConfig,
    legalConfig,
    analyticsConfig,
    saveSiteConfig,
  } = useCms();

  const [section, setSection] = useState<'home' | 'about' | 'contact' | 'legal' | 'analytics'>('home');
  const [homeDraft, setHomeDraft] = useState<HomeConfigData>(homeConfig);
  const [aboutDraft, setAboutDraft] = useState<AboutConfigData>(aboutConfig);
  const [contactDraft, setContactDraft] = useState<ContactConfigData>(contactConfig);
  const [legalDraft, setLegalDraft] = useState<LegalConfigData>(legalConfig);
  const [analyticsDraft, setAnalyticsDraft] = useState<AnalyticsConfigData>(analyticsConfig);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#642D92]/25 text-sm text-[#160535] placeholder-[#6B5B8C]/70 focus:outline-none focus:border-[#642D92]';

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMsg('');
    try {
      if (section === 'home') await saveSiteConfig('home', homeDraft);
      if (section === 'about') await saveSiteConfig('about', aboutDraft);
      if (section === 'contact') await saveSiteConfig('contact', contactDraft);
      if (section === 'legal') await saveSiteConfig('legal', legalDraft);
      if (section === 'analytics') await saveSiteConfig('analytics', analyticsDraft);
      setSavedMsg('Changes saved.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#160535]">Site Pages &amp; Configuration</h2>
          <p className="text-xs text-[#433262]">
            Edit Homepage copy &amp; stats, About Us profile, Contact &amp; Social links, Legal pages, and Analytics IDs.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#F3ECFF] border border-[#642D92]/15">
          {(
            [
              { id: 'home', label: 'Homepage' },
              { id: 'about', label: 'About Us' },
              { id: 'contact', label: 'Contact & Social' },
              { id: 'legal', label: 'Legal' },
              { id: 'analytics', label: 'SEO & Analytics' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setSection(tab.id);
                setSavedMsg('');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                section === tab.id
                  ? 'brand-gradient text-white shadow-sm'
                  : 'text-[#3B126B] hover:text-[#160535] hover:bg-white/70'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-2xl bg-[#F7F3FF] border border-[#642D92]/15 p-6 space-y-5"
      >
        {section === 'home' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">Hero Headline</label>
                <input
                  type="text"
                  value={homeDraft.heroHeadline}
                  onChange={(e) => setHomeDraft({ ...homeDraft, heroHeadline: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">Services Headline</label>
                <input
                  type="text"
                  value={homeDraft.servicesHeadline}
                  onChange={(e) => setHomeDraft({ ...homeDraft, servicesHeadline: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Hero Supporting Text</label>
              <textarea
                rows={2}
                value={homeDraft.heroSubtitle}
                onChange={(e) => setHomeDraft({ ...homeDraft, heroSubtitle: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Company Intro Copy</label>
              <textarea
                rows={3}
                value={homeDraft.introBody}
                onChange={(e) => setHomeDraft({ ...homeDraft, introBody: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="space-y-2 pt-2">
              <p className="text-xs font-semibold text-[#642D92]">Editable Statistics</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {homeDraft.stats.map((st, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white border border-[#642D92]/15 space-y-2">
                    <input
                      type="text"
                      value={st.label}
                      onChange={(e) => {
                        const next = [...homeDraft.stats];
                        next[idx] = { ...next[idx], label: e.target.value };
                        setHomeDraft({ ...homeDraft, stats: next });
                      }}
                      placeholder="Label"
                      className={inputClass}
                    />
                    <input
                      type="text"
                      value={st.value}
                      onChange={(e) => {
                        const next = [...homeDraft.stats];
                        next[idx] = { ...next[idx], value: e.target.value };
                        setHomeDraft({ ...homeDraft, stats: next });
                      }}
                      placeholder="Verified Value"
                      className={inputClass}
                    />
                    <input
                      type="text"
                      value={st.note}
                      onChange={(e) => {
                        const next = [...homeDraft.stats];
                        next[idx] = { ...next[idx], note: e.target.value };
                        setHomeDraft({ ...homeDraft, stats: next });
                      }}
                      placeholder="Supporting Note"
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Final CTA Headline</label>
              <input
                type="text"
                value={homeDraft.finalCtaHeadline}
                onChange={(e) => setHomeDraft({ ...homeDraft, finalCtaHeadline: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
        )}

        {section === 'about' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">About Headline</label>
              <input
                type="text"
                value={aboutDraft.headline}
                onChange={(e) => setAboutDraft({ ...aboutDraft, headline: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Our Story</label>
              <textarea
                rows={4}
                value={aboutDraft.story}
                onChange={(e) => setAboutDraft({ ...aboutDraft, story: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">Mission</label>
                <textarea
                  rows={3}
                  value={aboutDraft.mission}
                  onChange={(e) => setAboutDraft({ ...aboutDraft, mission: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">Vision</label>
                <textarea
                  rows={3}
                  value={aboutDraft.vision}
                  onChange={(e) => setAboutDraft({ ...aboutDraft, vision: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Our Commitment</label>
              <textarea
                rows={3}
                value={aboutDraft.commitmentStatement}
                onChange={(e) =>
                  setAboutDraft({ ...aboutDraft, commitmentStatement: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>
        )}

        {section === 'contact' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Contact Email</label>
              <input
                type="email"
                value={contactDraft.email}
                onChange={(e) => setContactDraft({ ...contactDraft, email: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Primary Phone Number</label>
              <input
                type="text"
                value={contactDraft.phone}
                onChange={(e) => setContactDraft({ ...contactDraft, phone: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Secondary Phone Number</label>
              <input
                type="text"
                value={contactDraft.secondaryPhone}
                onChange={(e) =>
                  setContactDraft({ ...contactDraft, secondaryPhone: e.target.value })
                }
                placeholder="+8801..."
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">
                WhatsApp Number (with country code)
              </label>
              <input
                type="text"
                value={contactDraft.whatsappNumber}
                onChange={(e) => setContactDraft({ ...contactDraft, whatsappNumber: e.target.value })}
                placeholder="+8801..."
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Business Hours</label>
              <input
                type="text"
                value={contactDraft.businessHours}
                onChange={(e) => setContactDraft({ ...contactDraft, businessHours: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#160535] mb-1">Office Address Note</label>
              <input
                type="text"
                value={contactDraft.officeAddressNote}
                onChange={(e) =>
                  setContactDraft({ ...contactDraft, officeAddressNote: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">LinkedIn URL</label>
              <input
                type="url"
                value={contactDraft.socialLinks.linkedin}
                onChange={(e) =>
                  setContactDraft({
                    ...contactDraft,
                    socialLinks: { ...contactDraft.socialLinks, linkedin: e.target.value },
                  })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Facebook URL</label>
              <input
                type="url"
                value={contactDraft.socialLinks.facebook}
                onChange={(e) =>
                  setContactDraft({
                    ...contactDraft,
                    socialLinks: { ...contactDraft.socialLinks, facebook: e.target.value },
                  })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Instagram URL</label>
              <input
                type="url"
                value={contactDraft.socialLinks.instagram}
                onChange={(e) =>
                  setContactDraft({
                    ...contactDraft,
                    socialLinks: { ...contactDraft.socialLinks, instagram: e.target.value },
                  })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">YouTube URL</label>
              <input
                type="url"
                value={contactDraft.socialLinks.youtube}
                onChange={(e) =>
                  setContactDraft({
                    ...contactDraft,
                    socialLinks: { ...contactDraft.socialLinks, youtube: e.target.value },
                  })
                }
                className={inputClass}
              />
            </div>
          </div>
        )}

        {section === 'legal' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Privacy Policy Body</label>
              <textarea
                rows={6}
                value={legalDraft.privacyPolicyBody}
                onChange={(e) =>
                  setLegalDraft({ ...legalDraft, privacyPolicyBody: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Terms &amp; Conditions Body</label>
              <textarea
                rows={6}
                value={legalDraft.termsBody}
                onChange={(e) => setLegalDraft({ ...legalDraft, termsBody: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
        )}

        {section === 'analytics' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">
                Google Analytics Measurement ID
              </label>
              <input
                type="text"
                value={analyticsDraft.googleAnalyticsId}
                onChange={(e) =>
                  setAnalyticsDraft({ ...analyticsDraft, googleAnalyticsId: e.target.value })
                }
                placeholder="G-XXXXXXXXXX"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">
                Google Search Console Verification
              </label>
              <input
                type="text"
                value={analyticsDraft.searchConsoleMeta}
                onChange={(e) =>
                  setAnalyticsDraft({ ...analyticsDraft, searchConsoleMeta: e.target.value })
                }
                placeholder="Verification token"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Meta Pixel ID</label>
              <input
                type="text"
                value={analyticsDraft.metaPixelId}
                onChange={(e) =>
                  setAnalyticsDraft({ ...analyticsDraft, metaPixelId: e.target.value })
                }
                placeholder="Pixel ID"
                className={inputClass}
              />
            </div>
          </div>
        )}

        <div className="flex items-center gap-4 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{saving ? 'Saving...' : 'Save Configuration'}</span>
          </button>
          {savedMsg && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#642D92]">
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{savedMsg}</span>
            </span>
          )}
        </div>
      </form>
    </div>
  );
};
