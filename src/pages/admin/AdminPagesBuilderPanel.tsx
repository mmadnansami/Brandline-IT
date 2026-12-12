import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  Copy,
  Edit3,
  ExternalLink,
  FilePlus2,
  Globe,
  Layers,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { CORE_PAGE_KEYS } from '../../content/defaultContent';
import { normalizePageSlug } from '../../utils/validation';
import type {
  AboutConfigData,
  ContactConfigData,
  CorePageConfig,
  CorePageKey,
  CustomPageItem,
  HomeConfigData,
  LegalConfigData,
  PageSection,
  PageSectionCard,
  PageSectionType,
} from '../../types/cms';
import { GalleryUrlsEditor, ImageUploader } from './AdminImagePicker';

const inputClass =
  'w-full px-3.5 py-2 rounded-lg bg-white border border-[#642D92]/25 text-xs sm:text-sm text-[#160535] placeholder-[#6B5B8C]/70 focus:outline-none focus:border-[#642D92]';

const SECTION_LABELS: Record<PageSectionType, string> = {
  hero: 'Hero Banner',
  text_image: 'Text + Image Split',
  cards_grid: 'Cards Grid',
  gallery: 'Photo Gallery',
  rich_text: 'Rich Text Article',
  cta_banner: 'CTA Banner',
};

const QUICK_BLOCK_TYPES: PageSectionType[] = [
  'hero',
  'text_image',
  'cards_grid',
  'gallery',
  'rich_text',
  'cta_banner',
];

function createEmptySection(type: PageSectionType): PageSection {
  const id = `sec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  return {
    id,
    type,
    heading: type === 'hero' ? 'New Page Headline' : 'Section Heading',
    subheading: '',
    body: type === 'rich_text' || type === 'text_image' ? 'Write section content here.' : '',
    imageUrl: '',
    galleryUrls: [],
    ctaLabel: type === 'hero' || type === 'cta_banner' ? 'Get Started' : '',
    ctaUrl: type === 'hero' || type === 'cta_banner' ? '/get-a-quote' : '',
    cards:
      type === 'cards_grid'
        ? [
            {
              id: `card-${Date.now()}`,
              title: 'Feature Highlight',
              description: 'Describe this highlight clearly.',
              imageUrl: '',
              linkLabel: '',
              linkUrl: '',
            },
          ]
        : [],
  };
}

interface PageBlocksEditorProps {
  sections: PageSection[];
  onChange: (next: PageSection[]) => void;
  title?: string;
  subtitle?: string;
}

const PageBlocksEditor: React.FC<PageBlocksEditorProps> = ({
  sections,
  onChange,
  title = 'Page Content Blocks',
  subtitle = 'Add, reorder, duplicate, or edit WordPress-style modular content blocks.',
}) => {
  const addSection = (type: PageSectionType) => {
    onChange([...sections, createEmptySection(type)]);
  };

  const updateSection = (idx: number, patch: Partial<PageSection>) => {
    const next = [...sections];
    next[idx] = { ...next[idx], ...patch };
    onChange(next);
  };

  const moveSection = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= sections.length) return;
    const next = [...sections];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    onChange(next);
  };

  const duplicateSection = (idx: number) => {
    const src = sections[idx];
    const clone: PageSection = {
      ...src,
      id: `sec-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      cards: (src.cards || []).map((c, cIdx) => ({
        ...c,
        id: `card-${Date.now()}-${cIdx}`,
      })),
    };
    const next = [...sections];
    next.splice(idx + 1, 0, clone);
    onChange(next);
  };

  const removeSection = (idx: number) => {
    onChange(sections.filter((_, i) => i !== idx));
  };

  const addCardToSection = (secIdx: number) => {
    const sec = sections[secIdx];
    const newCard: PageSectionCard = {
      id: `card-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      title: 'New Card',
      description: 'Card description',
      imageUrl: '',
      linkLabel: '',
      linkUrl: '',
    };
    updateSection(secIdx, { cards: [...sec.cards, newCard] });
  };

  return (
    <div className="space-y-4 pt-3 border-t border-[#642D92]/15">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h4 className="text-sm font-bold text-[#160535]">
              {title} ({sections.length})
            </h4>
            <p className="text-xs text-[#433262]">{subtitle}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 pt-1">
          {QUICK_BLOCK_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => addSection(type)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#642D92]/25 bg-white text-xs font-semibold text-[#3B126B] hover:bg-[#EDE4FF] hover:border-[#642D92]/50 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 text-[#642D92]" />
              <span>{SECTION_LABELS[type]}</span>
            </button>
          ))}
        </div>
      </div>

      {sections.length === 0 ? (
        <div className="p-6 rounded-xl bg-white border border-dashed border-[#642D92]/30 text-center space-y-1">
          <p className="text-xs font-semibold text-[#160535]">No custom blocks added yet</p>
          <p className="text-xs text-[#433262]">
            Click any block button above to insert sections onto this page.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {sections.map((sec, secIdx) => (
            <div
              key={sec.id}
              className="p-5 rounded-xl bg-white border border-[#642D92]/20 space-y-4 shadow-xs"
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#642D92]/12">
                <span className="text-xs font-bold text-[#642D92]">
                  {SECTION_LABELS[sec.type]}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Move block up"
                    disabled={secIdx === 0}
                    onClick={() => moveSection(secIdx, -1)}
                    className="p-1.5 rounded-lg border border-[#642D92]/20 text-[#3B126B] disabled:opacity-35 hover:bg-[#EDE4FF] cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Move block down"
                    disabled={secIdx === sections.length - 1}
                    onClick={() => moveSection(secIdx, 1)}
                    className="p-1.5 rounded-lg border border-[#642D92]/20 text-[#3B126B] disabled:opacity-35 hover:bg-[#EDE4FF] cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Duplicate block"
                    onClick={() => duplicateSection(secIdx)}
                    className="p-1.5 rounded-lg border border-[#642D92]/20 text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Delete block"
                    onClick={() => removeSection(secIdx)}
                    className="p-1.5 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#160535] mb-1">Heading</label>
                  <input
                    type="text"
                    value={sec.heading}
                    onChange={(e) => updateSection(secIdx, { heading: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#160535] mb-1">
                    Subheading
                  </label>
                  <input
                    type="text"
                    value={sec.subheading}
                    onChange={(e) => updateSection(secIdx, { subheading: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              {(sec.type === 'hero' ||
                sec.type === 'text_image' ||
                sec.type === 'rich_text' ||
                sec.type === 'cta_banner') && (
                <div>
                  <label className="block text-xs font-semibold text-[#160535] mb-1">
                    Body Content
                  </label>
                  <textarea
                    rows={3}
                    value={sec.body}
                    onChange={(e) => updateSection(secIdx, { body: e.target.value })}
                    className={inputClass}
                  />
                </div>
              )}

              {(sec.type === 'hero' || sec.type === 'text_image') && (
                <ImageUploader
                  label="Section Image"
                  value={sec.imageUrl}
                  onChange={(url) => updateSection(secIdx, { imageUrl: url })}
                />
              )}

              {sec.type === 'gallery' && (
                <GalleryUrlsEditor
                  label="Gallery Images"
                  urls={sec.galleryUrls || []}
                  onChange={(urls) => updateSection(secIdx, { galleryUrls: urls })}
                />
              )}

              {(sec.type === 'hero' ||
                sec.type === 'text_image' ||
                sec.type === 'rich_text' ||
                sec.type === 'cta_banner') && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#160535] mb-1">
                      CTA Button Label
                    </label>
                    <input
                      type="text"
                      value={sec.ctaLabel}
                      onChange={(e) => updateSection(secIdx, { ctaLabel: e.target.value })}
                      placeholder="Optional button text"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#160535] mb-1">
                      CTA Link URL
                    </label>
                    <input
                      type="text"
                      value={sec.ctaUrl}
                      onChange={(e) => updateSection(secIdx, { ctaUrl: e.target.value })}
                      placeholder="/contact or https://..."
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              {sec.type === 'cards_grid' && (
                <div className="space-y-3 pt-2 border-t border-[#642D92]/12">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#160535]">
                      Grid Cards ({sec.cards.length})
                    </span>
                    <button
                      type="button"
                      onClick={() => addCardToSection(secIdx)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#642D92]/30 bg-[#F7F3FF] text-xs font-semibold text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Card</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {sec.cards.map((card, cardIdx) => (
                      <div
                        key={card.id}
                        className="p-3.5 rounded-xl bg-[#F7F3FF] border border-[#642D92]/15 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <input
                            type="text"
                            placeholder="Card Title"
                            value={card.title}
                            onChange={(e) => {
                              const nextCards = [...sec.cards];
                              nextCards[cardIdx] = { ...nextCards[cardIdx], title: e.target.value };
                              updateSection(secIdx, { cards: nextCards });
                            }}
                            className={inputClass}
                          />
                          <button
                            type="button"
                            aria-label="Remove card"
                            onClick={() =>
                              updateSection(secIdx, {
                                cards: sec.cards.filter((_, i) => i !== cardIdx),
                              })
                            }
                            className="p-1.5 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <textarea
                          rows={2}
                          placeholder="Card Description"
                          value={card.description}
                          onChange={(e) => {
                            const nextCards = [...sec.cards];
                            nextCards[cardIdx] = {
                              ...nextCards[cardIdx],
                              description: e.target.value,
                            };
                            updateSection(secIdx, { cards: nextCards });
                          }}
                          className={inputClass}
                        />
                        <ImageUploader
                          label="Card Image (optional)"
                          value={card.imageUrl || ''}
                          onChange={(url) => {
                            const nextCards = [...sec.cards];
                            nextCards[cardIdx] = { ...nextCards[cardIdx], imageUrl: url };
                            updateSection(secIdx, { cards: nextCards });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

interface AdminPagesBuilderPanelProps {
  onJumpToTab?: (
    tab: 'services' | 'portfolio' | 'case_studies' | 'pricing' | 'faqs' | 'blog'
  ) => void;
}

const RELATED_COLLECTION_TAB: Partial<
  Record<
    CorePageKey,
    { tab: 'services' | 'portfolio' | 'case_studies' | 'pricing' | 'faqs' | 'blog'; label: string }
  >
> = {
  services: { tab: 'services', label: 'Manage Services Items' },
  portfolio: { tab: 'portfolio', label: 'Manage Portfolio Projects' },
  'case-studies': { tab: 'case_studies', label: 'Manage Case Studies' },
  pricing: { tab: 'pricing', label: 'Manage Pricing Packages' },
  faq: { tab: 'faqs', label: 'Manage FAQ Entries' },
  blog: { tab: 'blog', label: 'Manage Blog Posts' },
};

export const AdminPagesBuilderPanel: React.FC<AdminPagesBuilderPanelProps> = ({ onJumpToTab }) => {
  const {
    homeConfig,
    aboutConfig,
    contactConfig,
    legalConfig,
    pagesConfig,
    customPages,
    saveSiteConfig,
    upsertDocument,
    deleteCmsDocument,
  } = useCms();

  const [filterMode, setFilterMode] = useState<
    'all' | 'core' | 'custom' | 'published' | 'draft'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Custom page editing state
  const [editingCustom, setEditingCustom] = useState<CustomPageItem | null>(null);

  // Core page editing state
  const [editingCoreKey, setEditingCoreKey] = useState<CorePageKey | null>(null);
  const [corePageDraft, setCorePageDraft] = useState<CorePageConfig | null>(null);
  const [homeDraft, setHomeDraft] = useState<HomeConfigData>(homeConfig);
  const [aboutDraft, setAboutDraft] = useState<AboutConfigData>(aboutConfig);
  const [contactDraft, setContactDraft] = useState<ContactConfigData>(contactConfig);
  const [legalDraft, setLegalDraft] = useState<LegalConfigData>(legalConfig);

  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  const startNewPage = () => {
    setNotice('');
    setEditingCoreKey(null);
    setCorePageDraft(null);
    setEditingCustom({
      id: `page-${Date.now()}`,
      slug: '',
      title: '',
      seoTitle: '',
      seoDescription: '',
      showInNav: false,
      showInFooter: true,
      published: true,
      order: customPages.length + 1,
      sections: [createEmptySection('hero')],
    });
  };

  const openCoreEditor = (key: CorePageKey) => {
    setNotice('');
    setEditingCustom(null);
    setEditingCoreKey(key);
    setCorePageDraft({ ...pagesConfig[key] });
    setHomeDraft({ ...homeConfig });
    setAboutDraft({ ...aboutConfig });
    setContactDraft({ ...contactConfig });
    setLegalDraft({ ...legalConfig });
  };

  const duplicateCustomPage = async (pg: CustomPageItem) => {
    const newId = `page-${Date.now()}`;
    const copyTitle = `${pg.title} (Copy)`;
    const cleanSlug = normalizePageSlug(`${pg.slug}-copy`);
    await upsertDocument('custom_pages', newId, {
      slug: cleanSlug,
      title: copyTitle,
      seoTitle: pg.seoTitle ? `${pg.seoTitle} (Copy)` : `${copyTitle} — Brandline IT`,
      seoDescription: pg.seoDescription,
      showInNav: false,
      showInFooter: false,
      published: false,
      order: customPages.length + 1,
      sections: pg.sections.map((s, idx) => ({
        ...s,
        id: `sec-${Date.now()}-${idx}`,
      })),
    });
    setNotice(`Duplicated "${pg.title}" as a draft (/p/${cleanSlug}).`);
  };

  const handleSaveCustomPage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCustom) return;
    setSaving(true);
    setNotice('');
    try {
      const cleanSlug = normalizePageSlug(editingCustom.slug || editingCustom.title);
      await upsertDocument('custom_pages', editingCustom.id, {
        slug: cleanSlug,
        title: editingCustom.title,
        seoTitle: editingCustom.seoTitle || `${editingCustom.title} — Brandline IT`,
        seoDescription: editingCustom.seoDescription || editingCustom.title,
        showInNav: editingCustom.showInNav,
        showInFooter: editingCustom.showInFooter,
        published: editingCustom.published,
        order: Number(editingCustom.order) || 1,
        sections: editingCustom.sections,
      });
      setNotice(`Saved page "${editingCustom.title}" (/p/${cleanSlug}).`);
      setEditingCustom(null);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveCorePage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCoreKey || !corePageDraft) return;
    setSaving(true);
    setNotice('');
    try {
      const updatedPages = {
        ...pagesConfig,
        [editingCoreKey]: corePageDraft,
      };
      await saveSiteConfig('pages', updatedPages);

      if (editingCoreKey === 'home') {
        await saveSiteConfig('home', homeDraft);
      } else if (editingCoreKey === 'about') {
        await saveSiteConfig('about', aboutDraft);
      } else if (editingCoreKey === 'contact') {
        await saveSiteConfig('contact', contactDraft);
      } else if (
        editingCoreKey === 'privacy-policy' ||
        editingCoreKey === 'terms-and-conditions'
      ) {
        await saveSiteConfig('legal', legalDraft);
      }

      setNotice(`Updated "${corePageDraft.label}" page (${corePageDraft.route}).`);
      setEditingCoreKey(null);
      setCorePageDraft(null);
    } finally {
      setSaving(false);
    }
  };

  const unifiedRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const coreRows = CORE_PAGE_KEYS.map((key) => {
      const cfg = pagesConfig[key];
      return {
        kind: 'core' as const,
        key,
        title: cfg.label,
        route: cfg.route,
        published: true,
        blocksCount:
          (cfg.extraSections?.length || 0) +
          (key === 'home' ? 7 : key === 'about' ? 5 : 1),
        coreConfig: cfg,
      };
    });

    const customRows = customPages.map((pg) => ({
      kind: 'custom' as const,
      key: pg.id,
      title: pg.title,
      route: `/p/${pg.slug}`,
      published: pg.published,
      blocksCount: pg.sections.length,
      customPage: pg,
    }));

    const combined = [...coreRows, ...customRows];
    return combined.filter((row) => {
      if (filterMode === 'core' && row.kind !== 'core') return false;
      if (filterMode === 'custom' && row.kind !== 'custom') return false;
      if (filterMode === 'published' && !row.published) return false;
      if (filterMode === 'draft' && row.published) return false;
      if (
        q &&
        !row.title.toLowerCase().includes(q) &&
        !row.route.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [customPages, filterMode, pagesConfig, searchQuery]);

  // --- View 1: Core Page WordPress-style Editor ---
  if (editingCoreKey && corePageDraft) {
    const relatedCollection = RELATED_COLLECTION_TAB[editingCoreKey];
    const usesDedicatedHeadline =
      editingCoreKey === 'home' ||
      editingCoreKey === 'about' ||
      editingCoreKey === 'privacy-policy' ||
      editingCoreKey === 'terms-and-conditions';

    return (
      <form onSubmit={handleSaveCorePage} className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#642D92]/15">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setEditingCoreKey(null);
                setCorePageDraft(null);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#642D92]/25 bg-white text-xs font-semibold text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Pages</span>
            </button>
            <div>
              <h2 className="text-lg font-bold text-[#160535]">
                Edit Page: {corePageDraft.label}
              </h2>
              <p className="text-xs text-[#642D92] font-mono">{corePageDraft.route}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to={corePageDraft.route}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#642D92]/25 bg-white text-xs font-semibold text-[#3B126B] hover:bg-[#EDE4FF]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Page</span>
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
            >
              {saving ? 'Updating...' : 'Update Page'}
            </button>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/20 space-y-5">
          {/* Page Header & Content Fields */}
          {editingCoreKey === 'home' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#160535]">Home Sections &amp; Hero</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#160535] mb-1">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={homeDraft.heroHeadline}
                    onChange={(e) => setHomeDraft({ ...homeDraft, heroHeadline: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#160535] mb-1">
                    Services Section Title
                  </label>
                  <input
                    type="text"
                    value={homeDraft.servicesHeadline}
                    onChange={(e) =>
                      setHomeDraft({ ...homeDraft, servicesHeadline: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#160535] mb-1">
                    Primary Button Text
                  </label>
                  <input
                    type="text"
                    value={homeDraft.heroPrimaryCta}
                    onChange={(e) => setHomeDraft({ ...homeDraft, heroPrimaryCta: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#160535] mb-1">
                    Secondary Button Text
                  </label>
                  <input
                    type="text"
                    value={homeDraft.heroSecondaryCta}
                    onChange={(e) =>
                      setHomeDraft({ ...homeDraft, heroSecondaryCta: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  Hero Supporting Text
                </label>
                <textarea
                  rows={2}
                  value={homeDraft.heroSubtitle}
                  onChange={(e) => setHomeDraft({ ...homeDraft, heroSubtitle: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#160535] mb-1">
                    Intro Section Headline
                  </label>
                  <input
                    type="text"
                    value={homeDraft.introHeadline}
                    onChange={(e) => setHomeDraft({ ...homeDraft, introHeadline: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#160535] mb-1">
                    Final CTA Headline
                  </label>
                  <input
                    type="text"
                    value={homeDraft.finalCtaHeadline}
                    onChange={(e) =>
                      setHomeDraft({ ...homeDraft, finalCtaHeadline: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  Intro Description
                </label>
                <textarea
                  rows={3}
                  value={homeDraft.introBody}
                  onChange={(e) => setHomeDraft({ ...homeDraft, introBody: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  Services Section Subtitle
                </label>
                <textarea
                  rows={2}
                  value={homeDraft.servicesSubtitle}
                  onChange={(e) => setHomeDraft({ ...homeDraft, servicesSubtitle: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {editingCoreKey === 'about' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-[#160535]">About Page Content</h3>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">Headline</label>
                <input
                  type="text"
                  value={aboutDraft.headline}
                  onChange={(e) => setAboutDraft({ ...aboutDraft, headline: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">Subtitle</label>
                <textarea
                  rows={2}
                  value={aboutDraft.subtitle}
                  onChange={(e) => setAboutDraft({ ...aboutDraft, subtitle: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">Our Story</label>
                <textarea
                  rows={3}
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
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  Commitment Statement
                </label>
                <textarea
                  rows={2}
                  value={aboutDraft.commitmentStatement}
                  onChange={(e) =>
                    setAboutDraft({ ...aboutDraft, commitmentStatement: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {editingCoreKey === 'privacy-policy' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  Page Heading
                </label>
                <input
                  type="text"
                  value={legalDraft.privacyPolicyTitle}
                  onChange={(e) =>
                    setLegalDraft({ ...legalDraft, privacyPolicyTitle: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  Privacy Policy Content
                </label>
                <textarea
                  rows={8}
                  value={legalDraft.privacyPolicyBody}
                  onChange={(e) =>
                    setLegalDraft({ ...legalDraft, privacyPolicyBody: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {editingCoreKey === 'terms-and-conditions' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  Page Heading
                </label>
                <input
                  type="text"
                  value={legalDraft.termsTitle}
                  onChange={(e) => setLegalDraft({ ...legalDraft, termsTitle: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  Terms &amp; Conditions Content
                </label>
                <textarea
                  rows={8}
                  value={legalDraft.termsBody}
                  onChange={(e) => setLegalDraft({ ...legalDraft, termsBody: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {!usesDedicatedHeadline && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  Page Headline (H1)
                </label>
                <input
                  type="text"
                  value={corePageDraft.headline}
                  onChange={(e) =>
                    setCorePageDraft({ ...corePageDraft, headline: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  Page Subtitle / Intro Copy
                </label>
                <textarea
                  rows={2}
                  value={corePageDraft.subtitle}
                  onChange={(e) =>
                    setCorePageDraft({ ...corePageDraft, subtitle: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {editingCoreKey === 'contact' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#642D92]/15">
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  Contact Email
                </label>
                <input
                  type="email"
                  value={contactDraft.email}
                  onChange={(e) => setContactDraft({ ...contactDraft, email: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  Primary Phone
                </label>
                <input
                  type="text"
                  value={contactDraft.phone}
                  onChange={(e) => setContactDraft({ ...contactDraft, phone: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  Secondary Phone
                </label>
                <input
                  type="text"
                  value={contactDraft.secondaryPhone}
                  onChange={(e) =>
                    setContactDraft({ ...contactDraft, secondaryPhone: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  WhatsApp Number
                </label>
                <input
                  type="text"
                  value={contactDraft.whatsappNumber}
                  onChange={(e) =>
                    setContactDraft({ ...contactDraft, whatsappNumber: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {relatedCollection && onJumpToTab && (
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-white border border-[#642D92]/20">
              <div className="text-xs text-[#433262]">
                This page dynamically renders items from its dedicated collection.
              </div>
              <button
                type="button"
                onClick={() => onJumpToTab(relatedCollection.tab)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#642D92]/30 bg-[#F7F3FF] text-xs font-semibold text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{relatedCollection.label}</span>
              </button>
            </div>
          )}

          {/* SEO Settings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#642D92]/15">
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">SEO Title</label>
              <input
                type="text"
                value={corePageDraft.seoTitle}
                onChange={(e) => setCorePageDraft({ ...corePageDraft, seoTitle: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">
                SEO Meta Description
              </label>
              <input
                type="text"
                value={corePageDraft.seoDescription}
                onChange={(e) =>
                  setCorePageDraft({ ...corePageDraft, seoDescription: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>

          {/* Modular Extra Blocks */}
          <PageBlocksEditor
            title="Additional WordPress-Style Blocks"
            subtitle="Insert Hero Banners, Text + Image Splits, Card Grids, Galleries, Rich Text, or CTA Banners onto this page."
            sections={corePageDraft.extraSections}
            onChange={(next) => setCorePageDraft({ ...corePageDraft, extraSections: next })}
          />
        </div>
      </form>
    );
  }

  // --- View 2: Custom Page WordPress-style Editor ---
  if (editingCustom) {
    const previewSlug = editingCustom.slug
      ? normalizePageSlug(editingCustom.slug)
      : editingCustom.title
      ? normalizePageSlug(editingCustom.title)
      : '';

    return (
      <form onSubmit={handleSaveCustomPage} className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#642D92]/15">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setEditingCustom(null)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#642D92]/25 bg-white text-xs font-semibold text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Pages</span>
            </button>
            <div>
              <h2 className="text-lg font-bold text-[#160535]">
                {editingCustom.title ? `Edit Page: ${editingCustom.title}` : 'Create New Page'}
              </h2>
              {previewSlug && (
                <p className="text-xs text-[#642D92] font-mono">/p/{previewSlug}</p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {editingCustom.published && previewSlug && (
              <Link
                to={`/p/${previewSlug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#642D92]/25 bg-white text-xs font-semibold text-[#3B126B] hover:bg-[#EDE4FF]"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>View Page</span>
              </Link>
            )}
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
            >
              {saving
                ? 'Saving Page...'
                : editingCustom.published
                ? 'Save & Publish'
                : 'Save as Draft'}
            </button>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/20 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Page Title</label>
              <input
                required
                type="text"
                value={editingCustom.title}
                onChange={(e) => setEditingCustom({ ...editingCustom, title: e.target.value })}
                placeholder="e.g. Agency Showcase or Campaign Offer"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">
                Permalink Slug (serves at /p/slug)
              </label>
              <input
                type="text"
                value={editingCustom.slug}
                onChange={(e) => setEditingCustom({ ...editingCustom, slug: e.target.value })}
                placeholder="auto-generated-from-title"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">SEO Title</label>
              <input
                type="text"
                value={editingCustom.seoTitle}
                onChange={(e) => setEditingCustom({ ...editingCustom, seoTitle: e.target.value })}
                placeholder="Optional search engine title"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">
                SEO Meta Description
              </label>
              <input
                type="text"
                value={editingCustom.seoDescription}
                onChange={(e) =>
                  setEditingCustom({ ...editingCustom, seoDescription: e.target.value })
                }
                placeholder="Optional search description"
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#160535]">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editingCustom.published}
                onChange={(e) =>
                  setEditingCustom({ ...editingCustom, published: e.target.checked })
                }
              />
              <span>Published</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editingCustom.showInNav}
                onChange={(e) =>
                  setEditingCustom({ ...editingCustom, showInNav: e.target.checked })
                }
              />
              <span>Show in Top Navbar</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editingCustom.showInFooter}
                onChange={(e) =>
                  setEditingCustom({ ...editingCustom, showInFooter: e.target.checked })
                }
              />
              <span>Show in Footer</span>
            </label>
            <label className="inline-flex items-center gap-2">
              <span className="font-semibold">Menu Order:</span>
              <input
                type="number"
                min={1}
                value={editingCustom.order}
                onChange={(e) =>
                  setEditingCustom({ ...editingCustom, order: Number(e.target.value) || 1 })
                }
                className="w-20 px-2.5 py-1 rounded-lg bg-white border border-[#642D92]/25 text-xs text-[#160535]"
              />
            </label>
          </div>

          <PageBlocksEditor
            sections={editingCustom.sections}
            onChange={(next) => setEditingCustom({ ...editingCustom, sections: next })}
          />
        </div>
      </form>
    );
  }

  // --- View 3: WordPress-style "All Pages" Index ---
  const totalCount = CORE_PAGE_KEYS.length + customPages.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#160535]">All Pages</h2>
          <p className="text-xs text-[#433262]">
            Edit any existing website page or create new pages with modular WordPress-style blocks.
          </p>
        </div>
        <button
          type="button"
          onClick={startNewPage}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer shrink-0"
        >
          <FilePlus2 className="w-4 h-4" />
          <span>Add New Page</span>
        </button>
      </div>

      {notice && (
        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#642D92]">
          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          <span>{notice}</span>
        </p>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#F3ECFF] border border-[#642D92]/15">
          {(
            [
              { id: 'all', label: `All (${totalCount})` },
              { id: 'core', label: `Core Pages (${CORE_PAGE_KEYS.length})` },
              { id: 'custom', label: `Custom (${customPages.length})` },
              { id: 'published', label: 'Published' },
              { id: 'draft', label: 'Drafts' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilterMode(f.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                filterMode === f.id
                  ? 'brand-gradient text-white shadow-sm'
                  : 'text-[#3B126B] hover:text-[#160535] hover:bg-white/70'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-64">
          <Search
            className="w-3.5 h-3.5 text-[#642D92] absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search pages or URLs..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#F7F3FF] border border-[#642D92]/20 text-xs text-[#160535] placeholder-[#6B5B8C] focus:outline-none focus:border-[#642D92]"
          />
        </div>
      </div>

      {/* Unified WordPress-style Table */}
      <div className="rounded-2xl border border-[#642D92]/15 overflow-hidden bg-white">
        <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-3 bg-[#F7F3FF] border-b border-[#642D92]/15 text-xs font-bold text-[#3B126B]">
          <div className="col-span-5">Page Title &amp; URL</div>
          <div className="col-span-2">Type</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-3 text-right">Actions</div>
        </div>

        {unifiedRows.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <p className="text-sm font-semibold text-[#160535]">No matching pages found</p>
            <p className="text-xs text-[#433262]">
              Adjust your filter or click &ldquo;Add New Page&rdquo; to create one.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[#642D92]/12">
            {unifiedRows.map((row) => (
              <li
                key={`${row.kind}-${row.key}`}
                className="px-5 py-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center hover:bg-[#FCF9FF] transition-colors"
              >
                <div className="md:col-span-5 min-w-0 space-y-0.5">
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-[#642D92] shrink-0" aria-hidden="true" />
                    <span className="text-sm font-bold text-[#160535] truncate">{row.title}</span>
                  </div>
                  <p className="text-xs text-[#635285] font-mono truncate pl-5">{row.route}</p>
                </div>

                <div className="md:col-span-2 text-xs text-[#433262]">
                  {row.kind === 'core' ? 'Core Page' : 'Custom Page'}
                </div>

                <div className="md:col-span-2 flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`font-semibold ${
                      row.published ? 'text-[#642D92]' : 'text-[#6B5B8C]'
                    }`}
                  >
                    {row.published ? 'Published' : 'Draft'}
                  </span>
                  <span className="text-[#635285]">
                    · {row.blocksCount} {row.blocksCount === 1 ? 'block' : 'blocks'}
                  </span>
                </div>

                <div className="md:col-span-3 flex items-center md:justify-end gap-2">
                  <button
                    type="button"
                    aria-label={`Edit ${row.title}`}
                    onClick={() => {
                      if (row.kind === 'core') {
                        openCoreEditor(row.key);
                      } else {
                        setNotice('');
                        setEditingCustom(row.customPage);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#642D92]/25 bg-[#F7F3FF] text-xs font-semibold text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>

                  {row.published && (
                    <Link
                      to={row.route}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${row.title}`}
                      className="p-1.5 rounded-lg border border-[#642D92]/20 bg-white text-[#3B126B] hover:bg-[#EDE4FF]"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  )}

                  {row.kind === 'custom' && (
                    <>
                      <button
                        type="button"
                        aria-label={`Duplicate ${row.title}`}
                        onClick={() => duplicateCustomPage(row.customPage)}
                        className="p-1.5 rounded-lg border border-[#642D92]/20 bg-white text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Delete ${row.title}`}
                        onClick={() => deleteCmsDocument('custom_pages', row.customPage.id)}
                        className="p-1.5 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
