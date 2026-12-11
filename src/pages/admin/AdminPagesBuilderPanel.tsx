import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Edit3,
  ExternalLink,
  Plus,
  Trash2,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { normalizePageSlug } from '../../utils/validation';
import type { CustomPageItem, PageSection, PageSectionCard, PageSectionType } from '../../types/cms';
import { GalleryUrlsEditor, ImageUploader } from './AdminImagePicker';

const inputClass =
  'w-full px-3.5 py-2 rounded-lg bg-white border border-[#642D92]/25 text-xs sm:text-sm text-[#160535] placeholder-[#6B5B8C]/70 focus:outline-none focus:border-[#642D92]';

const SECTION_LABELS: Record<PageSectionType, string> = {
  hero: 'Hero Banner',
  text_image: 'Text + Image Split',
  cards_grid: 'Cards Grid',
  gallery: 'Photo Gallery',
  rich_text: 'Rich Text Article',
  cta_banner: 'Call-to-Action Banner',
};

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

export const AdminPagesBuilderPanel: React.FC = () => {
  const { customPages, upsertDocument, deleteCmsDocument } = useCms();
  const [editing, setEditing] = useState<CustomPageItem | null>(null);
  const [newSectionType, setNewSectionType] = useState<PageSectionType>('hero');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  const startNewPage = () => {
    setNotice('');
    setEditing({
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

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setNotice('');
    try {
      const cleanSlug = normalizePageSlug(editing.slug || editing.title);
      await upsertDocument('custom_pages', editing.id, {
        slug: cleanSlug,
        title: editing.title,
        seoTitle: editing.seoTitle || `${editing.title} — Brandline IT`,
        seoDescription: editing.seoDescription || editing.title,
        showInNav: editing.showInNav,
        showInFooter: editing.showInFooter,
        published: editing.published,
        order: Number(editing.order) || 1,
        sections: editing.sections,
      });
      setNotice(`Saved page "${editing.title}" (/p/${cleanSlug}).`);
      setEditing(null);
    } finally {
      setSaving(false);
    }
  };

  const addSection = () => {
    if (!editing) return;
    setEditing({
      ...editing,
      sections: [...editing.sections, createEmptySection(newSectionType)],
    });
  };

  const updateSection = (idx: number, patch: Partial<PageSection>) => {
    if (!editing) return;
    const next = [...editing.sections];
    next[idx] = { ...next[idx], ...patch };
    setEditing({ ...editing, sections: next });
  };

  const moveSection = (idx: number, dir: -1 | 1) => {
    if (!editing) return;
    const target = idx + dir;
    if (target < 0 || target >= editing.sections.length) return;
    const next = [...editing.sections];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    setEditing({ ...editing, sections: next });
  };

  const removeSection = (idx: number) => {
    if (!editing) return;
    setEditing({
      ...editing,
      sections: editing.sections.filter((_, i) => i !== idx),
    });
  };

  const addCardToSection = (secIdx: number) => {
    if (!editing) return;
    const sec = editing.sections[secIdx];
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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#160535]">Website Pages &amp; Sections Builder</h2>
          <p className="text-xs text-[#433262]">
            Create custom pages, assemble modular sections, upload images, and control Navbar/Footer visibility.
          </p>
        </div>
        <button
          type="button"
          onClick={startNewPage}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Custom Page</span>
        </button>
      </div>

      {notice && (
        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#642D92]">
          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          <span>{notice}</span>
        </p>
      )}

      {editing && (
        <form
          onSubmit={handleSave}
          className="p-6 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/25 space-y-6"
        >
          <div className="flex items-center justify-between gap-4 border-b border-[#642D92]/15 pb-4">
            <h3 className="text-base font-bold text-[#160535]">
              {editing.title ? `Editing Page: ${editing.title}` : 'Create Custom Page'}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="text-xs font-semibold text-[#642D92] hover:text-[#3B126B] cursor-pointer"
            >
              Close Editor
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Page Title</label>
              <input
                required
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                placeholder="e.g. Agency Showcase"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">
                URL Slug (serves at /p/slug)
              </label>
              <input
                type="text"
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                placeholder="auto-generated-from-title"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">SEO Title</label>
              <input
                type="text"
                value={editing.seoTitle}
                onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })}
                placeholder="Optional search engine title"
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">
                SEO Description
              </label>
              <input
                type="text"
                value={editing.seoDescription}
                onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })}
                placeholder="Optional search description"
                className={inputClass}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6 text-xs text-[#160535]">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
              />
              <span>Published</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.showInNav}
                onChange={(e) => setEditing({ ...editing, showInNav: e.target.checked })}
              />
              <span>Show in Top Navbar</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.showInFooter}
                onChange={(e) => setEditing({ ...editing, showInFooter: e.target.checked })}
              />
              <span>Show in Footer</span>
            </label>
          </div>

          {/* Sections Builder */}
          <div className="space-y-4 pt-2 border-t border-[#642D92]/15">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h4 className="text-sm font-bold text-[#160535]">Page Sections ({editing.sections.length})</h4>
              <div className="flex items-center gap-2">
                <select
                  value={newSectionType}
                  onChange={(e) => setNewSectionType(e.target.value as PageSectionType)}
                  className="px-3 py-2 rounded-lg bg-white border border-[#642D92]/25 text-xs text-[#160535]"
                >
                  {Object.entries(SECTION_LABELS).map(([val, label]) => (
                    <option key={val} value={val}>
                      {label}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={addSection}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Section</span>
                </button>
              </div>
            </div>

            {editing.sections.map((sec, secIdx) => (
              <div
                key={sec.id}
                className="p-5 rounded-xl bg-white border border-[#642D92]/20 space-y-4"
              >
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#642D92]/12">
                  <span className="text-xs font-bold text-[#642D92]">
                    {SECTION_LABELS[sec.type]}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Move section up"
                      disabled={secIdx === 0}
                      onClick={() => moveSection(secIdx, -1)}
                      className="p-1.5 rounded-lg border border-[#642D92]/20 text-[#3B126B] disabled:opacity-35 hover:bg-[#EDE4FF] cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Move section down"
                      disabled={secIdx === editing.sections.length - 1}
                      onClick={() => moveSection(secIdx, 1)}
                      className="p-1.5 rounded-lg border border-[#642D92]/20 text-[#3B126B] disabled:opacity-35 hover:bg-[#EDE4FF] cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label="Delete section"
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

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
            >
              {saving ? 'Saving Page...' : 'Save & Publish Page'}
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2.5 rounded-lg border border-[#642D92]/30 bg-white text-xs font-semibold text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {customPages.length === 0 ? (
        <div className="p-10 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/15 text-center space-y-2">
          <p className="text-sm font-semibold text-[#160535]">No custom pages created yet</p>
          <p className="text-xs text-[#433262]">
            Click &ldquo;New Custom Page&rdquo; above to build landing pages, campaign showcases, or extra agency pages.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {customPages.map((pg) => (
            <div
              key={pg.id}
              className="p-5 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/15 flex items-start justify-between gap-4"
            >
              <div className="space-y-1 min-w-0">
                <p className="text-xs text-[#642D92] font-medium">
                  /p/{pg.slug} · {pg.published ? 'Published' : 'Draft'}
                  {pg.showInNav ? ' · Navbar' : ''}
                  {pg.showInFooter ? ' · Footer' : ''}
                </p>
                <h3 className="text-sm font-bold text-[#160535] truncate">{pg.title}</h3>
                <p className="text-xs text-[#433262]">
                  {pg.sections.length} section{pg.sections.length === 1 ? '' : 's'}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {pg.published && (
                  <Link
                    to={`/p/${pg.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${pg.title}`}
                    className="p-2 rounded-lg border border-[#642D92]/25 bg-white text-[#3B126B] hover:bg-[#EDE4FF]"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                )}
                <button
                  type="button"
                  aria-label={`Edit ${pg.title}`}
                  onClick={() => setEditing(pg)}
                  className="p-2 rounded-lg border border-[#642D92]/25 bg-white text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${pg.title}`}
                  onClick={() => deleteCmsDocument('custom_pages', pg.id)}
                  className="p-2 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
