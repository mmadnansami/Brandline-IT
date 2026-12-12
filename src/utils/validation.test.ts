import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateInquiryInput,
  sanitizeSlug,
  sanitizeSafeUrl,
  filterProjects,
  filterBlogPosts,
  buildWhatsAppLink,
  normalizePageSlug,
  isValidAdminEmail,
  isValidAdminPassword,
} from './validation';
import type { BlogPostItem, ProjectItem } from '../types/cms';
import {
  CORE_PAGE_KEYS,
  DEFAULT_CORE_PAGES_CONFIG,
  DEFAULT_HOME_CONFIG,
} from '../content/defaultContent';

test('validateInquiryInput rejects missing required fields and invalid email', () => {
  const res = validateInquiryInput({
    inquiryType: 'contact',
    fullName: 'A',
    email: 'invalid-email',
    phone: '123',
    whatsapp: '',
    company: '',
    interestedService: '',
    budget: '',
    timeline: '',
    projectGoals: '',
    projectDetails: 'short',
  });
  assert.equal(res.valid, false);
  assert.ok(res.errors.fullName);
  assert.ok(res.errors.email);
  assert.ok(res.errors.phone);
  assert.ok(res.errors.interestedService);
  assert.ok(res.errors.projectDetails);
});

test('validateInquiryInput rejects spam honeypot submissions', () => {
  const res = validateInquiryInput({
    inquiryType: 'quote',
    fullName: 'Nadia Rahman',
    email: 'nadia@example.com',
    phone: '+8801700000000',
    whatsapp: '+8801700000000',
    company: 'Studio North',
    interestedService: 'Web Development',
    budget: 'Custom Quote',
    timeline: '4-6 Weeks',
    projectGoals: 'Corporate site refresh',
    projectDetails: 'Looking to build a modern corporate website with CMS.',
    websiteTrap: 'http://spam-bot.example',
  });
  assert.equal(res.valid, false);
  assert.ok(res.errors.form);
});

test('validateInquiryInput accepts valid quote inquiry', () => {
  const res = validateInquiryInput({
    inquiryType: 'quote',
    fullName: 'Nadia Rahman',
    email: 'nadia@example.com',
    phone: '+8801700000000',
    whatsapp: '+8801700000000',
    company: 'Studio North',
    interestedService: 'Web Development',
    budget: 'To be scoped',
    timeline: '4-6 Weeks',
    projectGoals: 'Increase inbound conversions',
    projectDetails: 'We need a complete responsive corporate website with blog and admin panel.',
  });
  assert.equal(res.valid, true);
  assert.deepEqual(res.errors, {});
});

test('sanitizeSlug produces valid lowercase hyphenated slugs', () => {
  assert.equal(sanitizeSlug('Brand Identity & Web Redesign 2026!'), 'brand-identity-web-redesign-2026');
  assert.ok(/^[a-z0-9-]+$/.test(sanitizeSlug('   A   ')));
});

test('sanitizeSafeUrl blocks javascript and data URIs while allowing https and relative paths', () => {
  assert.equal(sanitizeSafeUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeSafeUrl('data:text/html,<script>alert(1)</script>'), '');
  assert.equal(sanitizeSafeUrl('/uploads/sample.jpg'), '/uploads/sample.jpg');
  assert.equal(sanitizeSafeUrl('https://brandlineit.example/work'), 'https://brandlineit.example/work');
});

test('filterProjects filters by category and search query', () => {
  const sample: ProjectItem[] = [
    {
      id: '1',
      slug: 'p1',
      title: 'Social Growth Campaign',
      category: 'Digital Marketing',
      summary: 'Paid social funnel',
      description: 'Detailed description here',
      objective: '',
      solution: '',
      deliverables: [],
      results: [],
      galleryUrls: [],
      thumbnailUrl: '',
      clientLabel: 'Studio Sample',
      isSampleTemplate: true,
      featured: true,
      published: true,
    },
    {
      id: '2',
      slug: 'p2',
      title: 'Corporate Web Platform',
      category: 'Web Development',
      summary: 'Next-gen web app',
      description: 'Detailed description here',
      objective: '',
      solution: '',
      deliverables: [],
      results: [],
      galleryUrls: [],
      thumbnailUrl: '',
      clientLabel: 'Studio Sample',
      isSampleTemplate: true,
      featured: true,
      published: true,
    },
  ];
  assert.equal(filterProjects(sample, 'All').length, 2);
  assert.equal(filterProjects(sample, 'Web Development').length, 1);
  assert.equal(filterProjects(sample, 'All', 'funnel').length, 1);
});

test('filterBlogPosts filters by category and search keyword', () => {
  const posts: BlogPostItem[] = [
    {
      id: 'b1',
      slug: 'seo-architecture',
      title: 'Modern Technical SEO Architecture',
      category: 'Technology',
      excerpt: 'How semantic markup improves search visibility.',
      content: 'Long body content for technical SEO architecture.',
      featuredImageUrl: '',
      authorName: 'Brandline Editorial',
      seoTitle: '',
      seoDescription: '',
      readTime: '5 min read',
      published: true,
      publishedAt: '2026-12-01',
    },
  ];
  assert.equal(filterBlogPosts(posts, 'Technology', 'semantic').length, 1);
  assert.equal(filterBlogPosts(posts, 'Video Editing', '').length, 0);
});

test('buildWhatsAppLink strips non-digits and returns wa.me link', () => {
  assert.equal(
    buildWhatsAppLink('+880 1700-123456', 'Hello Brandline IT'),
    'https://wa.me/8801700123456?text=Hello%20Brandline%20IT'
  );
  assert.equal(buildWhatsAppLink('', 'Hello'), '');
});

test('normalizePageSlug suffixes reserved route slugs and sanitizes titles', () => {
  assert.equal(normalizePageSlug('Admin'), 'admin-page');
  assert.equal(normalizePageSlug('Login'), 'login-page');
  assert.equal(normalizePageSlug('Holiday Campaign 2026!'), 'holiday-campaign-2026');
});

test('isValidAdminEmail and isValidAdminPassword validate admin credentials', () => {
  assert.equal(isValidAdminEmail('tasrifriad717@gmail.com'), true);
  assert.equal(isValidAdminEmail('bad-email'), false);
  assert.equal(isValidAdminPassword('t47t12s58'), true);
  assert.equal(isValidAdminPassword('short'), false);
});

test('DEFAULT_HOME_CONFIG uses researched services headline', () => {
  assert.equal(DEFAULT_HOME_CONFIG.servicesHeadline, 'Integrated Digital Capabilities');
  assert.notEqual(DEFAULT_HOME_CONFIG.servicesHeadline, 'What We Do Best');
});

test('DEFAULT_CORE_PAGES_CONFIG defines all 13 WordPress-editable core pages', () => {
  assert.equal(CORE_PAGE_KEYS.length, 13);
  for (const key of CORE_PAGE_KEYS) {
    const page = DEFAULT_CORE_PAGES_CONFIG[key];
    assert.ok(page, `Missing core page config for ${key}`);
    assert.equal(page.key, key);
    assert.ok(page.label.trim().length > 0);
    assert.ok(page.headline.trim().length > 0);
    assert.ok(page.route.startsWith('/'));
    assert.ok(Array.isArray(page.extraSections));
  }
});
