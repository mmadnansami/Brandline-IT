import React, { useState } from 'react';
import { Plus, Trash2, Edit3, CheckCircle2 } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { sanitizeSlug } from '../../utils/validation';
import type {
  BlogCategory,
  BlogPostItem,
  CaseStudyItem,
  FaqItem,
  PricingPackageItem,
  ProjectItem,
  ServiceCategory,
  ServiceItem,
  TestimonialItem,
} from '../../types/cms';
import { GalleryUrlsEditor, ImageUploader } from './AdminImagePicker';

const inputClass =
  'w-full px-3.5 py-2 rounded-lg bg-white border border-[#642D92]/25 text-xs sm:text-sm text-[#160535] placeholder-[#6B5B8C]/70 focus:outline-none focus:border-[#642D92]';

export const AdminPortfolioManager: React.FC = () => {
  const { projects, upsertDocument, deleteCmsDocument } = useCms();
  const [editing, setEditing] = useState<ProjectItem | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');

  const startNew = () => {
    setIsNew(true);
    setNotice('');
    setEditing({
      id: `proj-${Date.now()}`,
      slug: '',
      title: '',
      category: 'Web Development',
      summary: '',
      description: '',
      objective: '',
      solution: '',
      deliverables: ['Custom Architecture'],
      results: ['Verified outcome pending'],
      galleryUrls: [],
      thumbnailUrl: '/src/assets/images/service_web_development_1796999251909.jpg',
      clientLabel: 'Verified Client',
      isSampleTemplate: false,
      featured: true,
      published: true,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const slug = sanitizeSlug(editing.slug || editing.title);
      await upsertDocument('projects', editing.id, {
        slug,
        title: editing.title,
        category: editing.category,
        summary: editing.summary,
        description: editing.description,
        objective: editing.objective,
        solution: editing.solution,
        deliverables: editing.deliverables.filter(Boolean),
        results: editing.results.filter(Boolean),
        galleryUrls: editing.galleryUrls.length ? editing.galleryUrls : [editing.thumbnailUrl],
        thumbnailUrl: editing.thumbnailUrl,
        clientLabel: editing.clientLabel,
        isSampleTemplate: editing.isSampleTemplate,
        featured: editing.featured,
        published: editing.published,
      });
      setNotice('Project saved.');
      setEditing(null);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#160535]">Portfolio Management</h2>
          <p className="text-xs text-[#433262]">
            Add, edit, publish/unpublish, feature, upload galleries, or remove projects.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>New Project</span>
        </button>
      </div>

      {notice && (
        <p className="inline-flex items-center gap-1.5 text-xs text-[#642D92]">
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{notice}</span>
        </p>
      )}

      {editing && (
        <form onSubmit={handleSave} className="p-6 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/25 space-y-4">
          <h3 className="text-base font-bold text-[#160535]">
            {isNew ? 'Create Portfolio Project' : `Edit: ${editing.title}`}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Project Title</label>
              <input
                required
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Category</label>
              <select
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value as ServiceCategory })}
                className={inputClass}
              >
                <option value="Digital Marketing">Digital Marketing</option>
                <option value="Graphic Design">Graphic Design</option>
                <option value="Video Editing">Video Editing</option>
                <option value="Web Development">Web Development</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Client Label</label>
              <input
                type="text"
                value={editing.clientLabel}
                onChange={(e) => setEditing({ ...editing, clientLabel: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">URL Slug</label>
              <input
                type="text"
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                placeholder="auto-generated-from-title"
                className={inputClass}
              />
            </div>
          </div>

          <ImageUploader
            label="Thumbnail Image"
            value={editing.thumbnailUrl}
            onChange={(url) => setEditing({ ...editing, thumbnailUrl: url })}
          />

          <GalleryUrlsEditor
            label="Project Gallery Photos"
            urls={editing.galleryUrls}
            onChange={(urls) => setEditing({ ...editing, galleryUrls: urls })}
          />

          <div>
            <label className="block text-xs font-semibold text-[#160535] mb-1">Short Summary</label>
            <input
              required
              type="text"
              value={editing.summary}
              onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#160535] mb-1">Full Description</label>
            <textarea
              required
              rows={3}
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Objectives</label>
              <textarea
                rows={2}
                value={editing.objective}
                onChange={(e) => setEditing({ ...editing, objective: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Creative Solution</label>
              <textarea
                rows={2}
                value={editing.solution}
                onChange={(e) => setEditing({ ...editing, solution: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">
                Deliverables (comma-separated)
              </label>
              <input
                type="text"
                value={editing.deliverables.join(', ')}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    deliverables: e.target.value.split(',').map((v) => v.trim()),
                  })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">
                Verified Results (comma-separated)
              </label>
              <input
                type="text"
                value={editing.results.join(', ')}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    results: e.target.value.split(',').map((v) => v.trim()),
                  })
                }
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
                checked={editing.featured}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
              />
              <span>Featured on Homepage</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.isSampleTemplate}
                onChange={(e) => setEditing({ ...editing, isSampleTemplate: e.target.checked })}
              />
              <span>Mark as Studio Showcase</span>
            </label>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
            >
              {saving ? 'Saving...' : 'Save Project'}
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((p) => (
          <div
            key={p.id}
            className="p-5 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/15 flex items-start justify-between gap-4"
          >
            <div className="space-y-1">
              <p className="text-xs text-[#642D92]">
                {p.category} · {p.published ? 'Published' : 'Draft'}
              </p>
              <h3 className="text-sm font-bold text-[#160535]">{p.title}</h3>
              <p className="text-xs text-[#433262] line-clamp-2">{p.summary}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-label={`Edit ${p.title}`}
                onClick={() => {
                  setIsNew(false);
                  setEditing(p);
                }}
                className="p-2 rounded-lg border border-[#642D92]/25 bg-white text-[#3B126B] hover:bg-[#EDE4FF] hover:text-[#160535] cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label={`Delete ${p.title}`}
                onClick={() => deleteCmsDocument('projects', p.id)}
                className="p-2 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 hover:text-red-800 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminPricingManager: React.FC = () => {
  const { packages, upsertDocument, deleteCmsDocument } = useCms();
  const [editing, setEditing] = useState<PricingPackageItem | null>(null);

  const startNew = () => {
    setEditing({
      id: `pkg-${Date.now()}`,
      category: 'Web Development',
      name: '',
      priceDisplay: 'Custom Quote',
      billingNote: 'Scoped by Project',
      description: '',
      features: ['Custom Feature 1'],
      deliveryTime: '2–4 Weeks',
      revisions: '2 Revision Rounds',
      highlighted: false,
      order: packages.length + 1,
      published: true,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    await upsertDocument('pricing_packages', editing.id, {
      category: editing.category,
      name: editing.name,
      priceDisplay: editing.priceDisplay,
      billingNote: editing.billingNote,
      description: editing.description,
      features: editing.features.filter(Boolean),
      deliveryTime: editing.deliveryTime,
      revisions: editing.revisions,
      highlighted: editing.highlighted,
      order: Number(editing.order) || 1,
      published: editing.published,
    });
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#160535]">Pricing &amp; Packages</h2>
          <p className="text-xs text-[#433262]">
            Configure package pricing, delivery times, revisions, and features.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>New Package</span>
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="p-6 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/25 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Category</label>
              <select
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value as ServiceCategory })}
                className={inputClass}
              >
                <option value="Digital Marketing">Digital Marketing</option>
                <option value="Graphic Design">Graphic Design</option>
                <option value="Video Editing">Video Editing</option>
                <option value="Web Development">Web Development</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Package Name</label>
              <input
                required
                type="text"
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Price Display</label>
              <input
                required
                type="text"
                value={editing.priceDisplay}
                onChange={(e) => setEditing({ ...editing, priceDisplay: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Delivery Time</label>
              <input
                required
                type="text"
                value={editing.deliveryTime}
                onChange={(e) => setEditing({ ...editing, deliveryTime: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Revisions</label>
              <input
                required
                type="text"
                value={editing.revisions}
                onChange={(e) => setEditing({ ...editing, revisions: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Billing Note</label>
              <input
                type="text"
                value={editing.billingNote}
                onChange={(e) => setEditing({ ...editing, billingNote: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#160535] mb-1">Description</label>
            <textarea
              required
              rows={2}
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#160535] mb-1">
              Features (comma-separated)
            </label>
            <input
              type="text"
              value={editing.features.join(', ')}
              onChange={(e) =>
                setEditing({ ...editing, features: e.target.value.split(',').map((s) => s.trim()) })
              }
              className={inputClass}
            />
          </div>

          <div className="flex gap-4 text-xs text-[#160535]">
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
                checked={editing.highlighted}
                onChange={(e) => setEditing({ ...editing, highlighted: e.target.checked })}
              />
              <span>Highlighted</span>
            </label>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
            >
              Save Package
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2.5 rounded-lg border border-[#642D92]/30 bg-white text-xs text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {packages.map((pkg) => (
          <div key={pkg.id} className="p-5 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/15 flex justify-between gap-4">
            <div>
              <p className="text-xs text-[#642D92]">
                {pkg.category} · {pkg.priceDisplay}
              </p>
              <h3 className="text-sm font-bold text-[#160535]">{pkg.name}</h3>
              <p className="text-xs text-[#433262] mt-1">{pkg.description}</p>
            </div>
            <div className="flex items-start gap-2 shrink-0">
              <button
                type="button"
                aria-label={`Edit ${pkg.name}`}
                onClick={() => setEditing(pkg)}
                className="p-2 rounded-lg border border-[#642D92]/25 bg-white text-[#3B126B] hover:bg-[#EDE4FF] hover:text-[#160535] cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label={`Delete ${pkg.name}`}
                onClick={() => deleteCmsDocument('pricing_packages', pkg.id)}
                className="p-2 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 hover:text-red-800 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminBlogManager: React.FC = () => {
  const { blogPosts, upsertDocument, deleteCmsDocument } = useCms();
  const [editing, setEditing] = useState<BlogPostItem | null>(null);

  const startNew = () => {
    setEditing({
      id: `blog-${Date.now()}`,
      slug: '',
      title: '',
      category: 'Technology',
      excerpt: '',
      content: '',
      featuredImageUrl: '/src/assets/images/hero_agency_studio_1796999251021.jpg',
      authorName: 'Brandline IT Editorial',
      seoTitle: '',
      seoDescription: '',
      readTime: '4 min read',
      published: true,
      publishedAt: new Date().toISOString().split('T')[0],
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    await upsertDocument('blog_posts', editing.id, {
      slug: sanitizeSlug(editing.slug || editing.title),
      title: editing.title,
      category: editing.category,
      excerpt: editing.excerpt,
      content: editing.content,
      featuredImageUrl: editing.featuredImageUrl,
      authorName: editing.authorName,
      seoTitle: editing.seoTitle || editing.title,
      seoDescription: editing.seoDescription || editing.excerpt,
      readTime: editing.readTime,
      published: editing.published,
      publishedAt: editing.publishedAt,
    });
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#160535]">Blog &amp; Insights Manager</h2>
          <p className="text-xs text-[#433262]">
            Publish editorial articles with featured images, SEO titles, and descriptions.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>New Article</span>
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="p-6 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/25 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Article Title</label>
              <input
                required
                type="text"
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Category</label>
              <select
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value as BlogCategory })}
                className={inputClass}
              >
                <option value="Digital Marketing">Digital Marketing</option>
                <option value="Graphic Design">Graphic Design</option>
                <option value="Video Editing">Video Editing</option>
                <option value="Web Development">Web Development</option>
                <option value="Technology">Technology</option>
                <option value="Business Growth">Business Growth</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Author</label>
              <input
                required
                type="text"
                value={editing.authorName}
                onChange={(e) => setEditing({ ...editing, authorName: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Read Time</label>
              <input
                required
                type="text"
                value={editing.readTime}
                onChange={(e) => setEditing({ ...editing, readTime: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <ImageUploader
            label="Featured Image"
            value={editing.featuredImageUrl}
            onChange={(url) => setEditing({ ...editing, featuredImageUrl: url })}
          />

          <div>
            <label className="block text-xs font-semibold text-[#160535] mb-1">Excerpt</label>
            <input
              required
              type="text"
              value={editing.excerpt}
              onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#160535] mb-1">Article Content</label>
            <textarea
              required
              rows={6}
              value={editing.content}
              onChange={(e) => setEditing({ ...editing, content: e.target.value })}
              className={inputClass}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">SEO Title</label>
              <input
                type="text"
                value={editing.seoTitle}
                onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">SEO Description</label>
              <input
                type="text"
                value={editing.seoDescription}
                onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-xs text-[#160535] cursor-pointer">
            <input
              type="checkbox"
              checked={editing.published}
              onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
            />
            <span>Published</span>
          </label>

          <div className="flex gap-3">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
            >
              Save Article
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2.5 rounded-lg border border-[#642D92]/30 bg-white text-xs text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {blogPosts.map((post) => (
          <div key={post.id} className="p-5 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/15 flex justify-between gap-4">
            <div>
              <p className="text-xs text-[#642D92]">
                {post.category} · {post.published ? 'Published' : 'Draft'}
              </p>
              <h3 className="text-sm font-bold text-[#160535]">{post.title}</h3>
              <p className="text-xs text-[#433262] mt-1 line-clamp-2">{post.excerpt}</p>
            </div>
            <div className="flex items-start gap-2 shrink-0">
              <button
                type="button"
                aria-label={`Edit ${post.title}`}
                onClick={() => setEditing(post)}
                className="p-2 rounded-lg border border-[#642D92]/25 bg-white text-[#3B126B] hover:bg-[#EDE4FF] hover:text-[#160535] cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label={`Delete ${post.title}`}
                onClick={() => deleteCmsDocument('blog_posts', post.id)}
                className="p-2 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 hover:text-red-800 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminCollectionsManager: React.FC<{
  tab: 'case_studies' | 'services' | 'testimonials' | 'faqs';
}> = ({ tab }) => {
  const {
    caseStudies,
    services,
    testimonials,
    faqs,
    upsertDocument,
    deleteCmsDocument,
  } = useCms();

  const [csDraft, setCsDraft] = useState<CaseStudyItem | null>(null);
  const [svcDraft, setSvcDraft] = useState<ServiceItem | null>(null);
  const [testDraft, setTestDraft] = useState<TestimonialItem | null>(null);
  const [faqDraft, setFaqDraft] = useState<FaqItem | null>(null);

  if (tab === 'case_studies') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-[#160535]">Case Studies</h2>
          <button
            type="button"
            onClick={() => {
              setCsDraft({
                id: `cs-${Date.now()}`,
                slug: '',
                title: '',
                category: 'Web Development',
                clientIndustry: 'Technology',
                overview: '',
                challenge: '',
                strategy: '',
                execution: '',
                solutionsDelivered: ['Custom Platform'],
                results: ['Verified result pending'],
                galleryUrls: [],
                thumbnailUrl: '/src/assets/images/service_web_development_1796999251909.jpg',
                isSampleTemplate: false,
                published: true,
              });
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Case Study</span>
          </button>
        </div>

        {csDraft && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await upsertDocument('case_studies', csDraft.id, {
                ...csDraft,
                slug: sanitizeSlug(csDraft.slug || csDraft.title),
                galleryUrls: csDraft.galleryUrls.length ? csDraft.galleryUrls : [csDraft.thumbnailUrl],
              });
              setCsDraft(null);
            }}
            className="p-6 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/25 space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                required
                placeholder="Case Study Title"
                value={csDraft.title}
                onChange={(e) => setCsDraft({ ...csDraft, title: e.target.value })}
                className={inputClass}
              />
              <input
                required
                placeholder="Category"
                value={csDraft.category}
                onChange={(e) => setCsDraft({ ...csDraft, category: e.target.value })}
                className={inputClass}
              />
              <input
                required
                placeholder="Client Industry"
                value={csDraft.clientIndustry}
                onChange={(e) => setCsDraft({ ...csDraft, clientIndustry: e.target.value })}
                className={inputClass}
              />
            </div>
            <ImageUploader
              label="Thumbnail"
              value={csDraft.thumbnailUrl}
              onChange={(url) => setCsDraft({ ...csDraft, thumbnailUrl: url })}
            />
            <GalleryUrlsEditor
              label="Gallery Photos"
              urls={csDraft.galleryUrls}
              onChange={(urls) => setCsDraft({ ...csDraft, galleryUrls: urls })}
            />
            <textarea
              required
              rows={2}
              placeholder="Overview"
              value={csDraft.overview}
              onChange={(e) => setCsDraft({ ...csDraft, overview: e.target.value })}
              className={inputClass}
            />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <textarea
                required
                rows={2}
                placeholder="Challenge"
                value={csDraft.challenge}
                onChange={(e) => setCsDraft({ ...csDraft, challenge: e.target.value })}
                className={inputClass}
              />
              <textarea
                required
                rows={2}
                placeholder="Strategy"
                value={csDraft.strategy}
                onChange={(e) => setCsDraft({ ...csDraft, strategy: e.target.value })}
                className={inputClass}
              />
              <textarea
                required
                rows={2}
                placeholder="Execution"
                value={csDraft.execution}
                onChange={(e) => setCsDraft({ ...csDraft, execution: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="px-5 py-2 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
              >
                Save Case Study
              </button>
              <button
                type="button"
                onClick={() => setCsDraft(null)}
                className="px-4 py-2 rounded-lg border border-[#642D92]/30 bg-white text-xs text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {caseStudies.map((cs) => (
            <div key={cs.id} className="p-5 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/15 flex justify-between gap-4">
              <div>
                <p className="text-xs text-[#642D92]">{cs.category}</p>
                <h3 className="text-sm font-bold text-[#160535]">{cs.title}</h3>
                <p className="text-xs text-[#433262] mt-1 line-clamp-2">{cs.overview}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setCsDraft(cs)}
                  className="p-2 rounded-lg border border-[#642D92]/25 bg-white text-[#3B126B] hover:bg-[#EDE4FF] hover:text-[#160535] cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteCmsDocument('case_studies', cs.id)}
                  className="p-2 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 hover:text-red-800 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab === 'services') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[#160535]">Services Manager</h2>
            <p className="text-xs text-[#433262]">
              Create, update, upload service visuals, or remove agency service lines.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setSvcDraft({
                id: `svc-${Date.now()}`,
                slug: '',
                title: '',
                shortDescription: '',
                overview: '',
                iconName: 'Globe',
                imageUrl: '/src/assets/images/service_web_development_1796999251909.jpg',
                offerings: ['Strategy & Discovery'],
                features: ['Dedicated Team Support'],
                benefits: ['Measurable Business Growth'],
                deliverables: ['Complete Project Handoff'],
                order: services.length + 1,
                published: true,
              })
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>New Service</span>
          </button>
        </div>

        {svcDraft && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await upsertDocument('services', svcDraft.id, {
                ...svcDraft,
                slug: sanitizeSlug(svcDraft.slug || svcDraft.title),
                offerings: svcDraft.offerings.filter(Boolean),
                features: svcDraft.features.filter(Boolean),
                benefits: svcDraft.benefits.filter(Boolean),
                deliverables: svcDraft.deliverables.filter(Boolean),
              });
              setSvcDraft(null);
            }}
            className="p-6 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/25 space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">Service Title</label>
                <input
                  required
                  value={svcDraft.title}
                  onChange={(e) => setSvcDraft({ ...svcDraft, title: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">URL Slug</label>
                <input
                  value={svcDraft.slug}
                  onChange={(e) => setSvcDraft({ ...svcDraft, slug: e.target.value })}
                  placeholder="auto-generated-from-title"
                  className={inputClass}
                />
              </div>
            </div>

            <ImageUploader
              label="Service Image"
              value={svcDraft.imageUrl}
              onChange={(url) => setSvcDraft({ ...svcDraft, imageUrl: url })}
            />

            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Short Description</label>
              <textarea
                required
                rows={2}
                value={svcDraft.shortDescription}
                onChange={(e) => setSvcDraft({ ...svcDraft, shortDescription: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#160535] mb-1">Overview</label>
              <textarea
                required
                rows={3}
                value={svcDraft.overview}
                onChange={(e) => setSvcDraft({ ...svcDraft, overview: e.target.value })}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  Offerings (comma-separated)
                </label>
                <input
                  type="text"
                  value={svcDraft.offerings.join(', ')}
                  onChange={(e) =>
                    setSvcDraft({ ...svcDraft, offerings: e.target.value.split(',').map((s) => s.trim()) })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  Key Features (comma-separated)
                </label>
                <input
                  type="text"
                  value={svcDraft.features.join(', ')}
                  onChange={(e) =>
                    setSvcDraft({ ...svcDraft, features: e.target.value.split(',').map((s) => s.trim()) })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  Client Benefits (comma-separated)
                </label>
                <input
                  type="text"
                  value={svcDraft.benefits.join(', ')}
                  onChange={(e) =>
                    setSvcDraft({ ...svcDraft, benefits: e.target.value.split(',').map((s) => s.trim()) })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160535] mb-1">
                  Deliverables (comma-separated)
                </label>
                <input
                  type="text"
                  value={svcDraft.deliverables.join(', ')}
                  onChange={(e) =>
                    setSvcDraft({
                      ...svcDraft,
                      deliverables: e.target.value.split(',').map((s) => s.trim()),
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-xs text-[#160535] cursor-pointer">
              <input
                type="checkbox"
                checked={svcDraft.published}
                onChange={(e) => setSvcDraft({ ...svcDraft, published: e.target.checked })}
              />
              <span>Published</span>
            </label>

            <div className="flex gap-3">
              <button
                type="submit"
                className="px-5 py-2 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
              >
                Save Service
              </button>
              <button
                type="button"
                onClick={() => setSvcDraft(null)}
                className="px-4 py-2 rounded-lg border border-[#642D92]/30 bg-white text-xs text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((svc) => (
            <div key={svc.id} className="p-5 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/15 flex justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-[#160535]">{svc.title}</h3>
                <p className="text-xs text-[#433262] mt-1">{svc.shortDescription}</p>
              </div>
              <div className="flex items-start gap-2 shrink-0">
                <button
                  type="button"
                  aria-label={`Edit ${svc.title}`}
                  onClick={() => setSvcDraft(svc)}
                  className="p-2 rounded-lg border border-[#642D92]/25 bg-white text-[#3B126B] hover:bg-[#EDE4FF] hover:text-[#160535] cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${svc.title}`}
                  onClick={() => deleteCmsDocument('services', svc.id)}
                  className="p-2 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 hover:text-red-800 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tab === 'testimonials') {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-[#160535]">Testimonials Manager</h2>
          <button
            type="button"
            onClick={() => {
              setTestDraft({
                id: `test-${Date.now()}`,
                authorName: '',
                authorRole: '',
                company: '',
                quote: '',
                verified: true,
                isPlaceholder: false,
                published: true,
              });
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Testimonial</span>
          </button>
        </div>
        {testDraft && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await upsertDocument('testimonials', testDraft.id, { ...testDraft });
              setTestDraft(null);
            }}
            className="p-6 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/25 space-y-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                required
                placeholder="Author Name"
                value={testDraft.authorName}
                onChange={(e) => setTestDraft({ ...testDraft, authorName: e.target.value })}
                className={inputClass}
              />
              <input
                required
                placeholder="Role"
                value={testDraft.authorRole}
                onChange={(e) => setTestDraft({ ...testDraft, authorRole: e.target.value })}
                className={inputClass}
              />
              <input
                required
                placeholder="Company"
                value={testDraft.company}
                onChange={(e) => setTestDraft({ ...testDraft, company: e.target.value })}
                className={inputClass}
              />
            </div>
            <textarea
              required
              rows={3}
              placeholder="Client quote"
              value={testDraft.quote}
              onChange={(e) => setTestDraft({ ...testDraft, quote: e.target.value })}
              className={inputClass}
            />
            <div className="flex gap-6 text-xs text-[#160535]">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={testDraft.verified}
                  onChange={(e) =>
                    setTestDraft({ ...testDraft, verified: e.target.checked, isPlaceholder: !e.target.checked })
                  }
                />
                <span>Verified Client Review</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={testDraft.published}
                  onChange={(e) => setTestDraft({ ...testDraft, published: e.target.checked })}
                />
                <span>Published</span>
              </label>
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="px-5 py-2 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
              >
                Save Testimonial
              </button>
              <button
                type="button"
                onClick={() => setTestDraft(null)}
                className="px-4 py-2 rounded-lg border border-[#642D92]/30 bg-white text-xs text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testimonials.map((t) => (
            <div key={t.id} className="p-5 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/15 flex justify-between gap-4">
              <div>
                <p className="text-xs text-[#642D92]">
                  {t.verified ? 'Verified' : 'Placeholder'} · {t.authorName} ({t.company})
                </p>
                <p className="text-xs text-[#433262] mt-1">{t.quote}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setTestDraft(t)}
                  className="p-2 rounded-lg border border-[#642D92]/25 bg-white text-[#3B126B] hover:bg-[#EDE4FF] hover:text-[#160535] cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteCmsDocument('testimonials', t.id)}
                  className="p-2 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 hover:text-red-800 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-[#160535]">FAQs Manager</h2>
        <button
          type="button"
          onClick={() => {
            setFaqDraft({
              id: `faq-${Date.now()}`,
              question: '',
              answer: '',
              category: 'General',
              order: faqs.length + 1,
              published: true,
            });
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add FAQ</span>
        </button>
      </div>
      {faqDraft && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await upsertDocument('faqs', faqDraft.id, { ...faqDraft });
            setFaqDraft(null);
          }}
          className="p-6 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/25 space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <input
                required
                placeholder="Question"
                value={faqDraft.question}
                onChange={(e) => setFaqDraft({ ...faqDraft, question: e.target.value })}
                className={inputClass}
              />
            </div>
            <input
              required
              placeholder="Category"
              value={faqDraft.category}
              onChange={(e) => setFaqDraft({ ...faqDraft, category: e.target.value })}
              className={inputClass}
            />
          </div>
          <textarea
            required
            rows={3}
            placeholder="Answer"
            value={faqDraft.answer}
            onChange={(e) => setFaqDraft({ ...faqDraft, answer: e.target.value })}
            className={inputClass}
          />
          <div className="flex gap-3">
            <button
              type="submit"
              className="px-5 py-2 rounded-lg brand-gradient text-xs font-semibold text-white shadow-sm hover:brightness-110 cursor-pointer"
            >
              Save FAQ
            </button>
            <button
              type="button"
              onClick={() => setFaqDraft(null)}
              className="px-4 py-2 rounded-lg border border-[#642D92]/30 bg-white text-xs text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
      <div className="space-y-3">
        {faqs.map((faq) => (
          <div key={faq.id} className="p-5 rounded-2xl bg-[#F7F3FF] border border-[#642D92]/15 flex justify-between gap-4">
            <div>
              <p className="text-xs text-[#642D92]">{faq.category}</p>
              <h3 className="text-sm font-bold text-[#160535]">{faq.question}</h3>
              <p className="text-xs text-[#433262] mt-1">{faq.answer}</p>
            </div>
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setFaqDraft(faq)}
                className="p-2 rounded-lg border border-[#642D92]/25 bg-white text-[#3B126B] hover:bg-[#EDE4FF] hover:text-[#160535] cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => deleteCmsDocument('faqs', faq.id)}
                className="p-2 rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 hover:text-red-800 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
