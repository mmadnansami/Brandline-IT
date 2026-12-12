import type {
  AboutConfigData,
  AnalyticsConfigData,
  BlogPostItem,
  CaseStudyItem,
  ContactConfigData,
  CorePageKey,
  CorePagesConfigMap,
  CustomPageItem,
  FaqItem,
  HomeConfigData,
  LegalConfigData,
  PricingPackageItem,
  ProjectItem,
  ServiceItem,
  TestimonialItem,
} from '../types/cms';

export const OFFICIAL_LOGO_PATH = '/assets/aistudio/Picsart_26-12-11_20-42-40-669_4afb93df.png';
export const HERO_IMAGE_PATH = '/src/assets/images/hero_agency_studio_1796999251021.jpg';

export interface ProcessStepItem {
  id: string;
  title: string;
  summary: string;
  details: string;
}

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    id: 'discovery',
    title: 'Discovery',
    summary: "Understand the client's business, objectives, and requirements.",
    details:
      'We evaluate your business model, target audience, brand positioning, and technical constraints so every subsequent decision solves the right problem.',
  },
  {
    id: 'strategy',
    title: 'Strategy',
    summary: 'Develop an appropriate creative and technical strategy.',
    details:
      'Our leads map out channel architecture, visual direction, narrative pacing, or technical stack selection aligned directly with your commercial goals.',
  },
  {
    id: 'planning',
    title: 'Planning',
    summary: 'Prepare project structure, timelines, and deliverables.',
    details:
      'You receive a clear breakdown of scope milestones, asset checklists, review checkpoints, and launch schedules before production begins.',
  },
  {
    id: 'execution',
    title: 'Execution',
    summary: 'Execute the agreed project professionally.',
    details:
      'Designers, video editors, campaign strategists, and engineers collaborate internally under unified quality standards across every deliverable.',
  },
  {
    id: 'review',
    title: 'Review',
    summary: 'Collect feedback and make agreed revisions.',
    details:
      'Structured review rounds ensure typography, edits, messaging, and interactive responsiveness meet your expectations with clarity.',
  },
  {
    id: 'delivery',
    title: 'Delivery',
    summary: 'Deliver the completed project.',
    details:
      'Final production assets, source files, deployed codebases, and campaign handoff documentation are delivered cleanly with optional ongoing support.',
  },
];

export const DEFAULT_HOME_CONFIG: HomeConfigData = {
  heroHeadline: 'Digital Solutions That Drive Real Growth.',
  heroSubtitle:
    'We combine creativity, technology, and strategy to help businesses build powerful digital experiences, strengthen their brands, and grow in the digital world.',
  heroPrimaryCta: 'Start a Project',
  heroSecondaryCta: 'Explore Our Services',
  introHeadline: 'Your Creative Technology & Digital Growth Partner',
  introBody:
    'Brandline IT is an IT solutions and digital creative agency built for modern organizations. We unite strategic digital marketing, disciplined brand design, high-retention video production, and scalable web engineering under one cohesive studio.',
  servicesHeadline: 'Integrated Digital Capabilities',
  servicesSubtitle:
    'Four specialized disciplines engineered to work together as a unified growth system for your brand.',
  whyChooseItems: [
    {
      title: 'Creative Excellence',
      description:
        'Custom visual systems and media assets crafted specifically for your brand positioning rather than generic templates.',
    },
    {
      title: 'Strategic Thinking',
      description:
        'Every campaign, design deliverable, and web platform is anchored in measurable business objectives and audience behavior.',
    },
    {
      title: 'Professional Execution',
      description:
        'Structured workflows, clear milestones, and reliable communication from initial discovery through final delivery.',
    },
    {
      title: 'Quality-Focused Approach',
      description:
        'Rigorous internal review across typography, motion pacing, code performance, and campaign targeting before launch.',
    },
    {
      title: 'Modern Technology',
      description:
        'Contemporary full-stack web architectures, responsive layouts, and search-ready technical foundations built to scale.',
    },
    {
      title: 'Client-Centered Solutions',
      description:
        'Tailored scopes and transparent collaboration aligned around your team capacity, timelines, and growth stage.',
    },
  ],
  companyIntroHeadline: 'Built on Strategy, Craft, and Accountability',
  companyIntroBody:
    'Rather than separating design, content, marketing, and engineering into disconnected vendors, Brandline IT delivers integrated digital execution. Every visual, video, campaign, and web experience reinforces the same brand story.',
  stats: [
    {
      label: 'Core Disciplines',
      value: 'Four',
      note: 'Marketing, Design, Video & Web',
      verified: true,
    },
    {
      label: 'Workflow Phases',
      value: 'Six',
      note: 'Discovery through Delivery',
      verified: true,
    },
  ],
  finalCtaHeadline: "Let's Build Something Exceptional.",
  finalCtaSubtitle:
    'Share your objectives with our team and receive a structured project scope tailored to your timeline.',
  finalCtaButton: 'Get Started',
};

export const DEFAULT_ABOUT_CONFIG: AboutConfigData = {
  headline: 'Creative Thinking. Digital Solutions. Real Growth.',
  subtitle:
    'Brandline IT is an IT solutions and digital creative agency dedicated to helping ambitious businesses communicate clearly, look unmistakable, and scale online.',
  story:
    'Brandline IT was established to bridge the gap between creative studios and technical web teams. By bringing marketing strategy, brand identity design, video production, and full-stack web engineering into one agency, we help organizations launch cohesive digital experiences without vendor fragmentation.',
  mission:
    'To deliver strategic digital marketing, distinctive brand design, compelling video production, and modern web engineering that generate sustainable, measurable growth for our partners.',
  vision:
    'To be a trusted international digital agency recognized for precision craft, transparent collaboration, and enduring business impact.',
  coreValues: [
    {
      title: 'Integrity & Honesty',
      description: 'Transparent communication, realistic timelines, and verified reporting without inflated claims.',
    },
    {
      title: 'Purposeful Creativity',
      description: 'Visuals and storytelling designed to clarify value and earn audience trust.',
    },
    {
      title: 'Technical Discipline',
      description: 'Clean, maintainable, fast, and accessible digital products engineered for long-term scalability.',
    },
    {
      title: 'Continuous Growth',
      description: 'Iterating alongside evolving platforms, search standards, and customer expectations.',
    },
  ],
  expertiseSummary:
    'Our cross-functional capabilities span four core pillars: Digital Marketing, Graphic Design, Video Editing, and Web Development—allowing organizations to consolidate brand identity and growth execution with one team.',
  approachSummary:
    'Every engagement follows a six-stage delivery model—Discovery, Strategy, Planning, Execution, Review, and Delivery—ensuring creative decisions and technical builds stay aligned with real business goals.',
  differentiators: [
    {
      title: 'Unified Multi-Disciplinary Execution',
      description:
        'Brand identity, video assets, campaigns, and web architecture share one cohesive visual and strategic system.',
    },
    {
      title: 'Zero-Template Philosophy',
      description:
        'Solutions are tailored to each client industry, audience, and operational requirement.',
    },
    {
      title: 'Scalable Foundations',
      description:
        'From modular web codebases to structured brand guidelines, deliverables remain practical as your business expands.',
    },
  ],
  commitmentStatement:
    'We commit to disciplined craftsmanship, responsive communication, and digital deliverables that stand up to international standards.',
};

export const DEFAULT_CONTACT_CONFIG: ContactConfigData = {
  email: 'info.brandlineit@gmail.com',
  phone: '+8801865471258',
  secondaryPhone: '+8801632029704',
  whatsappNumber: '+8801865471258',
  officeAddressNote: 'Dhaka, Bangladesh · Remote & Global Delivery',
  businessHours: 'Sunday – Thursday · 9:00 AM – 6:00 PM',
  socialLinks: {
    linkedin: '',
    facebook: '',
    instagram: '',
    youtube: '',
    x: '',
  },
};

export const DEFAULT_LEGAL_CONFIG: LegalConfigData = {
  privacyPolicyTitle: 'Privacy Policy',
  privacyPolicyBody:
    'Brandline IT respects your privacy. Information submitted through our Contact and Get a Quote forms—such as your full name, email address, phone number, WhatsApp number, company name, and project details—is collected solely to evaluate your project inquiry and communicate with you regarding requested services.\n\nWe do not sell, rent, or distribute your contact information to unrelated third parties. Stored inquiries are accessible exclusively to authorized Brandline IT team members.\n\nTo request updates or deletion of your inquiry data, please contact us at info.brandlineit@gmail.com.',
  termsTitle: 'Terms & Conditions',
  termsBody:
    'By accessing the Brandline IT website, you agree to use this platform lawfully and refrain from submitting automated spam or unauthorized requests.\n\nAll project scopes, timelines, revision allocations, and pricing are governed by written agreements executed between Brandline IT and the client prior to production.\n\nBrandline IT reserves the right to update service descriptions, packages, and website policies at any time through official platform updates.',
};

export const DEFAULT_ANALYTICS_CONFIG: AnalyticsConfigData = {
  googleAnalyticsId: '',
  searchConsoleMeta: '',
  metaPixelId: '',
};

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    shortDescription:
      'Strategic social media growth, targeted digital advertising, and full-funnel campaign management built to convert attention into measurable business results.',
    overview:
      'Effective digital marketing combines clear brand positioning with disciplined channel execution. We plan, launch, and optimize multi-channel campaigns across Facebook, Instagram, and search ecosystems so your business reaches the right audience with consistent messaging.',
    iconName: 'TrendingUp',
    imageUrl: '/src/assets/images/service_digital_marketing_1796999250835.jpg',
    offerings: [
      'Social Media Marketing',
      'Facebook Marketing',
      'Instagram Marketing',
      'Social Media Management',
      'Content Strategy',
      'Digital Advertising',
      'Campaign Management',
      'Brand Growth Strategy',
    ],
    features: [
      'Audience segmentation and channel positioning',
      'Editorial content calendars tailored to platform behavior',
      'Creative ad testing across static, carousel, and short-form video',
      'Transparent campaign performance tracking and iteration',
    ],
    benefits: [
      'Consistent brand voice across social touchpoints',
      'Structured customer acquisition funnels',
      'Reduced wasted ad spend through disciplined targeting',
      'Clear alignment between creative assets and conversion goals',
    ],
    deliverables: [
      'Channel Strategy & Audience Brief',
      'Monthly Content Calendar',
      'Ad Campaign Architecture & Setup',
      'Performance Summary & Optimization Roadmap',
    ],
    order: 1,
    published: true,
  },
  {
    id: 'graphic-design',
    slug: 'graphic-design',
    title: 'Graphic Design',
    shortDescription:
      'Distinctive brand identities, logo systems, social media creatives, and high-impact promotional visuals crafted for immediate brand recognition.',
    overview:
      'Strong visual communication establishes trust before a single word is read. Our design team builds cohesive brand identity systems, marketing collateral, and digital campaign graphics that distinguish your business in competitive markets.',
    iconName: 'Palette',
    imageUrl: '/src/assets/images/service_graphic_design_1796999250468.jpg',
    offerings: [
      'Brand Identity Design',
      'Logo Design',
      'Social Media Creatives',
      'Promotional Graphics',
      'Marketing Materials',
      'Business Graphics',
      'Advertising Design',
      'Visual Communication Design',
    ],
    features: [
      'Custom vector typography and grid-aligned brand marks',
      'Cohesive color, spacing, and layout documentation',
      'Platform-specific sizing for social feeds, stories, and ads',
      'Print-ready and digital-ready production exports',
    ],
    benefits: [
      'Immediate visual credibility with prospective clients',
      'Consistent presentation across web, print, and social channels',
      'Faster campaign production with reusable design systems',
      'Clearer visual hierarchy that highlights your core offer',
    ],
    deliverables: [
      'Logo Suite & Brand Guidelines',
      'Social & Ad Creative Templates',
      'Business Stationery & Collateral Files',
      'Source Files (SVG, PDF, PNG, EPS)',
    ],
    order: 2,
    published: true,
  },
  {
    id: 'video-editing',
    slug: 'video-editing',
    title: 'Video Editing',
    shortDescription:
      'High-retention Reels, Shorts, corporate films, promotional ads, and crisp motion graphics engineered to capture attention across modern feeds.',
    overview:
      'Video is the highest-leverage medium for modern storytelling and conversion. We transform raw footage and brand messaging into sharp, rhythmically paced edits with clean motion graphics, color grading, and sound design.',
    iconName: 'Film',
    imageUrl: '/src/assets/images/service_video_editing_1796999250152.jpg',
    offerings: [
      'Social Media Video Editing',
      'Reels & Shorts',
      'Promotional Videos',
      'Advertisement Editing',
      'Corporate Videos',
      'Motion Graphics',
      'Brand Videos',
      'Content Editing',
    ],
    features: [
      'Hook-driven pacing optimized for vertical and widescreen feeds',
      'Custom kinetic typography and lower-third motion graphics',
      'Color balancing, audio cleanup, and licensed sound mixing',
      'Multi-aspect ratio exports (16:9, 9:16, 1:1)',
    ],
    benefits: [
      'Higher viewer retention across short-form and long-form channels',
      'Polished, broadcast-grade brand presentation',
      'Turnkey multi-format deliverables ready for immediate publishing',
      'Stronger ad hook performance in paid campaigns',
    ],
    deliverables: [
      'Master High-Resolution Video Exports',
      'Vertical Reels / Shorts Cutdowns',
      'Motion Graphic Title & Caption Overlays',
      'Clean Thumbnail & Audio Stems (as scoped)',
    ],
    order: 3,
    published: true,
  },
  {
    id: 'web-development',
    slug: 'web-development',
    title: 'Web Development',
    shortDescription:
      'Fast, responsive corporate websites, landing pages, portfolios, and e-commerce platforms built with modern architecture and technical SEO.',
    overview:
      'Your website is your central digital asset. We engineer custom, mobile-first web platforms using modern frontend and backend technologies—prioritizing speed, visual clarity, security, and effortless content management.',
    iconName: 'Code2',
    imageUrl: '/src/assets/images/service_web_development_1796999251909.jpg',
    offerings: [
      'Business Websites',
      'Landing Pages',
      'Portfolio Websites',
      'E-commerce Websites',
      'Corporate Websites',
      'Responsive Web Design',
      'Website Maintenance',
      'Website Optimization',
    ],
    features: [
      'Custom responsive UI engineered for desktop, tablet, and mobile',
      'Clean semantic HTML, Schema.org metadata, and XML sitemaps',
      'Secure database, authentication, and CMS integrations',
      'Performance optimization and ongoing maintenance support',
    ],
    benefits: [
      'Conversion-focused user journeys that turn visitors into inquiries',
      'Fast load performance and clean search engine indexing',
      'Full control over pages and content architecture',
      'Scalable architecture ready for future product integrations',
    ],
    deliverables: [
      'Custom Responsive Web Application',
      'Technical SEO & Metadata Configuration',
      'Content Management Integration (as scoped)',
      'Deployment & Post-Launch Support Handover',
    ],
    order: 4,
    published: true,
  },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'sample-digital-marketing',
    slug: 'growth-campaign-architecture-template',
    title: 'Multi-Channel Acquisition & Social Growth System',
    category: 'Digital Marketing',
    summary:
      'Studio showcase illustrating structured Meta ad creative testing, content calendar architecture, and conversion tracking.',
    description:
      'This showcase demonstrates how Brandline IT structures full-funnel digital marketing engagements—from audience segmentation and creative messaging matrices to campaign reporting.',
    objective:
      'Establish a repeatable framework for cold audience discovery, retargeting sequences, and lead form conversion.',
    solution:
      'Organized campaign architecture into awareness, consideration, and conversion tiers paired with refreshed weekly visual and video creatives.',
    deliverables: [
      'Channel Strategy Blueprint',
      'Monthly Editorial Calendar',
      'Paid Ad Creative Matrix',
      'Lead Tracking & Attribution Setup',
    ],
    results: ['Structured full-funnel creative testing and reporting workflow'],
    galleryUrls: ['/src/assets/images/service_digital_marketing_1796999250835.jpg'],
    thumbnailUrl: '/src/assets/images/service_digital_marketing_1796999250835.jpg',
    clientLabel: 'Studio Showcase',
    isSampleTemplate: true,
    featured: true,
    published: true,
  },
  {
    id: 'sample-graphic-design',
    slug: 'brand-identity-system-template',
    title: 'Comprehensive Visual Identity & Collateral System',
    category: 'Graphic Design',
    summary:
      'Studio showcase demonstrating logo geometry, color hierarchy, typography rules, and social creative templates.',
    description:
      'This showcase illustrates how Brandline IT crafts cohesive brand identity systems that translate seamlessly from stationery and pitch decks to paid social advertisements.',
    objective:
      'Create an unmistakable, modular visual identity capable of scaling across digital and physical touchpoints.',
    solution:
      'Developed custom logo lockups, disciplined surface pairings, typographic scales, and reusable social templates.',
    deliverables: [
      'Primary & Secondary Logo Suite',
      'Color & Typography System',
      'Social Media Creative Templates',
      'Corporate Print Collateral',
    ],
    results: ['Cohesive visual system ready for digital and print deployment'],
    galleryUrls: ['/src/assets/images/service_graphic_design_1796999250468.jpg'],
    thumbnailUrl: '/src/assets/images/service_graphic_design_1796999250468.jpg',
    clientLabel: 'Studio Showcase',
    isSampleTemplate: true,
    featured: true,
    published: true,
  },
  {
    id: 'sample-video-editing',
    slug: 'short-form-and-brand-film-template',
    title: 'Brand Film & High-Retention Reels Production',
    category: 'Video Editing',
    summary:
      'Studio showcase highlighting precision editing, motion typography, color grading, and multi-aspect campaign cutdowns.',
    description:
      'This showcase demonstrates our post-production pipeline for corporate brand stories, product promos, and vertical Reels and Shorts.',
    objective:
      'Deliver sharp narrative pacing and cohesive motion graphics tailored for both widescreen web headers and vertical social feeds.',
    solution:
      'Built custom motion title systems, calibrated color grades, clean audio mixes, and aspect-specific deliverable sets.',
    deliverables: [
      'Widescreen Master Brand Video',
      'Vertical Reels & Shorts',
      'Custom Motion Graphic Overlays',
      'Balanced Audio & Color Grade',
    ],
    results: ['Broadcast-ready exports formatted across social and web channels'],
    galleryUrls: ['/src/assets/images/service_video_editing_1796999250152.jpg'],
    thumbnailUrl: '/src/assets/images/service_video_editing_1796999250152.jpg',
    clientLabel: 'Studio Showcase',
    isSampleTemplate: true,
    featured: true,
    published: true,
  },
  {
    id: 'sample-web-development',
    slug: 'corporate-web-platform-template',
    title: 'Modular Corporate Website & Platform Architecture',
    category: 'Web Development',
    summary:
      'Studio showcase illustrating responsive layout architecture, technical SEO readiness, and scalable content management.',
    description:
      'This showcase demonstrates how Brandline IT engineers fast, maintainable corporate websites with structured content management and conversion-ready inquiry workflows.',
    objective:
      'Unify brand storytelling, service education, portfolio presentation, and lead capture into a high-speed responsive web platform.',
    solution:
      'Engineered a component-driven TypeScript frontend paired with secure persistence, structured SEO metadata, and clean editorial controls.',
    deliverables: [
      'Responsive Multi-Page Web App',
      'Modular Content Architecture',
      'Schema.org & Sitemap SEO Setup',
      'Validated Lead Capture Flows',
    ],
    results: ['Fast, accessible responsive architecture engineered for growth'],
    galleryUrls: ['/src/assets/images/service_web_development_1796999251909.jpg'],
    thumbnailUrl: '/src/assets/images/service_web_development_1796999251909.jpg',
    clientLabel: 'Studio Showcase',
    isSampleTemplate: true,
    featured: true,
    published: true,
  },
];

export const DEFAULT_CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs-template-1',
    slug: 'integrated-brand-and-web-launch-framework',
    title: 'Integrated Brand Identity & Web Conversion Framework',
    category: 'Web Development · Graphic Design',
    clientIndustry: 'B2B Technology & Services',
    overview:
      'A structured case study illustrating how Brandline IT pairs visual identity refinement with modern web engineering.',
    challenge:
      'Organizations often struggle with fragmented visual assets and slow websites that fail to clearly communicate service value to prospective clients.',
    strategy:
      'Align brand visual hierarchy, service architecture, and technical SEO under a single conversion-focused web experience.',
    execution:
      'Defined typography and color standards, structured modular service pages, built validated contact and quote funnels, and streamlined content management.',
    solutionsDelivered: [
      'Unified Brand Visual System',
      'Custom Responsive Multi-Page Website',
      'Lead Capture & Quote Routing',
      'Structured Content Architecture',
    ],
    results: ['Cohesive visual identity paired with fast, conversion-ready web delivery'],
    galleryUrls: ['/src/assets/images/service_web_development_1796999251909.jpg'],
    thumbnailUrl: '/src/assets/images/service_web_development_1796999251909.jpg',
    isSampleTemplate: true,
    published: true,
  },
  {
    id: 'cs-template-2',
    slug: 'creative-campaign-and-video-funnel-framework',
    title: 'Creative Campaign & Short-Form Video Funnel Framework',
    category: 'Digital Marketing · Video Editing',
    clientIndustry: 'Consumer & Commercial Brands',
    overview:
      'A structured case study illustrating how strategic ad management and high-retention video editing reinforce one another.',
    challenge:
      'Paid social campaigns underperform when ad creatives lack strong opening hooks, cohesive branding, and structured testing cadence.',
    strategy:
      'Pair rapid short-form video variations with clear audience segmentation and landing page alignment.',
    execution:
      'Produced modular video hooks, kinetic captioning, platform-native graphics, and structured campaign testing workflows.',
    solutionsDelivered: [
      'Campaign Messaging & Audience Strategy',
      'Reels & Ad Video Variations',
      'Custom Ad Creative Graphics',
      'Structured Reporting Cadence',
    ],
    results: ['Unified ad creative production and campaign testing methodology'],
    galleryUrls: ['/src/assets/images/service_video_editing_1796999250152.jpg'],
    thumbnailUrl: '/src/assets/images/service_video_editing_1796999250152.jpg',
    isSampleTemplate: true,
    published: true,
  },
];

export const DEFAULT_PRICING_PACKAGES: PricingPackageItem[] = [
  {
    id: 'pkg-dm-starter',
    category: 'Digital Marketing',
    name: 'Growth Foundation',
    priceDisplay: 'Custom Quote',
    billingNote: 'Scoped to Channels',
    description:
      'Structured social media management and foundational campaign setup for emerging businesses.',
    features: [
      'Social Media Strategy & Audit',
      'Facebook & Instagram Management',
      'Content Calendar & Copywriting',
      'Monthly Performance Summary',
    ],
    deliveryTime: 'Ongoing Monthly',
    revisions: 'Scheduled Review Cycles',
    highlighted: false,
    order: 1,
    published: true,
  },
  {
    id: 'pkg-dm-scale',
    category: 'Digital Marketing',
    name: 'Performance Scale',
    priceDisplay: 'Custom Quote',
    billingNote: 'Scoped to Campaigns',
    description:
      'Full-funnel digital advertising, creative testing, and active campaign optimization.',
    features: [
      'Multi-Platform Paid Advertising',
      'Campaign Funnel & Retargeting Setup',
      'Ad Creative Direction & Copy',
      'Bi-Weekly Optimization & Reporting',
    ],
    deliveryTime: 'Ongoing Monthly',
    revisions: 'Continuous Optimization',
    highlighted: true,
    order: 2,
    published: true,
  },
  {
    id: 'pkg-gd-identity',
    category: 'Graphic Design',
    name: 'Brand Identity Suite',
    priceDisplay: 'Custom Quote',
    billingNote: 'Project Engagement',
    description:
      'Logo design, typography, color palette, and foundational brand guidelines.',
    features: [
      'Primary & Secondary Logo Concepts',
      'Brand Color & Font System',
      'Business Card & Stationery Design',
      'Complete Vector & Print Source Files',
    ],
    deliveryTime: 'Scoped by Project',
    revisions: 'Agreed Revision Rounds',
    highlighted: true,
    order: 3,
    published: true,
  },
  {
    id: 'pkg-gd-creatives',
    category: 'Graphic Design',
    name: 'Campaign Creative Pack',
    priceDisplay: 'Custom Quote',
    billingNote: 'Monthly or Batch',
    description:
      'Cohesive social media creatives, promotional banners, and advertising graphics.',
    features: [
      'Social Media Post & Story Graphics',
      'Promotional & Ad Banner Variations',
      'Consistent Brand Template Styling',
      'High-Resolution Digital Exports',
    ],
    deliveryTime: 'Scoped by Batch',
    revisions: 'Agreed Revision Rounds',
    highlighted: false,
    order: 4,
    published: true,
  },
  {
    id: 'pkg-ve-social',
    category: 'Video Editing',
    name: 'Reels & Social Video',
    priceDisplay: 'Custom Quote',
    billingNote: 'Per Video or Retainer',
    description:
      'Dynamic vertical video editing for Reels, Shorts, and social advertisements.',
    features: [
      'Hook-Focused Pacing & Cutdowns',
      'Clean Subtitles & Kinetic Typography',
      'Color Correction & Audio Balancing',
      'Vertical & Square Format Exports',
    ],
    deliveryTime: 'Scoped by Volume',
    revisions: 'Agreed Revision Rounds',
    highlighted: false,
    order: 5,
    published: true,
  },
  {
    id: 'pkg-ve-brand',
    category: 'Video Editing',
    name: 'Brand & Corporate Film',
    priceDisplay: 'Custom Quote',
    billingNote: 'Project Engagement',
    description:
      'Comprehensive commercial, promotional, or corporate video editing with motion graphics.',
    features: [
      'Narrative Assembly & Story Pacing',
      'Custom Motion Graphics & Lower Thirds',
      'Cinematic Color Grading & Sound Mix',
      'Multi-Platform Delivery Formats',
    ],
    deliveryTime: 'Scoped by Duration',
    revisions: 'Agreed Revision Rounds',
    highlighted: true,
    order: 6,
    published: true,
  },
  {
    id: 'pkg-wd-business',
    category: 'Web Development',
    name: 'Business & Portfolio Web',
    priceDisplay: 'Custom Quote',
    billingNote: 'Project Engagement',
    description:
      'Responsive business or portfolio website engineered for clarity, speed, and lead capture.',
    features: [
      'Custom Responsive UI Architecture',
      'Contact & Quote Capture Integration',
      'On-Page Technical SEO Foundations',
      'Performance & Accessibility Review',
    ],
    deliveryTime: 'Scoped by Pages',
    revisions: 'Milestone Review Stages',
    highlighted: false,
    order: 7,
    published: true,
  },
  {
    id: 'pkg-wd-custom',
    category: 'Web Development',
    name: 'Corporate & E-commerce Platform',
    priceDisplay: 'Custom Quote',
    billingNote: 'Custom Architecture',
    description:
      'Full-featured corporate or e-commerce web application with CMS and database integration.',
    features: [
      'Multi-Page Architecture & Custom CMS',
      'E-commerce or Custom Data Workflows',
      'Schema.org & Sitemap Configuration',
      'Post-Launch Maintenance Options',
    ],
    deliveryTime: 'Scoped by Architecture',
    revisions: 'Milestone Review Stages',
    highlighted: true,
    order: 8,
    published: true,
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-placeholder-1',
    authorName: 'Partner Feedback',
    authorRole: 'Client Organization',
    company: 'Digital Growth Engagement',
    quote:
      'Brandline IT unites creative strategy, visual branding, video storytelling, and responsive web development under one reliable team.',
    verified: false,
    isPlaceholder: true,
    published: true,
  },
  {
    id: 'test-placeholder-2',
    authorName: 'Client Collaboration',
    authorRole: 'Brand Leadership',
    company: 'Multi-Service Retainer',
    quote:
      'Working with one cohesive agency for campaigns, brand visuals, and web architecture keeps communication clear and deliverables consistent.',
    verified: false,
    isPlaceholder: true,
    published: true,
  },
];

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What core services does Brandline IT provide?',
    answer:
      'Brandline IT specializes in four core disciplines: Digital Marketing, Graphic Design, Video Editing, and Web Development. Clients can engage us for a single discipline or an integrated multi-service growth partnership.',
    category: 'General',
    order: 1,
    published: true,
  },
  {
    id: 'faq-2',
    question: 'How does Brandline IT price its packages and custom projects?',
    answer:
      'Because every business has distinct scope, volume, and technical requirements, pricing is tailored after an initial Discovery review. You can view package structures on our Pricing page or request a detailed proposal via Get a Quote.',
    category: 'Pricing',
    order: 2,
    published: true,
  },
  {
    id: 'faq-3',
    question: 'What is your typical project workflow from start to finish?',
    answer:
      'We follow a structured six-stage workflow: Discovery, Strategy, Planning, Execution, Review, and Delivery. This ensures clear expectations, milestone checkpoints, and quality control before final handover.',
    category: 'Process',
    order: 3,
    published: true,
  },
  {
    id: 'faq-4',
    question: 'Can you handle both brand visuals and website development together?',
    answer:
      'Yes. Combining Graphic Design, Video Editing, Web Development, and Digital Marketing within one agency ensures your brand identity, motion assets, website interface, and ad campaigns stay visually and strategically consistent.',
    category: 'Services',
    order: 4,
    published: true,
  },
  {
    id: 'faq-5',
    question: 'Do you provide ongoing website maintenance and monthly marketing support?',
    answer:
      'Yes. We offer ongoing Website Maintenance, Website Optimization, and monthly Social Media & Campaign Management retainers scoped to your operational requirements.',
    category: 'Support',
    order: 5,
    published: true,
  },
  {
    id: 'faq-6',
    question: 'How quickly will I receive a response after submitting an inquiry?',
    answer:
      'All inquiries submitted through Contact Us or Get a Quote are logged directly for team review. Our team responds promptly during business hours via email, phone, or WhatsApp.',
    category: 'General',
    order: 6,
    published: true,
  },
];

export const DEFAULT_BLOG_POSTS: BlogPostItem[] = [
  {
    id: 'blog-brand-consistency',
    slug: 'why-unified-brand-and-web-systems-outperform-fragmented-vendors',
    title: 'Why Unified Brand, Video, and Web Systems Outperform Fragmented Vendors',
    category: 'Business Growth',
    excerpt:
      'Connecting brand identity design, video storytelling, and technical web development creates compounding trust across every customer touchpoint.',
    content:
      'When businesses hire separate vendors for logo design, social media ads, video production, and website engineering, the customer experience often feels disjointed.\n\nA prospect clicks a compelling ad, arrives on a website with a completely different visual tone, and hesitates. Consistency is not merely an aesthetic preference—it is a conversion multiplier.\n\nAt Brandline IT, our four core disciplines operate from a single strategic brief:\n\nShared Visual Language: Typography, spacing, and color systems established in Graphic Design carry directly into web components and video lower-thirds.\n\nAligned Messaging: Digital Marketing copywriters and Web Development architects structure headlines around the same core value proposition.\n\nFaster Iteration: Insights from ad performance directly inform landing page refinements and future video hooks.\n\nBy unifying creative thinking with technical execution, organizations build digital assets that reinforce credibility at every step of the buyer journey.',
    featuredImageUrl: '/src/assets/images/hero_agency_studio_1796999251021.jpg',
    authorName: 'Brandline IT Editorial',
    seoTitle: 'Unified Brand & Web Systems | Brandline IT Insights',
    seoDescription:
      'Learn why connecting digital marketing, graphic design, video editing, and web development drives stronger customer trust and conversion.',
    readTime: '4 min read',
    published: true,
    publishedAt: '2026-12-01',
  },
  {
    id: 'blog-technical-seo-web',
    slug: 'technical-foundations-every-modern-business-website-needs',
    title: 'The Technical Foundations Every Modern Business Website Needs',
    category: 'Web Development',
    excerpt:
      'Speed, semantic markup, accessible controls, and clean structured data form the backbone of high-converting corporate websites.',
    content:
      'A visually impressive website only delivers business value when search engines can index it cleanly and visitors can navigate it effortlessly on any device.\n\nKey technical priorities we build into Brandline IT web projects include:\n\nSemantic Document Structure: Clear heading hierarchy, landmark regions, and descriptive alt attributes.\n\nPerformance Discipline: Optimized image ratios, minimal layout shifts, and responsive mobile-first grids.\n\nSearch & Social Readiness: Unique page titles, Open Graph metadata, XML sitemaps, robots directives, and Schema.org JSON-LD markup.\n\nConversion Integrity: Validated inquiry forms with immediate feedback states and accessible error messaging.\n\nInvesting in these fundamentals protects your brand visibility and ensures every marketing campaign lands on a dependable digital foundation.',
    featuredImageUrl: '/src/assets/images/service_web_development_1796999251909.jpg',
    authorName: 'Brandline IT Engineering',
    seoTitle: 'Technical Foundations for Modern Websites | Brandline IT',
    seoDescription:
      'Explore essential web development standards including semantic HTML, Core Web Vitals, Schema.org data, and conversion-ready forms.',
    readTime: '5 min read',
    published: true,
    publishedAt: '2026-12-05',
  },
  {
    id: 'blog-short-form-video-retention',
    slug: 'structuring-short-form-video-edits-for-brand-clarity-and-retention',
    title: 'Structuring Short-Form Video Edits for Brand Clarity and Retention',
    category: 'Video Editing',
    excerpt:
      'How intentional opening hooks, clean motion typography, and disciplined audio pacing turn raw footage into effective campaign assets.',
    content:
      'Attention on social feeds is earned in the first two seconds. However, fast cuts alone do not build brand authority—clarity does.\n\nWhen editing Reels, Shorts, and promotional videos at Brandline IT, we focus on three essentials:\n\nVisual & Narrative Hook: Lead immediately with the core problem, visual contrast, or clear outcome.\n\nReadable Motion Graphics: Use disciplined typography and brand-aligned color contrast so viewers watching without audio still absorb the message.\n\nIntentional Pacing & Sound: Clean voice levels, subtle rhythmic transitions, and calibrated color grading maintain professionalism from first frame to CTA.\n\nGreat video editing serves the message and leaves viewers with a clear next step.',
    featuredImageUrl: '/src/assets/images/service_video_editing_1796999250152.jpg',
    authorName: 'Brandline IT Studio',
    seoTitle: 'Short-Form Video Editing Strategy | Brandline IT',
    seoDescription:
      'Discover how hook pacing, motion graphics, and color grading elevate social media Reels, Shorts, and brand advertisements.',
    readTime: '4 min read',
    published: true,
    publishedAt: '2026-12-08',
  },
];

export const DEFAULT_CUSTOM_PAGES: CustomPageItem[] = [];

export const CORE_PAGE_KEYS: CorePageKey[] = [
  'home',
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
];

export const DEFAULT_CORE_PAGES_CONFIG: CorePagesConfigMap = {
  home: {
    key: 'home',
    label: 'Home',
    route: '/',
    headline: 'Digital Solutions That Drive Real Growth.',
    subtitle:
      'We combine creativity, technology, and strategy to help businesses build powerful digital experiences, strengthen their brands, and grow in the digital world.',
    seoTitle: 'Brandline IT — Digital Solution, Real Growth',
    seoDescription:
      'Brandline IT is an IT solutions and digital creative agency specializing in Digital Marketing, Graphic Design, Video Editing, and Web Development.',
    extraSections: [],
  },
  about: {
    key: 'about',
    label: 'About Us',
    route: '/about',
    headline: 'Creative Thinking. Digital Solutions. Real Growth.',
    subtitle:
      'Brandline IT is an IT solutions and digital creative agency partnering with organizations ready to strengthen their brand identity, media output, and digital platforms.',
    seoTitle: 'About Us — Brandline IT',
    seoDescription:
      'Learn about Brandline IT, our mission, vision, core values, and unified expertise across digital marketing, graphic design, video editing, and web development.',
    extraSections: [],
  },
  services: {
    key: 'services',
    label: 'Services Overview',
    route: '/services',
    headline: 'Integrated Creative & Technical Services Built for Real Growth.',
    subtitle:
      'Every discipline operates within one unified agency workflow—aligning strategy, visual identity, video production, and modern web development.',
    seoTitle: 'Services — Brandline IT',
    seoDescription:
      'Explore Brandline IT services: Digital Marketing, Graphic Design, Video Editing, and Web Development.',
    extraSections: [],
  },
  portfolio: {
    key: 'portfolio',
    label: 'Portfolio',
    route: '/portfolio',
    headline: 'Selected Work & Studio Showcases',
    subtitle:
      'Browse projects across our four core disciplines: Digital Marketing, Graphic Design, Video Editing, and Web Development.',
    seoTitle: 'Portfolio — Brandline IT',
    seoDescription:
      'Explore Brandline IT portfolio showcases across Digital Marketing, Graphic Design, Video Editing, and Web Development.',
    extraSections: [],
  },
  'case-studies': {
    key: 'case-studies',
    label: 'Case Studies',
    route: '/case-studies',
    headline: 'Strategy, Execution & Verified Outcomes',
    subtitle:
      'In-depth documentation of how Brandline IT solves business challenges across marketing, design, video, and web engineering.',
    seoTitle: 'Case Studies — Brandline IT',
    seoDescription:
      'Examine Brandline IT case studies detailing project challenges, creative strategy, execution, and verified business outcomes.',
    extraSections: [],
  },
  process: {
    key: 'process',
    label: 'Our Process',
    route: '/process',
    headline: 'A Six-Stage Delivery Model Built for Clarity and Execution.',
    subtitle:
      'Every Brandline IT engagement moves through six structured phases so goals, timelines, revisions, and deliverables stay transparent from day one.',
    seoTitle: 'Our Process — Brandline IT',
    seoDescription:
      "Discover Brandline IT's six-phase client workflow: Discovery, Strategy, Planning, Execution, Review, and Delivery.",
    extraSections: [],
  },
  pricing: {
    key: 'pricing',
    label: 'Pricing & Packages',
    route: '/pricing',
    headline: 'Transparent Package Structures Tailored to Your Scope.',
    subtitle:
      'Packages are organized across our four core disciplines. Exact investment figures are scoped around your requirements via a tailored project quote.',
    seoTitle: 'Pricing & Packages — Brandline IT',
    seoDescription:
      'Explore editable service packages across Digital Marketing, Graphic Design, Video Editing, and Web Development, or request a custom scope.',
    extraSections: [],
  },
  contact: {
    key: 'contact',
    label: 'Contact Us',
    route: '/contact',
    headline: 'Let’s Discuss Your Next Digital Initiative.',
    subtitle:
      'Send us your inquiry using the form below or connect through our direct contact channels.',
    seoTitle: 'Contact Us — Brandline IT',
    seoDescription:
      'Reach Brandline IT to discuss Digital Marketing, Graphic Design, Video Editing, or Web Development projects.',
    extraSections: [],
  },
  'get-a-quote': {
    key: 'get-a-quote',
    label: 'Get a Quote',
    route: '/get-a-quote',
    headline: 'Request a Custom Project Quote',
    subtitle:
      'Share your scope, timeline, and business objectives. Our team reviews every submission and prepares a structured proposal.',
    seoTitle: 'Get a Quote — Brandline IT',
    seoDescription:
      'Request a tailored project quote from Brandline IT for Digital Marketing, Graphic Design, Video Editing, or Web Development.',
    extraSections: [],
  },
  faq: {
    key: 'faq',
    label: 'FAQ',
    route: '/faq',
    headline: 'Frequently Asked Questions',
    subtitle:
      'Clear answers on how Brandline IT scopes, delivers, and supports digital projects.',
    seoTitle: 'Frequently Asked Questions — Brandline IT',
    seoDescription:
      'Answers to common questions about Brandline IT services, workflow, pricing, and ongoing project support.',
    extraSections: [],
  },
  blog: {
    key: 'blog',
    label: 'Blog & Insights',
    route: '/blog',
    headline: 'Perspectives on Strategy, Design, Video & Web Engineering',
    subtitle:
      'Research, practical playbooks, and editorial notes from our strategy, creative, video, and web engineering teams.',
    seoTitle: 'Blog & Insights — Brandline IT',
    seoDescription:
      'Insights on Digital Marketing, Graphic Design, Video Editing, Web Development, Technology, and Business Growth from Brandline IT.',
    extraSections: [],
  },
  'privacy-policy': {
    key: 'privacy-policy',
    label: 'Privacy Policy',
    route: '/privacy-policy',
    headline: 'Privacy Policy',
    subtitle: 'How Brandline IT collects, secures, and manages submitted inquiry information.',
    seoTitle: 'Privacy Policy — Brandline IT',
    seoDescription:
      'Read the Brandline IT privacy policy covering contact inquiries, data handling, and security.',
    extraSections: [],
  },
  'terms-and-conditions': {
    key: 'terms-and-conditions',
    label: 'Terms & Conditions',
    route: '/terms-and-conditions',
    headline: 'Terms & Conditions',
    subtitle: 'Terms governing website usage and Brandline IT project engagements.',
    seoTitle: 'Terms & Conditions — Brandline IT',
    seoDescription:
      'Read the Brandline IT terms and conditions governing website usage and project engagements.',
    extraSections: [],
  },
};

