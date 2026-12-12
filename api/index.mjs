// src/serverApp.ts
import express from "express";
import fs from "fs";
import os from "os";
import path from "path";
import crypto from "crypto";
import dotenv from "dotenv";

// src/content/defaultContent.ts
var DEFAULT_HOME_CONFIG = {
  heroHeadline: "Digital Solutions That Drive Real Growth.",
  heroSubtitle: "We combine creativity, technology, and strategy to help businesses build powerful digital experiences, strengthen their brands, and grow in the digital world.",
  heroPrimaryCta: "Start a Project",
  heroSecondaryCta: "Explore Our Services",
  introHeadline: "Your Creative Technology & Digital Growth Partner",
  introBody: "Brandline IT is an IT solutions and digital creative agency built for modern organizations. We unite strategic digital marketing, disciplined brand design, high-retention video production, and scalable web engineering under one cohesive studio.",
  servicesHeadline: "Integrated Digital Capabilities",
  servicesSubtitle: "Four specialized disciplines engineered to work together as a unified growth system for your brand.",
  whyChooseItems: [
    {
      title: "Creative Excellence",
      description: "Custom visual systems and media assets crafted specifically for your brand positioning rather than generic templates."
    },
    {
      title: "Strategic Thinking",
      description: "Every campaign, design deliverable, and web platform is anchored in measurable business objectives and audience behavior."
    },
    {
      title: "Professional Execution",
      description: "Structured workflows, clear milestones, and reliable communication from initial discovery through final delivery."
    },
    {
      title: "Quality-Focused Approach",
      description: "Rigorous internal review across typography, motion pacing, code performance, and campaign targeting before launch."
    },
    {
      title: "Modern Technology",
      description: "Contemporary full-stack web architectures, responsive layouts, and search-ready technical foundations built to scale."
    },
    {
      title: "Client-Centered Solutions",
      description: "Tailored scopes and transparent collaboration aligned around your team capacity, timelines, and growth stage."
    }
  ],
  companyIntroHeadline: "Built on Strategy, Craft, and Accountability",
  companyIntroBody: "Rather than separating design, content, marketing, and engineering into disconnected vendors, Brandline IT delivers integrated digital execution. Every visual, video, campaign, and web experience reinforces the same brand story.",
  stats: [
    {
      label: "Core Disciplines",
      value: "Four",
      note: "Marketing, Design, Video & Web",
      verified: true
    },
    {
      label: "Workflow Phases",
      value: "Six",
      note: "Discovery through Delivery",
      verified: true
    }
  ],
  finalCtaHeadline: "Let's Build Something Exceptional.",
  finalCtaSubtitle: "Share your objectives with our team and receive a structured project scope tailored to your timeline.",
  finalCtaButton: "Get Started"
};
var DEFAULT_ABOUT_CONFIG = {
  headline: "Creative Thinking. Digital Solutions. Real Growth.",
  subtitle: "Brandline IT is an IT solutions and digital creative agency dedicated to helping ambitious businesses communicate clearly, look unmistakable, and scale online.",
  story: "Brandline IT was established to bridge the gap between creative studios and technical web teams. By bringing marketing strategy, brand identity design, video production, and full-stack web engineering into one agency, we help organizations launch cohesive digital experiences without vendor fragmentation.",
  mission: "To deliver strategic digital marketing, distinctive brand design, compelling video production, and modern web engineering that generate sustainable, measurable growth for our partners.",
  vision: "To be a trusted international digital agency recognized for precision craft, transparent collaboration, and enduring business impact.",
  coreValues: [
    {
      title: "Integrity & Honesty",
      description: "Transparent communication, realistic timelines, and verified reporting without inflated claims."
    },
    {
      title: "Purposeful Creativity",
      description: "Visuals and storytelling designed to clarify value and earn audience trust."
    },
    {
      title: "Technical Discipline",
      description: "Clean, maintainable, fast, and accessible digital products engineered for long-term scalability."
    },
    {
      title: "Continuous Growth",
      description: "Iterating alongside evolving platforms, search standards, and customer expectations."
    }
  ],
  expertiseSummary: "Our cross-functional capabilities span four core pillars: Digital Marketing, Graphic Design, Video Editing, and Web Development\u2014allowing organizations to consolidate brand identity and growth execution with one team.",
  approachSummary: "Every engagement follows a six-stage delivery model\u2014Discovery, Strategy, Planning, Execution, Review, and Delivery\u2014ensuring creative decisions and technical builds stay aligned with real business goals.",
  differentiators: [
    {
      title: "Unified Multi-Disciplinary Execution",
      description: "Brand identity, video assets, campaigns, and web architecture share one cohesive visual and strategic system."
    },
    {
      title: "Zero-Template Philosophy",
      description: "Solutions are tailored to each client industry, audience, and operational requirement."
    },
    {
      title: "Scalable Foundations",
      description: "From modular web codebases to structured brand guidelines, deliverables remain practical as your business expands."
    }
  ],
  commitmentStatement: "We commit to disciplined craftsmanship, responsive communication, and digital deliverables that stand up to international standards."
};
var DEFAULT_CONTACT_CONFIG = {
  email: "info.brandlineit@gmail.com",
  phone: "+8801865471258",
  secondaryPhone: "+8801632029704",
  whatsappNumber: "+8801865471258",
  officeAddressNote: "Dhaka, Bangladesh \xB7 Remote & Global Delivery",
  businessHours: "Sunday \u2013 Thursday \xB7 9:00 AM \u2013 6:00 PM",
  socialLinks: {
    linkedin: "",
    facebook: "",
    instagram: "",
    youtube: "",
    x: ""
  }
};
var DEFAULT_LEGAL_CONFIG = {
  privacyPolicyTitle: "Privacy Policy",
  privacyPolicyBody: "Brandline IT respects your privacy. Information submitted through our Contact and Get a Quote forms\u2014such as your full name, email address, phone number, WhatsApp number, company name, and project details\u2014is collected solely to evaluate your project inquiry and communicate with you regarding requested services.\n\nWe do not sell, rent, or distribute your contact information to unrelated third parties. Stored inquiries are accessible exclusively to authorized Brandline IT team members.\n\nTo request updates or deletion of your inquiry data, please contact us at info.brandlineit@gmail.com.",
  termsTitle: "Terms & Conditions",
  termsBody: "By accessing the Brandline IT website, you agree to use this platform lawfully and refrain from submitting automated spam or unauthorized requests.\n\nAll project scopes, timelines, revision allocations, and pricing are governed by written agreements executed between Brandline IT and the client prior to production.\n\nBrandline IT reserves the right to update service descriptions, packages, and website policies at any time through official platform updates."
};
var DEFAULT_ANALYTICS_CONFIG = {
  googleAnalyticsId: "",
  searchConsoleMeta: "",
  metaPixelId: ""
};
var DEFAULT_SERVICES = [
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortDescription: "Strategic social media growth, targeted digital advertising, and full-funnel campaign management built to convert attention into measurable business results.",
    overview: "Effective digital marketing combines clear brand positioning with disciplined channel execution. We plan, launch, and optimize multi-channel campaigns across Facebook, Instagram, and search ecosystems so your business reaches the right audience with consistent messaging.",
    iconName: "TrendingUp",
    imageUrl: "/src/assets/images/service_digital_marketing_1796999250835.jpg",
    offerings: [
      "Social Media Marketing",
      "Facebook Marketing",
      "Instagram Marketing",
      "Social Media Management",
      "Content Strategy",
      "Digital Advertising",
      "Campaign Management",
      "Brand Growth Strategy"
    ],
    features: [
      "Audience segmentation and channel positioning",
      "Editorial content calendars tailored to platform behavior",
      "Creative ad testing across static, carousel, and short-form video",
      "Transparent campaign performance tracking and iteration"
    ],
    benefits: [
      "Consistent brand voice across social touchpoints",
      "Structured customer acquisition funnels",
      "Reduced wasted ad spend through disciplined targeting",
      "Clear alignment between creative assets and conversion goals"
    ],
    deliverables: [
      "Channel Strategy & Audience Brief",
      "Monthly Content Calendar",
      "Ad Campaign Architecture & Setup",
      "Performance Summary & Optimization Roadmap"
    ],
    order: 1,
    published: true
  },
  {
    id: "graphic-design",
    slug: "graphic-design",
    title: "Graphic Design",
    shortDescription: "Distinctive brand identities, logo systems, social media creatives, and high-impact promotional visuals crafted for immediate brand recognition.",
    overview: "Strong visual communication establishes trust before a single word is read. Our design team builds cohesive brand identity systems, marketing collateral, and digital campaign graphics that distinguish your business in competitive markets.",
    iconName: "Palette",
    imageUrl: "/src/assets/images/service_graphic_design_1796999250468.jpg",
    offerings: [
      "Brand Identity Design",
      "Logo Design",
      "Social Media Creatives",
      "Promotional Graphics",
      "Marketing Materials",
      "Business Graphics",
      "Advertising Design",
      "Visual Communication Design"
    ],
    features: [
      "Custom vector typography and grid-aligned brand marks",
      "Cohesive color, spacing, and layout documentation",
      "Platform-specific sizing for social feeds, stories, and ads",
      "Print-ready and digital-ready production exports"
    ],
    benefits: [
      "Immediate visual credibility with prospective clients",
      "Consistent presentation across web, print, and social channels",
      "Faster campaign production with reusable design systems",
      "Clearer visual hierarchy that highlights your core offer"
    ],
    deliverables: [
      "Logo Suite & Brand Guidelines",
      "Social & Ad Creative Templates",
      "Business Stationery & Collateral Files",
      "Source Files (SVG, PDF, PNG, EPS)"
    ],
    order: 2,
    published: true
  },
  {
    id: "video-editing",
    slug: "video-editing",
    title: "Video Editing",
    shortDescription: "High-retention Reels, Shorts, corporate films, promotional ads, and crisp motion graphics engineered to capture attention across modern feeds.",
    overview: "Video is the highest-leverage medium for modern storytelling and conversion. We transform raw footage and brand messaging into sharp, rhythmically paced edits with clean motion graphics, color grading, and sound design.",
    iconName: "Film",
    imageUrl: "/src/assets/images/service_video_editing_1796999250152.jpg",
    offerings: [
      "Social Media Video Editing",
      "Reels & Shorts",
      "Promotional Videos",
      "Advertisement Editing",
      "Corporate Videos",
      "Motion Graphics",
      "Brand Videos",
      "Content Editing"
    ],
    features: [
      "Hook-driven pacing optimized for vertical and widescreen feeds",
      "Custom kinetic typography and lower-third motion graphics",
      "Color balancing, audio cleanup, and licensed sound mixing",
      "Multi-aspect ratio exports (16:9, 9:16, 1:1)"
    ],
    benefits: [
      "Higher viewer retention across short-form and long-form channels",
      "Polished, broadcast-grade brand presentation",
      "Turnkey multi-format deliverables ready for immediate publishing",
      "Stronger ad hook performance in paid campaigns"
    ],
    deliverables: [
      "Master High-Resolution Video Exports",
      "Vertical Reels / Shorts Cutdowns",
      "Motion Graphic Title & Caption Overlays",
      "Clean Thumbnail & Audio Stems (as scoped)"
    ],
    order: 3,
    published: true
  },
  {
    id: "web-development",
    slug: "web-development",
    title: "Web Development",
    shortDescription: "Fast, responsive corporate websites, landing pages, portfolios, and e-commerce platforms built with modern architecture and technical SEO.",
    overview: "Your website is your central digital asset. We engineer custom, mobile-first web platforms using modern frontend and backend technologies\u2014prioritizing speed, visual clarity, security, and effortless content management.",
    iconName: "Code2",
    imageUrl: "/src/assets/images/service_web_development_1796999251909.jpg",
    offerings: [
      "Business Websites",
      "Landing Pages",
      "Portfolio Websites",
      "E-commerce Websites",
      "Corporate Websites",
      "Responsive Web Design",
      "Website Maintenance",
      "Website Optimization"
    ],
    features: [
      "Custom responsive UI engineered for desktop, tablet, and mobile",
      "Clean semantic HTML, Schema.org metadata, and XML sitemaps",
      "Secure database, authentication, and CMS integrations",
      "Performance optimization and ongoing maintenance support"
    ],
    benefits: [
      "Conversion-focused user journeys that turn visitors into inquiries",
      "Fast load performance and clean search engine indexing",
      "Full control over pages and content architecture",
      "Scalable architecture ready for future product integrations"
    ],
    deliverables: [
      "Custom Responsive Web Application",
      "Technical SEO & Metadata Configuration",
      "Content Management Integration (as scoped)",
      "Deployment & Post-Launch Support Handover"
    ],
    order: 4,
    published: true
  }
];
var DEFAULT_PROJECTS = [
  {
    id: "sample-digital-marketing",
    slug: "growth-campaign-architecture-template",
    title: "Multi-Channel Acquisition & Social Growth System",
    category: "Digital Marketing",
    summary: "Studio showcase illustrating structured Meta ad creative testing, content calendar architecture, and conversion tracking.",
    description: "This showcase demonstrates how Brandline IT structures full-funnel digital marketing engagements\u2014from audience segmentation and creative messaging matrices to campaign reporting.",
    objective: "Establish a repeatable framework for cold audience discovery, retargeting sequences, and lead form conversion.",
    solution: "Organized campaign architecture into awareness, consideration, and conversion tiers paired with refreshed weekly visual and video creatives.",
    deliverables: [
      "Channel Strategy Blueprint",
      "Monthly Editorial Calendar",
      "Paid Ad Creative Matrix",
      "Lead Tracking & Attribution Setup"
    ],
    results: ["Structured full-funnel creative testing and reporting workflow"],
    galleryUrls: ["/src/assets/images/service_digital_marketing_1796999250835.jpg"],
    thumbnailUrl: "/src/assets/images/service_digital_marketing_1796999250835.jpg",
    clientLabel: "Studio Showcase",
    isSampleTemplate: true,
    featured: true,
    published: true
  },
  {
    id: "sample-graphic-design",
    slug: "brand-identity-system-template",
    title: "Comprehensive Visual Identity & Collateral System",
    category: "Graphic Design",
    summary: "Studio showcase demonstrating logo geometry, color hierarchy, typography rules, and social creative templates.",
    description: "This showcase illustrates how Brandline IT crafts cohesive brand identity systems that translate seamlessly from stationery and pitch decks to paid social advertisements.",
    objective: "Create an unmistakable, modular visual identity capable of scaling across digital and physical touchpoints.",
    solution: "Developed custom logo lockups, disciplined surface pairings, typographic scales, and reusable social templates.",
    deliverables: [
      "Primary & Secondary Logo Suite",
      "Color & Typography System",
      "Social Media Creative Templates",
      "Corporate Print Collateral"
    ],
    results: ["Cohesive visual system ready for digital and print deployment"],
    galleryUrls: ["/src/assets/images/service_graphic_design_1796999250468.jpg"],
    thumbnailUrl: "/src/assets/images/service_graphic_design_1796999250468.jpg",
    clientLabel: "Studio Showcase",
    isSampleTemplate: true,
    featured: true,
    published: true
  },
  {
    id: "sample-video-editing",
    slug: "short-form-and-brand-film-template",
    title: "Brand Film & High-Retention Reels Production",
    category: "Video Editing",
    summary: "Studio showcase highlighting precision editing, motion typography, color grading, and multi-aspect campaign cutdowns.",
    description: "This showcase demonstrates our post-production pipeline for corporate brand stories, product promos, and vertical Reels and Shorts.",
    objective: "Deliver sharp narrative pacing and cohesive motion graphics tailored for both widescreen web headers and vertical social feeds.",
    solution: "Built custom motion title systems, calibrated color grades, clean audio mixes, and aspect-specific deliverable sets.",
    deliverables: [
      "Widescreen Master Brand Video",
      "Vertical Reels & Shorts",
      "Custom Motion Graphic Overlays",
      "Balanced Audio & Color Grade"
    ],
    results: ["Broadcast-ready exports formatted across social and web channels"],
    galleryUrls: ["/src/assets/images/service_video_editing_1796999250152.jpg"],
    thumbnailUrl: "/src/assets/images/service_video_editing_1796999250152.jpg",
    clientLabel: "Studio Showcase",
    isSampleTemplate: true,
    featured: true,
    published: true
  },
  {
    id: "sample-web-development",
    slug: "corporate-web-platform-template",
    title: "Modular Corporate Website & Platform Architecture",
    category: "Web Development",
    summary: "Studio showcase illustrating responsive layout architecture, technical SEO readiness, and scalable content management.",
    description: "This showcase demonstrates how Brandline IT engineers fast, maintainable corporate websites with structured content management and conversion-ready inquiry workflows.",
    objective: "Unify brand storytelling, service education, portfolio presentation, and lead capture into a high-speed responsive web platform.",
    solution: "Engineered a component-driven TypeScript frontend paired with secure persistence, structured SEO metadata, and clean editorial controls.",
    deliverables: [
      "Responsive Multi-Page Web App",
      "Modular Content Architecture",
      "Schema.org & Sitemap SEO Setup",
      "Validated Lead Capture Flows"
    ],
    results: ["Fast, accessible responsive architecture engineered for growth"],
    galleryUrls: ["/src/assets/images/service_web_development_1796999251909.jpg"],
    thumbnailUrl: "/src/assets/images/service_web_development_1796999251909.jpg",
    clientLabel: "Studio Showcase",
    isSampleTemplate: true,
    featured: true,
    published: true
  }
];
var DEFAULT_CASE_STUDIES = [
  {
    id: "cs-template-1",
    slug: "integrated-brand-and-web-launch-framework",
    title: "Integrated Brand Identity & Web Conversion Framework",
    category: "Web Development \xB7 Graphic Design",
    clientIndustry: "B2B Technology & Services",
    overview: "A structured case study illustrating how Brandline IT pairs visual identity refinement with modern web engineering.",
    challenge: "Organizations often struggle with fragmented visual assets and slow websites that fail to clearly communicate service value to prospective clients.",
    strategy: "Align brand visual hierarchy, service architecture, and technical SEO under a single conversion-focused web experience.",
    execution: "Defined typography and color standards, structured modular service pages, built validated contact and quote funnels, and streamlined content management.",
    solutionsDelivered: [
      "Unified Brand Visual System",
      "Custom Responsive Multi-Page Website",
      "Lead Capture & Quote Routing",
      "Structured Content Architecture"
    ],
    results: ["Cohesive visual identity paired with fast, conversion-ready web delivery"],
    galleryUrls: ["/src/assets/images/service_web_development_1796999251909.jpg"],
    thumbnailUrl: "/src/assets/images/service_web_development_1796999251909.jpg",
    isSampleTemplate: true,
    published: true
  },
  {
    id: "cs-template-2",
    slug: "creative-campaign-and-video-funnel-framework",
    title: "Creative Campaign & Short-Form Video Funnel Framework",
    category: "Digital Marketing \xB7 Video Editing",
    clientIndustry: "Consumer & Commercial Brands",
    overview: "A structured case study illustrating how strategic ad management and high-retention video editing reinforce one another.",
    challenge: "Paid social campaigns underperform when ad creatives lack strong opening hooks, cohesive branding, and structured testing cadence.",
    strategy: "Pair rapid short-form video variations with clear audience segmentation and landing page alignment.",
    execution: "Produced modular video hooks, kinetic captioning, platform-native graphics, and structured campaign testing workflows.",
    solutionsDelivered: [
      "Campaign Messaging & Audience Strategy",
      "Reels & Ad Video Variations",
      "Custom Ad Creative Graphics",
      "Structured Reporting Cadence"
    ],
    results: ["Unified ad creative production and campaign testing methodology"],
    galleryUrls: ["/src/assets/images/service_video_editing_1796999250152.jpg"],
    thumbnailUrl: "/src/assets/images/service_video_editing_1796999250152.jpg",
    isSampleTemplate: true,
    published: true
  }
];
var DEFAULT_PRICING_PACKAGES = [
  {
    id: "pkg-dm-starter",
    category: "Digital Marketing",
    name: "Growth Foundation",
    priceDisplay: "Custom Quote",
    billingNote: "Scoped to Channels",
    description: "Structured social media management and foundational campaign setup for emerging businesses.",
    features: [
      "Social Media Strategy & Audit",
      "Facebook & Instagram Management",
      "Content Calendar & Copywriting",
      "Monthly Performance Summary"
    ],
    deliveryTime: "Ongoing Monthly",
    revisions: "Scheduled Review Cycles",
    highlighted: false,
    order: 1,
    published: true
  },
  {
    id: "pkg-dm-scale",
    category: "Digital Marketing",
    name: "Performance Scale",
    priceDisplay: "Custom Quote",
    billingNote: "Scoped to Campaigns",
    description: "Full-funnel digital advertising, creative testing, and active campaign optimization.",
    features: [
      "Multi-Platform Paid Advertising",
      "Campaign Funnel & Retargeting Setup",
      "Ad Creative Direction & Copy",
      "Bi-Weekly Optimization & Reporting"
    ],
    deliveryTime: "Ongoing Monthly",
    revisions: "Continuous Optimization",
    highlighted: true,
    order: 2,
    published: true
  },
  {
    id: "pkg-gd-identity",
    category: "Graphic Design",
    name: "Brand Identity Suite",
    priceDisplay: "Custom Quote",
    billingNote: "Project Engagement",
    description: "Logo design, typography, color palette, and foundational brand guidelines.",
    features: [
      "Primary & Secondary Logo Concepts",
      "Brand Color & Font System",
      "Business Card & Stationery Design",
      "Complete Vector & Print Source Files"
    ],
    deliveryTime: "Scoped by Project",
    revisions: "Agreed Revision Rounds",
    highlighted: true,
    order: 3,
    published: true
  },
  {
    id: "pkg-gd-creatives",
    category: "Graphic Design",
    name: "Campaign Creative Pack",
    priceDisplay: "Custom Quote",
    billingNote: "Monthly or Batch",
    description: "Cohesive social media creatives, promotional banners, and advertising graphics.",
    features: [
      "Social Media Post & Story Graphics",
      "Promotional & Ad Banner Variations",
      "Consistent Brand Template Styling",
      "High-Resolution Digital Exports"
    ],
    deliveryTime: "Scoped by Batch",
    revisions: "Agreed Revision Rounds",
    highlighted: false,
    order: 4,
    published: true
  },
  {
    id: "pkg-ve-social",
    category: "Video Editing",
    name: "Reels & Social Video",
    priceDisplay: "Custom Quote",
    billingNote: "Per Video or Retainer",
    description: "Dynamic vertical video editing for Reels, Shorts, and social advertisements.",
    features: [
      "Hook-Focused Pacing & Cutdowns",
      "Clean Subtitles & Kinetic Typography",
      "Color Correction & Audio Balancing",
      "Vertical & Square Format Exports"
    ],
    deliveryTime: "Scoped by Volume",
    revisions: "Agreed Revision Rounds",
    highlighted: false,
    order: 5,
    published: true
  },
  {
    id: "pkg-ve-brand",
    category: "Video Editing",
    name: "Brand & Corporate Film",
    priceDisplay: "Custom Quote",
    billingNote: "Project Engagement",
    description: "Comprehensive commercial, promotional, or corporate video editing with motion graphics.",
    features: [
      "Narrative Assembly & Story Pacing",
      "Custom Motion Graphics & Lower Thirds",
      "Cinematic Color Grading & Sound Mix",
      "Multi-Platform Delivery Formats"
    ],
    deliveryTime: "Scoped by Duration",
    revisions: "Agreed Revision Rounds",
    highlighted: true,
    order: 6,
    published: true
  },
  {
    id: "pkg-wd-business",
    category: "Web Development",
    name: "Business & Portfolio Web",
    priceDisplay: "Custom Quote",
    billingNote: "Project Engagement",
    description: "Responsive business or portfolio website engineered for clarity, speed, and lead capture.",
    features: [
      "Custom Responsive UI Architecture",
      "Contact & Quote Capture Integration",
      "On-Page Technical SEO Foundations",
      "Performance & Accessibility Review"
    ],
    deliveryTime: "Scoped by Pages",
    revisions: "Milestone Review Stages",
    highlighted: false,
    order: 7,
    published: true
  },
  {
    id: "pkg-wd-custom",
    category: "Web Development",
    name: "Corporate & E-commerce Platform",
    priceDisplay: "Custom Quote",
    billingNote: "Custom Architecture",
    description: "Full-featured corporate or e-commerce web application with CMS and database integration.",
    features: [
      "Multi-Page Architecture & Custom CMS",
      "E-commerce or Custom Data Workflows",
      "Schema.org & Sitemap Configuration",
      "Post-Launch Maintenance Options"
    ],
    deliveryTime: "Scoped by Architecture",
    revisions: "Milestone Review Stages",
    highlighted: true,
    order: 8,
    published: true
  }
];
var DEFAULT_TESTIMONIALS = [
  {
    id: "test-placeholder-1",
    authorName: "Partner Feedback",
    authorRole: "Client Organization",
    company: "Digital Growth Engagement",
    quote: "Brandline IT unites creative strategy, visual branding, video storytelling, and responsive web development under one reliable team.",
    verified: false,
    isPlaceholder: true,
    published: true
  },
  {
    id: "test-placeholder-2",
    authorName: "Client Collaboration",
    authorRole: "Brand Leadership",
    company: "Multi-Service Retainer",
    quote: "Working with one cohesive agency for campaigns, brand visuals, and web architecture keeps communication clear and deliverables consistent.",
    verified: false,
    isPlaceholder: true,
    published: true
  }
];
var DEFAULT_FAQS = [
  {
    id: "faq-1",
    question: "What core services does Brandline IT provide?",
    answer: "Brandline IT specializes in four core disciplines: Digital Marketing, Graphic Design, Video Editing, and Web Development. Clients can engage us for a single discipline or an integrated multi-service growth partnership.",
    category: "General",
    order: 1,
    published: true
  },
  {
    id: "faq-2",
    question: "How does Brandline IT price its packages and custom projects?",
    answer: "Because every business has distinct scope, volume, and technical requirements, pricing is tailored after an initial Discovery review. You can view package structures on our Pricing page or request a detailed proposal via Get a Quote.",
    category: "Pricing",
    order: 2,
    published: true
  },
  {
    id: "faq-3",
    question: "What is your typical project workflow from start to finish?",
    answer: "We follow a structured six-stage workflow: Discovery, Strategy, Planning, Execution, Review, and Delivery. This ensures clear expectations, milestone checkpoints, and quality control before final handover.",
    category: "Process",
    order: 3,
    published: true
  },
  {
    id: "faq-4",
    question: "Can you handle both brand visuals and website development together?",
    answer: "Yes. Combining Graphic Design, Video Editing, Web Development, and Digital Marketing within one agency ensures your brand identity, motion assets, website interface, and ad campaigns stay visually and strategically consistent.",
    category: "Services",
    order: 4,
    published: true
  },
  {
    id: "faq-5",
    question: "Do you provide ongoing website maintenance and monthly marketing support?",
    answer: "Yes. We offer ongoing Website Maintenance, Website Optimization, and monthly Social Media & Campaign Management retainers scoped to your operational requirements.",
    category: "Support",
    order: 5,
    published: true
  },
  {
    id: "faq-6",
    question: "How quickly will I receive a response after submitting an inquiry?",
    answer: "All inquiries submitted through Contact Us or Get a Quote are logged directly for team review. Our team responds promptly during business hours via email, phone, or WhatsApp.",
    category: "General",
    order: 6,
    published: true
  }
];
var DEFAULT_BLOG_POSTS = [
  {
    id: "blog-brand-consistency",
    slug: "why-unified-brand-and-web-systems-outperform-fragmented-vendors",
    title: "Why Unified Brand, Video, and Web Systems Outperform Fragmented Vendors",
    category: "Business Growth",
    excerpt: "Connecting brand identity design, video storytelling, and technical web development creates compounding trust across every customer touchpoint.",
    content: "When businesses hire separate vendors for logo design, social media ads, video production, and website engineering, the customer experience often feels disjointed.\n\nA prospect clicks a compelling ad, arrives on a website with a completely different visual tone, and hesitates. Consistency is not merely an aesthetic preference\u2014it is a conversion multiplier.\n\nAt Brandline IT, our four core disciplines operate from a single strategic brief:\n\nShared Visual Language: Typography, spacing, and color systems established in Graphic Design carry directly into web components and video lower-thirds.\n\nAligned Messaging: Digital Marketing copywriters and Web Development architects structure headlines around the same core value proposition.\n\nFaster Iteration: Insights from ad performance directly inform landing page refinements and future video hooks.\n\nBy unifying creative thinking with technical execution, organizations build digital assets that reinforce credibility at every step of the buyer journey.",
    featuredImageUrl: "/src/assets/images/hero_agency_studio_1796999251021.jpg",
    authorName: "Brandline IT Editorial",
    seoTitle: "Unified Brand & Web Systems | Brandline IT Insights",
    seoDescription: "Learn why connecting digital marketing, graphic design, video editing, and web development drives stronger customer trust and conversion.",
    readTime: "4 min read",
    published: true,
    publishedAt: "2026-12-01"
  },
  {
    id: "blog-technical-seo-web",
    slug: "technical-foundations-every-modern-business-website-needs",
    title: "The Technical Foundations Every Modern Business Website Needs",
    category: "Web Development",
    excerpt: "Speed, semantic markup, accessible controls, and clean structured data form the backbone of high-converting corporate websites.",
    content: "A visually impressive website only delivers business value when search engines can index it cleanly and visitors can navigate it effortlessly on any device.\n\nKey technical priorities we build into Brandline IT web projects include:\n\nSemantic Document Structure: Clear heading hierarchy, landmark regions, and descriptive alt attributes.\n\nPerformance Discipline: Optimized image ratios, minimal layout shifts, and responsive mobile-first grids.\n\nSearch & Social Readiness: Unique page titles, Open Graph metadata, XML sitemaps, robots directives, and Schema.org JSON-LD markup.\n\nConversion Integrity: Validated inquiry forms with immediate feedback states and accessible error messaging.\n\nInvesting in these fundamentals protects your brand visibility and ensures every marketing campaign lands on a dependable digital foundation.",
    featuredImageUrl: "/src/assets/images/service_web_development_1796999251909.jpg",
    authorName: "Brandline IT Engineering",
    seoTitle: "Technical Foundations for Modern Websites | Brandline IT",
    seoDescription: "Explore essential web development standards including semantic HTML, Core Web Vitals, Schema.org data, and conversion-ready forms.",
    readTime: "5 min read",
    published: true,
    publishedAt: "2026-12-05"
  },
  {
    id: "blog-short-form-video-retention",
    slug: "structuring-short-form-video-edits-for-brand-clarity-and-retention",
    title: "Structuring Short-Form Video Edits for Brand Clarity and Retention",
    category: "Video Editing",
    excerpt: "How intentional opening hooks, clean motion typography, and disciplined audio pacing turn raw footage into effective campaign assets.",
    content: "Attention on social feeds is earned in the first two seconds. However, fast cuts alone do not build brand authority\u2014clarity does.\n\nWhen editing Reels, Shorts, and promotional videos at Brandline IT, we focus on three essentials:\n\nVisual & Narrative Hook: Lead immediately with the core problem, visual contrast, or clear outcome.\n\nReadable Motion Graphics: Use disciplined typography and brand-aligned color contrast so viewers watching without audio still absorb the message.\n\nIntentional Pacing & Sound: Clean voice levels, subtle rhythmic transitions, and calibrated color grading maintain professionalism from first frame to CTA.\n\nGreat video editing serves the message and leaves viewers with a clear next step.",
    featuredImageUrl: "/src/assets/images/service_video_editing_1796999250152.jpg",
    authorName: "Brandline IT Studio",
    seoTitle: "Short-Form Video Editing Strategy | Brandline IT",
    seoDescription: "Discover how hook pacing, motion graphics, and color grading elevate social media Reels, Shorts, and brand advertisements.",
    readTime: "4 min read",
    published: true,
    publishedAt: "2026-12-08"
  }
];
var DEFAULT_CUSTOM_PAGES = [];
var CORE_PAGE_KEYS = [
  "home",
  "about",
  "services",
  "portfolio",
  "case-studies",
  "process",
  "pricing",
  "contact",
  "get-a-quote",
  "faq",
  "blog",
  "privacy-policy",
  "terms-and-conditions"
];
var DEFAULT_CORE_PAGES_CONFIG = {
  home: {
    key: "home",
    label: "Home",
    route: "/",
    headline: "Digital Solutions That Drive Real Growth.",
    subtitle: "We combine creativity, technology, and strategy to help businesses build powerful digital experiences, strengthen their brands, and grow in the digital world.",
    seoTitle: "Brandline IT \u2014 Digital Solution, Real Growth",
    seoDescription: "Brandline IT is an IT solutions and digital creative agency specializing in Digital Marketing, Graphic Design, Video Editing, and Web Development.",
    extraSections: []
  },
  about: {
    key: "about",
    label: "About Us",
    route: "/about",
    headline: "Creative Thinking. Digital Solutions. Real Growth.",
    subtitle: "Brandline IT is an IT solutions and digital creative agency partnering with organizations ready to strengthen their brand identity, media output, and digital platforms.",
    seoTitle: "About Us \u2014 Brandline IT",
    seoDescription: "Learn about Brandline IT, our mission, vision, core values, and unified expertise across digital marketing, graphic design, video editing, and web development.",
    extraSections: []
  },
  services: {
    key: "services",
    label: "Services Overview",
    route: "/services",
    headline: "Integrated Creative & Technical Services Built for Real Growth.",
    subtitle: "Every discipline operates within one unified agency workflow\u2014aligning strategy, visual identity, video production, and modern web development.",
    seoTitle: "Services \u2014 Brandline IT",
    seoDescription: "Explore Brandline IT services: Digital Marketing, Graphic Design, Video Editing, and Web Development.",
    extraSections: []
  },
  portfolio: {
    key: "portfolio",
    label: "Portfolio",
    route: "/portfolio",
    headline: "Selected Work & Studio Showcases",
    subtitle: "Browse projects across our four core disciplines: Digital Marketing, Graphic Design, Video Editing, and Web Development.",
    seoTitle: "Portfolio \u2014 Brandline IT",
    seoDescription: "Explore Brandline IT portfolio showcases across Digital Marketing, Graphic Design, Video Editing, and Web Development.",
    extraSections: []
  },
  "case-studies": {
    key: "case-studies",
    label: "Case Studies",
    route: "/case-studies",
    headline: "Strategy, Execution & Verified Outcomes",
    subtitle: "In-depth documentation of how Brandline IT solves business challenges across marketing, design, video, and web engineering.",
    seoTitle: "Case Studies \u2014 Brandline IT",
    seoDescription: "Examine Brandline IT case studies detailing project challenges, creative strategy, execution, and verified business outcomes.",
    extraSections: []
  },
  process: {
    key: "process",
    label: "Our Process",
    route: "/process",
    headline: "A Six-Stage Delivery Model Built for Clarity and Execution.",
    subtitle: "Every Brandline IT engagement moves through six structured phases so goals, timelines, revisions, and deliverables stay transparent from day one.",
    seoTitle: "Our Process \u2014 Brandline IT",
    seoDescription: "Discover Brandline IT's six-phase client workflow: Discovery, Strategy, Planning, Execution, Review, and Delivery.",
    extraSections: []
  },
  pricing: {
    key: "pricing",
    label: "Pricing & Packages",
    route: "/pricing",
    headline: "Transparent Package Structures Tailored to Your Scope.",
    subtitle: "Packages are organized across our four core disciplines. Exact investment figures are scoped around your requirements via a tailored project quote.",
    seoTitle: "Pricing & Packages \u2014 Brandline IT",
    seoDescription: "Explore editable service packages across Digital Marketing, Graphic Design, Video Editing, and Web Development, or request a custom scope.",
    extraSections: []
  },
  contact: {
    key: "contact",
    label: "Contact Us",
    route: "/contact",
    headline: "Let\u2019s Discuss Your Next Digital Initiative.",
    subtitle: "Send us your inquiry using the form below or connect through our direct contact channels.",
    seoTitle: "Contact Us \u2014 Brandline IT",
    seoDescription: "Reach Brandline IT to discuss Digital Marketing, Graphic Design, Video Editing, or Web Development projects.",
    extraSections: []
  },
  "get-a-quote": {
    key: "get-a-quote",
    label: "Get a Quote",
    route: "/get-a-quote",
    headline: "Request a Custom Project Quote",
    subtitle: "Share your scope, timeline, and business objectives. Our team reviews every submission and prepares a structured proposal.",
    seoTitle: "Get a Quote \u2014 Brandline IT",
    seoDescription: "Request a tailored project quote from Brandline IT for Digital Marketing, Graphic Design, Video Editing, or Web Development.",
    extraSections: []
  },
  faq: {
    key: "faq",
    label: "FAQ",
    route: "/faq",
    headline: "Frequently Asked Questions",
    subtitle: "Clear answers on how Brandline IT scopes, delivers, and supports digital projects.",
    seoTitle: "Frequently Asked Questions \u2014 Brandline IT",
    seoDescription: "Answers to common questions about Brandline IT services, workflow, pricing, and ongoing project support.",
    extraSections: []
  },
  blog: {
    key: "blog",
    label: "Blog & Insights",
    route: "/blog",
    headline: "Perspectives on Strategy, Design, Video & Web Engineering",
    subtitle: "Research, practical playbooks, and editorial notes from our strategy, creative, video, and web engineering teams.",
    seoTitle: "Blog & Insights \u2014 Brandline IT",
    seoDescription: "Insights on Digital Marketing, Graphic Design, Video Editing, Web Development, Technology, and Business Growth from Brandline IT.",
    extraSections: []
  },
  "privacy-policy": {
    key: "privacy-policy",
    label: "Privacy Policy",
    route: "/privacy-policy",
    headline: "Privacy Policy",
    subtitle: "How Brandline IT collects, secures, and manages submitted inquiry information.",
    seoTitle: "Privacy Policy \u2014 Brandline IT",
    seoDescription: "Read the Brandline IT privacy policy covering contact inquiries, data handling, and security.",
    extraSections: []
  },
  "terms-and-conditions": {
    key: "terms-and-conditions",
    label: "Terms & Conditions",
    route: "/terms-and-conditions",
    headline: "Terms & Conditions",
    subtitle: "Terms governing website usage and Brandline IT project engagements.",
    seoTitle: "Terms & Conditions \u2014 Brandline IT",
    seoDescription: "Read the Brandline IT terms and conditions governing website usage and project engagements.",
    extraSections: []
  }
};

// src/utils/validation.ts
var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var RESERVED_PAGE_SLUGS = /* @__PURE__ */ new Set([
  "about",
  "services",
  "portfolio",
  "case-studies",
  "process",
  "pricing",
  "contact",
  "get-a-quote",
  "faq",
  "blog",
  "privacy-policy",
  "terms-and-conditions",
  "admin",
  "login",
  "api",
  "uploads",
  "assets",
  "p"
]);
function clampString(value, maxLen) {
  return (value || "").trim().slice(0, maxLen);
}
function sanitizeSlug(text) {
  const cleaned = (text || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 140);
  return cleaned.length >= 2 ? cleaned : `item-${Date.now()}`;
}
function normalizePageSlug(text) {
  const base = sanitizeSlug(text);
  if (RESERVED_PAGE_SLUGS.has(base)) {
    return `${base}-page`;
  }
  return base;
}
function isValidAdminEmail(email) {
  const normalized = (email || "").trim().toLowerCase();
  return normalized.length >= 5 && normalized.length <= 160 && EMAIL_REGEX.test(normalized);
}
function isValidAdminPassword(password) {
  return typeof password === "string" && password.length >= 8 && password.length <= 128;
}
function validateInquiryInput(input) {
  const errors = {};
  if (input.websiteTrap && input.websiteTrap.trim().length > 0) {
    errors.form = "Submission rejected by spam protection.";
    return { valid: false, errors };
  }
  const fullName = clampString(input.fullName, 120);
  const email = clampString(input.email, 160);
  const phone = clampString(input.phone, 40);
  const whatsapp = clampString(input.whatsapp, 40);
  const interestedService = clampString(input.interestedService, 100);
  const projectDetails = clampString(input.projectDetails, 4e3);
  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }
  if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (phone.length < 5) {
    errors.phone = "Please provide a valid phone number.";
  }
  if (whatsapp.length > 40) {
    errors.whatsapp = "WhatsApp number is too long.";
  }
  if (interestedService.length < 2) {
    errors.interestedService = "Please select the service you are interested in.";
  }
  if (projectDetails.length < 10) {
    errors.projectDetails = "Please describe your project requirements (at least 10 characters).";
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

// src/serverApp.ts
dotenv.config();
var IS_VERCEL = Boolean(process.env.VERCEL);
var DATA_DIR = IS_VERCEL ? path.join(os.tmpdir(), "brandline-data") : path.resolve(process.cwd(), "data");
var STORE_PATH = path.join(DATA_DIR, "cms-store.json");
var SESSION_SECRET_PATH = path.join(DATA_DIR, ".session-secret");
var UPLOADS_DIR = IS_VERCEL ? path.join(os.tmpdir(), "brandline-uploads") : path.resolve(process.cwd(), "uploads");
var MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
var SESSION_COOKIE_NAME = "brandline_session";
var SESSION_TTL_SEC = 7 * 24 * 60 * 60;
var ALLOWED_IMAGE_MIME_TYPES = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp"
};
function ensureDirectories() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(UPLOADS_DIR)) {
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    }
  } catch {
  }
}
ensureDirectories();
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}
function verifyPasswordHash(password, storedHash) {
  const parts = (storedHash || "").split(":");
  if (parts.length !== 2) return false;
  const [salt, hexHash] = parts;
  if (!salt || !hexHash) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(hexHash, "hex");
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}
function getSessionSecret() {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 32) {
    return process.env.SESSION_SECRET;
  }
  try {
    if (fs.existsSync(SESSION_SECRET_PATH)) {
      const existing = fs.readFileSync(SESSION_SECRET_PATH, "utf8").trim();
      if (existing.length >= 32) return existing;
    }
    ensureDirectories();
    const generated = crypto.randomBytes(32).toString("hex");
    fs.writeFileSync(SESSION_SECRET_PATH, generated, { mode: 384 });
    return generated;
  } catch {
    return crypto.randomBytes(32).toString("hex");
  }
}
var SESSION_SECRET = getSessionSecret();
function resolveConfiguredAdmin() {
  const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  if (!isValidAdminEmail(email)) return null;
  const rawHash = (process.env.ADMIN_PASSWORD_HASH || "").trim();
  if (rawHash && rawHash.includes(":")) {
    return { email, passwordHash: rawHash };
  }
  const rawPass = process.env.ADMIN_PASSWORD || "";
  if (rawPass.length >= 8) {
    return { email, passwordHash: hashPassword(rawPass) };
  }
  return null;
}
function createInitialStore() {
  const configuredAdmin = resolveConfiguredAdmin();
  const admins = configuredAdmin ? [
    {
      id: "admin-primary",
      email: configuredAdmin.email,
      passwordHash: configuredAdmin.passwordHash,
      role: "admin",
      isPrimary: true,
      addedBy: "system",
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    }
  ] : [];
  return {
    siteConfig: {
      home: DEFAULT_HOME_CONFIG,
      about: DEFAULT_ABOUT_CONFIG,
      contact: DEFAULT_CONTACT_CONFIG,
      legal: DEFAULT_LEGAL_CONFIG,
      analytics: DEFAULT_ANALYTICS_CONFIG,
      pages: DEFAULT_CORE_PAGES_CONFIG
    },
    services: DEFAULT_SERVICES,
    projects: DEFAULT_PROJECTS,
    case_studies: DEFAULT_CASE_STUDIES,
    pricing_packages: DEFAULT_PRICING_PACKAGES,
    testimonials: DEFAULT_TESTIMONIALS,
    faqs: DEFAULT_FAQS,
    blog_posts: DEFAULT_BLOG_POSTS,
    custom_pages: DEFAULT_CUSTOM_PAGES,
    inquiries: [],
    admins
  };
}
function mergeCorePagesConfig(defaults, incoming) {
  const merged = { ...defaults };
  for (const key of CORE_PAGE_KEYS) {
    const patch = incoming?.[key];
    if (patch && typeof patch === "object") {
      merged[key] = {
        ...defaults[key],
        ...patch,
        key,
        extraSections: Array.isArray(patch.extraSections) ? patch.extraSections : defaults[key].extraSections
      };
    }
  }
  return merged;
}
function saveStore(nextStore) {
  try {
    ensureDirectories();
    const tmpPath = `${STORE_PATH}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(nextStore, null, 2), { mode: 384 });
    fs.renameSync(tmpPath, STORE_PATH);
  } catch {
  }
}
function loadStore() {
  let loaded;
  if (!fs.existsSync(STORE_PATH)) {
    loaded = createInitialStore();
    saveStore(loaded);
    return loaded;
  }
  let needsSave = false;
  try {
    const parsed = JSON.parse(fs.readFileSync(STORE_PATH, "utf8"));
    const defaults = createInitialStore();
    const mergedHome = {
      ...defaults.siteConfig.home,
      ...parsed.siteConfig?.home || {}
    };
    if (mergedHome.servicesHeadline === "What We Do Best") {
      mergedHome.servicesHeadline = DEFAULT_HOME_CONFIG.servicesHeadline;
      needsSave = true;
    }
    loaded = {
      siteConfig: {
        home: mergedHome,
        about: { ...defaults.siteConfig.about, ...parsed.siteConfig?.about || {} },
        contact: { ...defaults.siteConfig.contact, ...parsed.siteConfig?.contact || {} },
        legal: { ...defaults.siteConfig.legal, ...parsed.siteConfig?.legal || {} },
        analytics: { ...defaults.siteConfig.analytics, ...parsed.siteConfig?.analytics || {} },
        pages: mergeCorePagesConfig(
          defaults.siteConfig.pages,
          parsed.siteConfig?.pages
        )
      },
      services: Array.isArray(parsed.services) ? parsed.services : defaults.services,
      projects: Array.isArray(parsed.projects) ? parsed.projects : defaults.projects,
      case_studies: Array.isArray(parsed.case_studies) ? parsed.case_studies : defaults.case_studies,
      pricing_packages: Array.isArray(parsed.pricing_packages) ? parsed.pricing_packages : defaults.pricing_packages,
      testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : defaults.testimonials,
      faqs: Array.isArray(parsed.faqs) ? parsed.faqs : defaults.faqs,
      blog_posts: Array.isArray(parsed.blog_posts) ? parsed.blog_posts : defaults.blog_posts,
      custom_pages: Array.isArray(parsed.custom_pages) ? parsed.custom_pages : defaults.custom_pages,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      admins: Array.isArray(parsed.admins) ? parsed.admins : defaults.admins
    };
  } catch {
    loaded = createInitialStore();
  }
  const configuredAdmin = resolveConfiguredAdmin();
  if (configuredAdmin) {
    const existingIdx = loaded.admins.findIndex(
      (a) => a.email.toLowerCase() === configuredAdmin.email
    );
    if (existingIdx === -1) {
      loaded.admins.unshift({
        id: "admin-primary",
        email: configuredAdmin.email,
        passwordHash: configuredAdmin.passwordHash,
        role: "admin",
        isPrimary: true,
        addedBy: "system",
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      });
      saveStore(loaded);
    } else if (process.env.ADMIN_PASSWORD_HASH || process.env.ADMIN_PASSWORD) {
      loaded.admins[existingIdx] = {
        ...loaded.admins[existingIdx],
        passwordHash: configuredAdmin.passwordHash,
        isPrimary: true,
        role: "admin"
      };
      saveStore(loaded);
      needsSave = false;
    }
  }
  if (needsSave) {
    saveStore(loaded);
  }
  return loaded;
}
var store = loadStore();
function signSessionToken(admin) {
  const payload = {
    id: admin.id,
    email: admin.email,
    role: admin.role,
    exp: Math.floor(Date.now() / 1e3) + SESSION_TTL_SEC
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", SESSION_SECRET).update(payloadB64).digest("base64url");
  return `${payloadB64}.${sig}`;
}
function verifySessionToken(token) {
  const parts = (token || "").split(".");
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;
  const expectedSig = crypto.createHmac("sha256", SESSION_SECRET).update(payloadB64).digest();
  let providedSig;
  try {
    providedSig = Buffer.from(sigB64, "base64url");
  } catch {
    return null;
  }
  if (providedSig.length !== expectedSig.length) return null;
  if (!crypto.timingSafeEqual(providedSig, expectedSig)) return null;
  try {
    const payload = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf8")
    );
    if (!payload.id || !payload.email || typeof payload.exp !== "number") return null;
    if (payload.exp <= Math.floor(Date.now() / 1e3)) return null;
    return payload;
  } catch {
    return null;
  }
}
function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = decodeURIComponent(part.slice(idx + 1).trim());
    if (key) out[key] = val;
  }
  return out;
}
function extractAdminFromRequest(req) {
  const authHeader = req.headers.authorization || "";
  const bearerToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  const cookies = parseCookies(req.headers.cookie);
  const cookieToken = cookies[SESSION_COOKIE_NAME] || "";
  const token = bearerToken || cookieToken;
  if (!token) return { admin: null, viaCookie: false };
  const payload = verifySessionToken(token);
  if (!payload) return { admin: null, viaCookie: !bearerToken };
  const admin = store.admins.find(
    (a) => a.id === payload.id && a.email.toLowerCase() === payload.email.toLowerCase()
  );
  return { admin: admin || null, viaCookie: !bearerToken };
}
function isSameOriginRequest(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  const expectedHost = (req.get("x-forwarded-host") || req.get("host") || "").toLowerCase();
  if (!expectedHost) return false;
  try {
    return new URL(origin).host.toLowerCase() === expectedHost;
  } catch {
    return false;
  }
}
function setSessionCookie(req, res, token) {
  const isHttps = req.secure || req.get("x-forwarded-proto") === "https";
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    "Path=/",
    `Max-Age=${SESSION_TTL_SEC}`,
    "HttpOnly",
    isHttps ? "SameSite=None" : "SameSite=Lax"
  ];
  if (isHttps) {
    parts.push("Secure", "Partitioned");
  }
  res.setHeader("Set-Cookie", parts.join("; "));
}
function clearSessionCookie(req, res) {
  const isHttps = req.secure || req.get("x-forwarded-proto") === "https";
  const parts = [
    `${SESSION_COOKIE_NAME}=`,
    "Path=/",
    "Max-Age=0",
    "HttpOnly",
    isHttps ? "SameSite=None" : "SameSite=Lax"
  ];
  if (isHttps) {
    parts.push("Secure", "Partitioned");
  }
  res.setHeader("Set-Cookie", parts.join("; "));
}
var loginAttempts = /* @__PURE__ */ new Map();
function checkRateLimit(ip) {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    loginAttempts.set(ip, { count: 1, resetAt: now + 15 * 60 * 1e3 });
    return true;
  }
  if (entry.count >= 20) return false;
  entry.count += 1;
  return true;
}
function listUploadedAssets() {
  try {
    const files = fs.readdirSync(UPLOADS_DIR);
    return files.filter((f) => /\.(jpg|jpeg|png|webp)$/i.test(f)).map((filename) => {
      const stat = fs.statSync(path.join(UPLOADS_DIR, filename));
      return {
        filename,
        url: `/uploads/${filename}`,
        sizeBytes: stat.size,
        uploadedAt: stat.mtime.toISOString()
      };
    }).sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
  } catch {
    return [];
  }
}
function getBaseUrl(req, fallbackPort = 3e3) {
  if (process.env.APP_URL && process.env.APP_URL !== "MY_APP_URL") {
    return process.env.APP_URL.replace(/\/$/, "");
  }
  const proto = req.get("x-forwarded-proto") || req.protocol || "http";
  const host = req.get("x-forwarded-host") || req.get("host") || `localhost:${fallbackPort}`;
  return `${proto}://${host}`;
}
async function sendOptionalNotification(payload) {
  const inquiryTypeLabel = payload.inquiryType === "quote" ? "Quote Request" : "Contact Inquiry";
  if (process.env.RESEND_API_KEY && process.env.NOTIFY_FROM_EMAIL && process.env.NOTIFY_TO_EMAIL) {
    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: process.env.NOTIFY_FROM_EMAIL,
        to: [process.env.NOTIFY_TO_EMAIL],
        subject: `[Brandline IT] New ${inquiryTypeLabel} from ${payload.fullName}`,
        text: `Name: ${payload.fullName}
Email: ${payload.email}
Service: ${payload.interestedService}
Type: ${inquiryTypeLabel}`
      })
    });
    return emailRes.ok;
  }
  if (process.env.INQUIRY_WEBHOOK_URL) {
    const parsed = new URL(process.env.INQUIRY_WEBHOOK_URL);
    if (parsed.protocol === "https:") {
      const hookRes = await fetch(parsed.toString(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, inquiryType: inquiryTypeLabel })
      });
      return hookRes.ok;
    }
  }
  return false;
}
function createApiApp(fallbackPort = 3e3) {
  const app2 = express();
  app2.set("trust proxy", 1);
  app2.use(express.json({ limit: "8mb" }));
  app2.use("/uploads", express.static(UPLOADS_DIR, { maxAge: "7d", index: false }));
  app2.use("/api/uploads", express.static(UPLOADS_DIR, { maxAge: "7d", index: false }));
  app2.get(["/robots.txt", "/api/robots.txt"], (req, res) => {
    const baseUrl = getBaseUrl(req, fallbackPort);
    res.type("text/plain").send(
      [
        "User-agent: *",
        "Allow: /",
        "Disallow: /admin",
        "Disallow: /login",
        "Disallow: /api/",
        `Sitemap: ${baseUrl}/sitemap.xml`
      ].join("\n")
    );
  });
  app2.get(["/sitemap.xml", "/api/sitemap.xml"], (req, res) => {
    const baseUrl = getBaseUrl(req, fallbackPort);
    const staticRoutes = [
      "/",
      "/about",
      "/services",
      "/services/digital-marketing",
      "/services/graphic-design",
      "/services/video-editing",
      "/services/web-development",
      "/portfolio",
      "/case-studies",
      "/process",
      "/pricing",
      "/contact",
      "/get-a-quote",
      "/faq",
      "/blog",
      "/privacy-policy",
      "/terms-and-conditions"
    ];
    const dynamicRoutes = [
      ...store.projects.filter((p) => p.published).map((p) => `/portfolio/${p.slug}`),
      ...store.case_studies.filter((c) => c.published).map((c) => `/case-studies/${c.slug}`),
      ...store.blog_posts.filter((b) => b.published).map((b) => `/blog/${b.slug}`),
      ...store.custom_pages.filter((p) => p.published).map((p) => `/p/${p.slug}`)
    ];
    const allRoutes = Array.from(/* @__PURE__ */ new Set([...staticRoutes, ...dynamicRoutes]));
    const lastMod = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    const urlsXml = allRoutes.map(
      (route) => `  <url>
    <loc>${baseUrl}${route}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>${route === "/" ? "weekly" : "monthly"}</changefreq>
    <priority>${route === "/" ? "1.0" : "0.8"}</priority>
  </url>`
    ).join("\n");
    res.type("application/xml").send(
      `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>`
    );
  });
  app2.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });
  app2.post("/api/auth/login", (req, res) => {
    const ip = req.ip || "unknown";
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: "Too many login attempts. Please wait and try again." });
      return;
    }
    const body = req.body || {};
    const email = (body.email || "").trim().toLowerCase();
    const password = typeof body.password === "string" ? body.password : "";
    if (!isValidAdminEmail(email) || !password) {
      res.status(400).json({ error: "Please enter a valid email address and password." });
      return;
    }
    const admin = store.admins.find((a) => a.email.toLowerCase() === email);
    if (!admin || !verifyPasswordHash(password, admin.passwordHash)) {
      res.status(401).json({ error: "Invalid email or password." });
      return;
    }
    const token = signSessionToken(admin);
    setSessionCookie(req, res, token);
    res.json({
      token,
      user: {
        id: admin.id,
        email: admin.email,
        role: admin.role,
        isPrimary: Boolean(admin.isPrimary)
      }
    });
  });
  app2.post("/api/auth/setup", (req, res) => {
    const ip = req.ip || "unknown";
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: "Too many setup attempts. Please wait and try again." });
      return;
    }
    if (store.admins.length > 0 || resolveConfiguredAdmin() !== null) {
      res.status(403).json({
        error: "Administrator account is already configured. Please sign in instead."
      });
      return;
    }
    const body = req.body || {};
    const email = (body.email || "").trim().toLowerCase();
    const password = typeof body.password === "string" ? body.password : "";
    if (!isValidAdminEmail(email)) {
      res.status(400).json({ error: "Please enter a valid administrator email address." });
      return;
    }
    if (!isValidAdminPassword(password)) {
      res.status(400).json({ error: "Password must be between 8 and 128 characters." });
      return;
    }
    const newAdmin = {
      id: "admin-primary",
      email,
      passwordHash: hashPassword(password),
      role: "admin",
      isPrimary: true,
      addedBy: "setup",
      createdAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    store.admins.push(newAdmin);
    saveStore(store);
    const token = signSessionToken(newAdmin);
    setSessionCookie(req, res, token);
    res.status(201).json({
      token,
      user: {
        id: newAdmin.id,
        email: newAdmin.email,
        role: newAdmin.role,
        isPrimary: true
      }
    });
  });
  app2.post("/api/auth/logout", (req, res) => {
    clearSessionCookie(req, res);
    res.json({ ok: true });
  });
  app2.get("/api/auth/session", (req, res) => {
    const needsSetup = store.admins.length === 0 && resolveConfiguredAdmin() === null;
    const { admin } = extractAdminFromRequest(req);
    if (!admin) {
      res.json({ authenticated: false, needsSetup, user: null });
      return;
    }
    res.json({
      authenticated: true,
      needsSetup: false,
      user: {
        id: admin.id,
        email: admin.email,
        role: admin.role,
        isPrimary: Boolean(admin.isPrimary)
      }
    });
  });
  app2.get("/api/cms", (_req, res) => {
    res.json({
      siteConfig: store.siteConfig,
      services: [...store.services].filter((s) => s.published).sort((a, b) => a.order - b.order),
      projects: store.projects.filter((p) => p.published),
      caseStudies: store.case_studies.filter((c) => c.published),
      packages: [...store.pricing_packages].filter((p) => p.published).sort((a, b) => a.order - b.order),
      testimonials: store.testimonials.filter((t) => t.published),
      faqs: [...store.faqs].filter((f) => f.published).sort((a, b) => a.order - b.order),
      blogPosts: store.blog_posts.filter((b) => b.published),
      customPages: [...store.custom_pages].filter((p) => p.published).sort((a, b) => a.order - b.order)
    });
  });
  app2.post("/api/inquiries", async (req, res) => {
    try {
      const body = req.body || {};
      const input = {
        inquiryType: body.inquiryType === "quote" ? "quote" : "contact",
        fullName: typeof body.fullName === "string" ? body.fullName : "",
        email: typeof body.email === "string" ? body.email : "",
        phone: typeof body.phone === "string" ? body.phone : "",
        whatsapp: typeof body.whatsapp === "string" ? body.whatsapp : "",
        company: typeof body.company === "string" ? body.company : "",
        interestedService: typeof body.interestedService === "string" ? body.interestedService : "",
        budget: typeof body.budget === "string" ? body.budget : "",
        timeline: typeof body.timeline === "string" ? body.timeline : "",
        projectGoals: typeof body.projectGoals === "string" ? body.projectGoals : "",
        projectDetails: typeof body.projectDetails === "string" ? body.projectDetails : "",
        websiteTrap: typeof body.websiteTrap === "string" ? body.websiteTrap : ""
      };
      const check = validateInquiryInput(input);
      if (!check.valid) {
        res.status(400).json({ error: Object.values(check.errors)[0] || "Invalid inquiry" });
        return;
      }
      const id = `inq-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
      const now = (/* @__PURE__ */ new Date()).toISOString();
      const record = {
        id,
        inquiryType: input.inquiryType,
        fullName: clampString(input.fullName, 120),
        email: clampString(input.email, 160),
        phone: clampString(input.phone, 40),
        whatsapp: clampString(input.whatsapp, 40),
        company: clampString(input.company, 120),
        interestedService: clampString(input.interestedService, 100),
        budget: clampString(input.budget, 80),
        timeline: clampString(input.timeline, 80),
        projectGoals: clampString(input.projectGoals, 1e3),
        projectDetails: clampString(input.projectDetails, 4e3),
        status: "New",
        internalNotes: "",
        createdAt: now,
        updatedAt: now
      };
      store.inquiries.unshift(record);
      saveStore(store);
      let emailDispatched = false;
      try {
        emailDispatched = await sendOptionalNotification({
          inquiryType: record.inquiryType,
          fullName: record.fullName,
          email: record.email,
          interestedService: record.interestedService
        });
      } catch {
        emailDispatched = false;
      }
      res.status(201).json({ id: record.id, emailDispatched });
    } catch {
      res.status(500).json({ error: "Unable to record inquiry" });
    }
  });
  app2.post("/api/inquiries/notify", async (req, res) => {
    try {
      const body = req.body;
      if (!body || typeof body.fullName !== "string" || typeof body.email !== "string") {
        res.status(400).json({ ok: false, error: "Invalid inquiry payload" });
        return;
      }
      const dispatched = await sendOptionalNotification({
        inquiryType: body.inquiryType === "quote" ? "quote" : "contact",
        fullName: body.fullName.slice(0, 120),
        email: body.email.slice(0, 160),
        interestedService: typeof body.interestedService === "string" ? body.interestedService.slice(0, 100) : "General"
      });
      res.json({ ok: true, emailDispatched: dispatched });
    } catch {
      res.status(500).json({ ok: false, error: "Failed to process notification" });
    }
  });
  const requireAdmin = (req, res, next) => {
    const { admin, viaCookie } = extractAdminFromRequest(req);
    if (!admin) {
      res.status(401).json({ error: "Authentication required" });
      return;
    }
    if (viaCookie && ["POST", "PUT", "PATCH", "DELETE"].includes(req.method) && !isSameOriginRequest(req)) {
      res.status(403).json({ error: "Invalid request origin" });
      return;
    }
    req.adminUser = admin;
    next();
  };
  app2.get("/api/admin/bootstrap", requireAdmin, (_req, res) => {
    res.json({
      siteConfig: store.siteConfig,
      services: [...store.services].sort((a, b) => a.order - b.order),
      projects: store.projects,
      caseStudies: store.case_studies,
      packages: [...store.pricing_packages].sort((a, b) => a.order - b.order),
      testimonials: store.testimonials,
      faqs: [...store.faqs].sort((a, b) => a.order - b.order),
      blogPosts: store.blog_posts,
      customPages: [...store.custom_pages].sort((a, b) => a.order - b.order),
      inquiries: store.inquiries,
      admins: store.admins.map(({ passwordHash: _ph, ...safe }) => safe),
      media: listUploadedAssets()
    });
  });
  app2.put("/api/admin/config/:configId", requireAdmin, (req, res) => {
    const configId = req.params.configId;
    if (!["home", "about", "contact", "legal", "analytics", "pages"].includes(configId)) {
      res.status(400).json({ error: "Invalid site configuration key" });
      return;
    }
    const data = req.body;
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      res.status(400).json({ error: "Configuration payload must be an object" });
      return;
    }
    if (configId === "home") {
      store.siteConfig.home = { ...store.siteConfig.home, ...data };
    } else if (configId === "about") {
      store.siteConfig.about = { ...store.siteConfig.about, ...data };
    } else if (configId === "contact") {
      store.siteConfig.contact = {
        ...store.siteConfig.contact,
        ...data
      };
    } else if (configId === "legal") {
      store.siteConfig.legal = { ...store.siteConfig.legal, ...data };
    } else if (configId === "analytics") {
      store.siteConfig.analytics = {
        ...store.siteConfig.analytics,
        ...data
      };
    } else if (configId === "pages") {
      store.siteConfig.pages = mergeCorePagesConfig(
        store.siteConfig.pages,
        data
      );
    }
    saveStore(store);
    res.json({ ok: true, data: store.siteConfig[configId] });
  });
  const VALID_COLLECTIONS = /* @__PURE__ */ new Set([
    "services",
    "projects",
    "case_studies",
    "pricing_packages",
    "testimonials",
    "faqs",
    "blog_posts",
    "custom_pages"
  ]);
  app2.put("/api/admin/collections/:collection/:id", requireAdmin, (req, res) => {
    const { collection, id } = req.params;
    if (!VALID_COLLECTIONS.has(collection)) {
      res.status(400).json({ error: "Invalid collection" });
      return;
    }
    if (!id || !/^[a-zA-Z0-9_-]{1,128}$/.test(id)) {
      res.status(400).json({ error: "Invalid document ID" });
      return;
    }
    const payload = req.body || {};
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      res.status(400).json({ error: "Invalid payload" });
      return;
    }
    const record = { ...payload, id };
    if (collection === "custom_pages") {
      record.slug = normalizePageSlug(String(payload.slug || payload.title || id));
    } else if ("slug" in payload) {
      record.slug = sanitizeSlug(String(payload.slug || payload.title || id));
    }
    const list = store[collection];
    const idx = list.findIndex((item) => item.id === id);
    if (idx === -1) {
      list.unshift(record);
    } else {
      list[idx] = record;
    }
    saveStore(store);
    res.json({ ok: true, item: record });
  });
  app2.delete("/api/admin/collections/:collection/:id", requireAdmin, (req, res) => {
    const { collection, id } = req.params;
    if (!VALID_COLLECTIONS.has(collection) && collection !== "inquiries") {
      res.status(400).json({ error: "Invalid collection" });
      return;
    }
    const key = collection;
    const current = store[key];
    const next = current.filter((item) => item.id !== id);
    store[key] = next;
    saveStore(store);
    res.json({ ok: true });
  });
  app2.patch("/api/admin/inquiries/:id", requireAdmin, (req, res) => {
    const { id } = req.params;
    const body = req.body || {};
    const allowedStatuses = [
      "New",
      "In Review",
      "Contacted",
      "Proposal Sent",
      "Closed"
    ];
    if (!body.status || !allowedStatuses.includes(body.status)) {
      res.status(400).json({ error: "Invalid inquiry status" });
      return;
    }
    const idx = store.inquiries.findIndex((item) => item.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Inquiry not found" });
      return;
    }
    store.inquiries[idx] = {
      ...store.inquiries[idx],
      status: body.status,
      internalNotes: clampString(body.internalNotes || "", 2e3),
      updatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
    saveStore(store);
    res.json({ ok: true, item: store.inquiries[idx] });
  });
  app2.post("/api/admin/admins", requireAdmin, (req, res) => {
    const caller = req.adminUser;
    if (!caller || caller.role !== "admin") {
      res.status(403).json({ error: "Full administrator role required" });
      return;
    }
    const body = req.body || {};
    const email = (body.email || "").trim().toLowerCase();
    const password = typeof body.password === "string" ? body.password : "";
    const role = body.role === "editor" ? "editor" : "admin";
    if (!isValidAdminEmail(email)) {
      res.status(400).json({ error: "Please provide a valid email address." });
      return;
    }
    if (!isValidAdminPassword(password)) {
      res.status(400).json({ error: "Password must be between 8 and 128 characters." });
      return;
    }
    const existingIdx = store.admins.findIndex((a) => a.email.toLowerCase() === email);
    const passwordHash = hashPassword(password);
    if (existingIdx !== -1) {
      store.admins[existingIdx] = {
        ...store.admins[existingIdx],
        passwordHash,
        role: store.admins[existingIdx].isPrimary ? "admin" : role
      };
    } else {
      store.admins.push({
        id: `admin-${Date.now()}-${crypto.randomBytes(3).toString("hex")}`,
        email,
        passwordHash,
        role,
        isPrimary: false,
        addedBy: caller.email,
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    }
    saveStore(store);
    res.status(201).json({
      ok: true,
      admins: store.admins.map(({ passwordHash: _ph, ...safe }) => safe)
    });
  });
  app2.delete("/api/admin/admins/:id", requireAdmin, (req, res) => {
    const caller = req.adminUser;
    if (!caller || caller.role !== "admin") {
      res.status(403).json({ error: "Full administrator role required" });
      return;
    }
    const target = store.admins.find((a) => a.id === req.params.id);
    if (!target) {
      res.status(404).json({ error: "Admin user not found" });
      return;
    }
    if (target.isPrimary || target.id === caller.id) {
      res.status(400).json({ error: "Primary or currently signed-in admin account cannot be removed." });
      return;
    }
    store.admins = store.admins.filter((a) => a.id !== target.id);
    saveStore(store);
    res.json({
      ok: true,
      admins: store.admins.map(({ passwordHash: _ph, ...safe }) => safe)
    });
  });
  app2.post("/api/uploads", requireAdmin, (req, res) => {
    try {
      const { mimeType, base64Data } = req.body;
      if (!mimeType || !ALLOWED_IMAGE_MIME_TYPES[mimeType]) {
        res.status(400).json({ error: "Only JPEG, PNG, and WebP images are supported" });
        return;
      }
      if (!base64Data || typeof base64Data !== "string") {
        res.status(400).json({ error: "Image data is required" });
        return;
      }
      const cleanBase64 = base64Data.includes(",") ? base64Data.split(",")[1] : base64Data;
      const buffer = Buffer.from(cleanBase64, "base64");
      if (buffer.length === 0 || buffer.length > MAX_UPLOAD_BYTES) {
        res.status(400).json({ error: "Image size must be between 1 byte and 4 MB" });
        return;
      }
      ensureDirectories();
      const ext = ALLOWED_IMAGE_MIME_TYPES[mimeType];
      const safeName = `brandline-${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
      const targetPath = path.resolve(UPLOADS_DIR, safeName);
      if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
        res.status(400).json({ error: "Invalid file destination" });
        return;
      }
      fs.writeFileSync(targetPath, buffer);
      res.json({
        url: `/uploads/${safeName}`,
        asset: {
          filename: safeName,
          url: `/uploads/${safeName}`,
          sizeBytes: buffer.length,
          uploadedAt: (/* @__PURE__ */ new Date()).toISOString()
        }
      });
    } catch {
      res.status(500).json({ error: "Upload failed" });
    }
  });
  app2.delete("/api/uploads/:filename", requireAdmin, (req, res) => {
    const filename = req.params.filename || "";
    if (!/^brandline-\d+-[a-f0-9]+\.(jpg|png|webp)$/.test(filename)) {
      res.status(400).json({ error: "Invalid media filename" });
      return;
    }
    const targetPath = path.resolve(UPLOADS_DIR, filename);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: "Invalid file path" });
      return;
    }
    if (fs.existsSync(targetPath)) {
      fs.unlinkSync(targetPath);
    }
    res.json({ ok: true });
  });
  app2.use("/api", (_req, res) => {
    res.status(404).json({ error: "API endpoint not found." });
  });
  return app2;
}

// src/vercelEntry.ts
var app = createApiApp();
var vercelEntry_default = app;
export {
  vercelEntry_default as default
};
