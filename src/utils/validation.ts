import type { BlogPostItem, ProjectItem } from '../types/cms';

export interface InquiryFormInput {
  inquiryType: 'contact' | 'quote';
  fullName: string;
  email: string;
  phone: string;
  whatsapp: string;
  company: string;
  interestedService: string;
  budget: string;
  timeline: string;
  projectGoals: string;
  projectDetails: string;
  websiteTrap?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const RESERVED_PAGE_SLUGS = new Set([
  'about',
  'services',
  'portfolio',
  'case-studies',
  'process',
  'pricing',
  'contact',
  'get-a-quote',
  'faq',
  'blog',
  'privacy-policy',
  'terms-and-conditions',
  'admin',
  'login',
  'api',
  'uploads',
  'assets',
  'p',
]);

export function clampString(value: string, maxLen: number): string {
  return (value || '').trim().slice(0, maxLen);
}

export function sanitizeSlug(text: string): string {
  const cleaned = (text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 140);
  return cleaned.length >= 2 ? cleaned : `item-${Date.now()}`;
}

export function normalizePageSlug(text: string): string {
  const base = sanitizeSlug(text);
  if (RESERVED_PAGE_SLUGS.has(base)) {
    return `${base}-page`;
  }
  return base;
}

export function isValidAdminEmail(email: string): boolean {
  const normalized = (email || '').trim().toLowerCase();
  return normalized.length >= 5 && normalized.length <= 160 && EMAIL_REGEX.test(normalized);
}

export function isValidAdminPassword(password: string): boolean {
  return typeof password === 'string' && password.length >= 8 && password.length <= 128;
}

export function sanitizeSafeUrl(url: string): string {
  const trimmed = (url || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

export function validateInquiryInput(input: InquiryFormInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.websiteTrap && input.websiteTrap.trim().length > 0) {
    errors.form = 'Submission rejected by spam protection.';
    return { valid: false, errors };
  }

  const fullName = clampString(input.fullName, 120);
  const email = clampString(input.email, 160);
  const phone = clampString(input.phone, 40);
  const whatsapp = clampString(input.whatsapp, 40);
  const interestedService = clampString(input.interestedService, 100);
  const projectDetails = clampString(input.projectDetails, 4000);

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (phone.length < 5) {
    errors.phone = 'Please provide a valid phone number.';
  }
  if (whatsapp.length > 40) {
    errors.whatsapp = 'WhatsApp number is too long.';
  }
  if (interestedService.length < 2) {
    errors.interestedService = 'Please select the service you are interested in.';
  }
  if (projectDetails.length < 10) {
    errors.projectDetails = 'Please describe your project requirements (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterProjects(
  projects: ProjectItem[],
  category: string,
  searchQuery = ''
): ProjectItem[] {
  const q = searchQuery.trim().toLowerCase();
  return projects.filter((p) => {
    const matchesCategory = category === 'All' || p.category === category;
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
}

export function filterBlogPosts(
  posts: BlogPostItem[],
  category: string,
  searchQuery = ''
): BlogPostItem[] {
  const q = searchQuery.trim().toLowerCase();
  return posts.filter((post) => {
    const matchesCategory = category === 'All' || post.category === category;
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
}

export function buildWhatsAppLink(whatsappNumber: string, message: string): string {
  const digits = (whatsappNumber || '').replace(/[^\d]/g, '');
  if (!digits) return '';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
