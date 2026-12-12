export type ServiceCategory =
  | 'Digital Marketing'
  | 'Graphic Design'
  | 'Video Editing'
  | 'Web Development';

export type BlogCategory =
  | ServiceCategory
  | 'Technology'
  | 'Business Growth';

export type InquiryStatus =
  | 'New'
  | 'In Review'
  | 'Contacted'
  | 'Proposal Sent'
  | 'Closed';

export interface HomeStatItem {
  label: string;
  value: string;
  note: string;
  verified: boolean;
}

export interface WhyChooseItem {
  title: string;
  description: string;
}

export interface HomeConfigData {
  heroHeadline: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  introHeadline: string;
  introBody: string;
  servicesHeadline: string;
  servicesSubtitle: string;
  whyChooseItems: WhyChooseItem[];
  companyIntroHeadline: string;
  companyIntroBody: string;
  stats: HomeStatItem[];
  finalCtaHeadline: string;
  finalCtaSubtitle: string;
  finalCtaButton: string;
}

export interface AboutConfigData {
  headline: string;
  subtitle: string;
  story: string;
  mission: string;
  vision: string;
  coreValues: WhyChooseItem[];
  expertiseSummary: string;
  approachSummary: string;
  differentiators: WhyChooseItem[];
  commitmentStatement: string;
}

export interface ContactConfigData {
  email: string;
  phone: string;
  secondaryPhone: string;
  whatsappNumber: string;
  officeAddressNote: string;
  businessHours: string;
  socialLinks: {
    linkedin: string;
    facebook: string;
    instagram: string;
    youtube: string;
    x: string;
  };
}

export interface LegalConfigData {
  privacyPolicyTitle: string;
  privacyPolicyBody: string;
  termsTitle: string;
  termsBody: string;
}

export interface AnalyticsConfigData {
  googleAnalyticsId: string;
  searchConsoleMeta: string;
  metaPixelId: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  iconName: string;
  imageUrl: string;
  offerings: string[];
  features: string[];
  benefits: string[];
  deliverables: string[];
  order: number;
  published: boolean;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ServiceCategory;
  summary: string;
  description: string;
  objective: string;
  solution: string;
  deliverables: string[];
  results: string[];
  galleryUrls: string[];
  thumbnailUrl: string;
  clientLabel: string;
  isSampleTemplate: boolean;
  featured: boolean;
  published: boolean;
}

export interface CaseStudyItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  clientIndustry: string;
  overview: string;
  challenge: string;
  strategy: string;
  execution: string;
  solutionsDelivered: string[];
  results: string[];
  galleryUrls: string[];
  thumbnailUrl: string;
  isSampleTemplate: boolean;
  published: boolean;
}

export interface PricingPackageItem {
  id: string;
  category: ServiceCategory;
  name: string;
  priceDisplay: string;
  billingNote: string;
  description: string;
  features: string[];
  deliveryTime: string;
  revisions: string;
  highlighted: boolean;
  order: number;
  published: boolean;
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  authorRole: string;
  company: string;
  quote: string;
  verified: boolean;
  isPlaceholder: boolean;
  published: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
  published: boolean;
}

export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  category: BlogCategory;
  excerpt: string;
  content: string;
  featuredImageUrl: string;
  authorName: string;
  seoTitle: string;
  seoDescription: string;
  readTime: string;
  published: boolean;
  publishedAt: string;
}

export interface InquiryItem {
  id: string;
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
  status: InquiryStatus;
  internalNotes: string;
  createdAt?: string | number | unknown;
  updatedAt?: string | number | unknown;
}

export type PageSectionType =
  | 'hero'
  | 'text_image'
  | 'cards_grid'
  | 'gallery'
  | 'rich_text'
  | 'cta_banner';

export interface PageSectionCard {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  linkLabel?: string;
  linkUrl?: string;
}

export interface PageSection {
  id: string;
  type: PageSectionType;
  heading: string;
  subheading: string;
  body: string;
  imageUrl: string;
  galleryUrls: string[];
  ctaLabel: string;
  ctaUrl: string;
  cards: PageSectionCard[];
}

export interface CustomPageItem {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  showInNav: boolean;
  showInFooter: boolean;
  published: boolean;
  order: number;
  sections: PageSection[];
}

export type CorePageKey =
  | 'home'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'case-studies'
  | 'process'
  | 'pricing'
  | 'contact'
  | 'get-a-quote'
  | 'faq'
  | 'blog'
  | 'privacy-policy'
  | 'terms-and-conditions';

export interface CorePageConfig {
  key: CorePageKey;
  label: string;
  route: string;
  headline: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  extraSections: PageSection[];
}

export type CorePagesConfigMap = Record<CorePageKey, CorePageConfig>;

export interface AdminAccountItem {
  id: string;
  email: string;
  role: 'admin' | 'editor';
  isPrimary?: boolean;
  addedBy: string;
  createdAt: string;
}

export interface MediaAssetItem {
  filename: string;
  url: string;
  sizeBytes: number;
  uploadedAt: string;
}
