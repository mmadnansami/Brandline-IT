import express from 'express';
import fs from 'fs';
import os from 'os';
import path from 'path';
import crypto from 'crypto';
import dotenv from 'dotenv';
import {
  CORE_PAGE_KEYS,
  DEFAULT_ABOUT_CONFIG,
  DEFAULT_ANALYTICS_CONFIG,
  DEFAULT_BLOG_POSTS,
  DEFAULT_CASE_STUDIES,
  DEFAULT_CONTACT_CONFIG,
  DEFAULT_CORE_PAGES_CONFIG,
  DEFAULT_CUSTOM_PAGES,
  DEFAULT_FAQS,
  DEFAULT_HOME_CONFIG,
  DEFAULT_LEGAL_CONFIG,
  DEFAULT_PRICING_PACKAGES,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_TESTIMONIALS,
} from './content/defaultContent';
import type {
  AboutConfigData,
  AnalyticsConfigData,
  BlogPostItem,
  CaseStudyItem,
  ContactConfigData,
  CorePageConfig,
  CorePagesConfigMap,
  CustomPageItem,
  FaqItem,
  HomeConfigData,
  InquiryItem,
  InquiryStatus,
  LegalConfigData,
  MediaAssetItem,
  PricingPackageItem,
  ProjectItem,
  ServiceItem,
  TestimonialItem,
} from './types/cms';
import {
  clampString,
  isValidAdminEmail,
  isValidAdminPassword,
  normalizePageSlug,
  sanitizeSlug,
  validateInquiryInput,
} from './utils/validation';

dotenv.config();

const IS_VERCEL = Boolean(process.env.VERCEL);
const DATA_DIR = IS_VERCEL
  ? path.join(os.tmpdir(), 'brandline-data')
  : path.resolve(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'cms-store.json');
const SESSION_SECRET_PATH = path.join(DATA_DIR, '.session-secret');
const UPLOADS_DIR = IS_VERCEL
  ? path.join(os.tmpdir(), 'brandline-uploads')
  : path.resolve(process.cwd(), 'uploads');

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024; // 4 MB
const SESSION_COOKIE_NAME = 'brandline_session';
const SESSION_TTL_SEC = 7 * 24 * 60 * 60;

const ALLOWED_IMAGE_MIME_TYPES: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

function ensureDirectories(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(UPLOADS_DIR)) {
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    }
  } catch {
    // Non-fatal fallback if filesystem is constrained
  }
}

ensureDirectories();

interface StoredAdminUser {
  id: string;
  email: string;
  passwordHash: string;
  role: 'admin' | 'editor';
  isPrimary?: boolean;
  addedBy: string;
  createdAt: string;
}

interface CmsStore {
  siteConfig: {
    home: HomeConfigData;
    about: AboutConfigData;
    contact: ContactConfigData;
    legal: LegalConfigData;
    analytics: AnalyticsConfigData;
    pages: CorePagesConfigMap;
  };
  services: ServiceItem[];
  projects: ProjectItem[];
  case_studies: CaseStudyItem[];
  pricing_packages: PricingPackageItem[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  blog_posts: BlogPostItem[];
  custom_pages: CustomPageItem[];
  inquiries: InquiryItem[];
  admins: StoredAdminUser[];
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPasswordHash(password: string, storedHash: string): boolean {
  const parts = (storedHash || '').split(':');
  if (parts.length !== 2) return false;
  const [salt, hexHash] = parts;
  if (!salt || !hexHash) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(hexHash, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

function getSessionSecret(): string {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 32) {
    return process.env.SESSION_SECRET;
  }
  try {
    if (fs.existsSync(SESSION_SECRET_PATH)) {
      const existing = fs.readFileSync(SESSION_SECRET_PATH, 'utf8').trim();
      if (existing.length >= 32) return existing;
    }
    ensureDirectories();
    const generated = crypto.randomBytes(32).toString('hex');
    fs.writeFileSync(SESSION_SECRET_PATH, generated, { mode: 0o600 });
    return generated;
  } catch {
    return crypto.randomBytes(32).toString('hex');
  }
}

const SESSION_SECRET = getSessionSecret();

function resolveConfiguredAdmin(): { email: string; passwordHash: string } | null {
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  if (!isValidAdminEmail(email)) return null;

  const rawHash = (process.env.ADMIN_PASSWORD_HASH || '').trim();
  if (rawHash && rawHash.includes(':')) {
    return { email, passwordHash: rawHash };
  }
  const rawPass = process.env.ADMIN_PASSWORD || '';
  if (rawPass.length >= 8) {
    return { email, passwordHash: hashPassword(rawPass) };
  }
  return null;
}

function createInitialStore(): CmsStore {
  const configuredAdmin = resolveConfiguredAdmin();
  const admins: StoredAdminUser[] = configuredAdmin
    ? [
        {
          id: 'admin-primary',
          email: configuredAdmin.email,
          passwordHash: configuredAdmin.passwordHash,
          role: 'admin',
          isPrimary: true,
          addedBy: 'system',
          createdAt: new Date().toISOString(),
        },
      ]
    : [];

  return {
    siteConfig: {
      home: DEFAULT_HOME_CONFIG,
      about: DEFAULT_ABOUT_CONFIG,
      contact: DEFAULT_CONTACT_CONFIG,
      legal: DEFAULT_LEGAL_CONFIG,
      analytics: DEFAULT_ANALYTICS_CONFIG,
      pages: DEFAULT_CORE_PAGES_CONFIG,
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
    admins,
  };
}

function mergeCorePagesConfig(
  defaults: CorePagesConfigMap,
  incoming?: Partial<Record<string, Partial<CorePageConfig>>>
): CorePagesConfigMap {
  const merged = { ...defaults };
  for (const key of CORE_PAGE_KEYS) {
    const patch = incoming?.[key];
    if (patch && typeof patch === 'object') {
      merged[key] = {
        ...defaults[key],
        ...patch,
        key,
        extraSections: Array.isArray(patch.extraSections)
          ? patch.extraSections
          : defaults[key].extraSections,
      };
    }
  }
  return merged;
}

function saveStore(nextStore: CmsStore): void {
  try {
    ensureDirectories();
    const tmpPath = `${STORE_PATH}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(nextStore, null, 2), { mode: 0o600 });
    fs.renameSync(tmpPath, STORE_PATH);
  } catch {
    // Keep in-memory store intact if disk write fails in read-only environment
  }
}

function loadStore(): CmsStore {
  let loaded: CmsStore;
  if (!fs.existsSync(STORE_PATH)) {
    loaded = createInitialStore();
    saveStore(loaded);
    return loaded;
  }

  let needsSave = false;
  try {
    const parsed = JSON.parse(fs.readFileSync(STORE_PATH, 'utf8')) as Partial<CmsStore>;
    const defaults = createInitialStore();
    const mergedHome: HomeConfigData = {
      ...defaults.siteConfig.home,
      ...(parsed.siteConfig?.home || {}),
    };
    if (mergedHome.servicesHeadline === 'What We Do Best') {
      mergedHome.servicesHeadline = DEFAULT_HOME_CONFIG.servicesHeadline;
      needsSave = true;
    }
    loaded = {
      siteConfig: {
        home: mergedHome,
        about: { ...defaults.siteConfig.about, ...(parsed.siteConfig?.about || {}) },
        contact: { ...defaults.siteConfig.contact, ...(parsed.siteConfig?.contact || {}) },
        legal: { ...defaults.siteConfig.legal, ...(parsed.siteConfig?.legal || {}) },
        analytics: { ...defaults.siteConfig.analytics, ...(parsed.siteConfig?.analytics || {}) },
        pages: mergeCorePagesConfig(
          defaults.siteConfig.pages,
          parsed.siteConfig?.pages as Partial<Record<string, Partial<CorePageConfig>>> | undefined
        ),
      },
      services: Array.isArray(parsed.services) ? parsed.services : defaults.services,
      projects: Array.isArray(parsed.projects) ? parsed.projects : defaults.projects,
      case_studies: Array.isArray(parsed.case_studies) ? parsed.case_studies : defaults.case_studies,
      pricing_packages: Array.isArray(parsed.pricing_packages)
        ? parsed.pricing_packages
        : defaults.pricing_packages,
      testimonials: Array.isArray(parsed.testimonials) ? parsed.testimonials : defaults.testimonials,
      faqs: Array.isArray(parsed.faqs) ? parsed.faqs : defaults.faqs,
      blog_posts: Array.isArray(parsed.blog_posts) ? parsed.blog_posts : defaults.blog_posts,
      custom_pages: Array.isArray(parsed.custom_pages) ? parsed.custom_pages : defaults.custom_pages,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      admins: Array.isArray(parsed.admins) ? parsed.admins : defaults.admins,
    };
  } catch {
    loaded = createInitialStore();
  }

  // Sync primary configured admin from env if present
  const configuredAdmin = resolveConfiguredAdmin();
  if (configuredAdmin) {
    const existingIdx = loaded.admins.findIndex(
      (a) => a.email.toLowerCase() === configuredAdmin.email
    );
    if (existingIdx === -1) {
      loaded.admins.unshift({
        id: 'admin-primary',
        email: configuredAdmin.email,
        passwordHash: configuredAdmin.passwordHash,
        role: 'admin',
        isPrimary: true,
        addedBy: 'system',
        createdAt: new Date().toISOString(),
      });
      saveStore(loaded);
    } else if (process.env.ADMIN_PASSWORD_HASH || process.env.ADMIN_PASSWORD) {
      loaded.admins[existingIdx] = {
        ...loaded.admins[existingIdx],
        passwordHash: configuredAdmin.passwordHash,
        isPrimary: true,
        role: 'admin',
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

let store = loadStore();

interface SessionPayload {
  id: string;
  email: string;
  role: 'admin' | 'editor';
  exp: number;
}

function signSessionToken(admin: StoredAdminUser): string {
  const payload: SessionPayload = {
    id: admin.id,
    email: admin.email,
    role: admin.role,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SEC,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payloadB64)
    .digest('base64url');
  return `${payloadB64}.${sig}`;
}

function verifySessionToken(token: string): SessionPayload | null {
  const parts = (token || '').split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payloadB64)
    .digest();
  let providedSig: Buffer;
  try {
    providedSig = Buffer.from(sigB64, 'base64url');
  } catch {
    return null;
  }
  if (providedSig.length !== expectedSig.length) return null;
  if (!crypto.timingSafeEqual(providedSig, expectedSig)) return null;

  try {
    const payload = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    ) as SessionPayload;
    if (!payload.id || !payload.email || typeof payload.exp !== 'number') return null;
    if (payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = decodeURIComponent(part.slice(idx + 1).trim());
    if (key) out[key] = val;
  }
  return out;
}

function extractAdminFromRequest(
  req: express.Request
): { admin: StoredAdminUser | null; viaCookie: boolean } {
  const authHeader = req.headers.authorization || '';
  const bearerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const cookies = parseCookies(req.headers.cookie);
  const cookieToken = cookies[SESSION_COOKIE_NAME] || '';
  const token = bearerToken || cookieToken;
  if (!token) return { admin: null, viaCookie: false };

  const payload = verifySessionToken(token);
  if (!payload) return { admin: null, viaCookie: !bearerToken };

  const admin = store.admins.find(
    (a) => a.id === payload.id && a.email.toLowerCase() === payload.email.toLowerCase()
  );
  return { admin: admin || null, viaCookie: !bearerToken };
}

function isSameOriginRequest(req: express.Request): boolean {
  const origin = req.headers.origin;
  if (!origin) return true;
  const expectedHost = (req.get('x-forwarded-host') || req.get('host') || '').toLowerCase();
  if (!expectedHost) return false;
  try {
    return new URL(origin).host.toLowerCase() === expectedHost;
  } catch {
    return false;
  }
}

function setSessionCookie(req: express.Request, res: express.Response, token: string): void {
  const isHttps = req.secure || req.get('x-forwarded-proto') === 'https';
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    `Max-Age=${SESSION_TTL_SEC}`,
    'HttpOnly',
    isHttps ? 'SameSite=None' : 'SameSite=Lax',
  ];
  if (isHttps) {
    parts.push('Secure', 'Partitioned');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearSessionCookie(req: express.Request, res: express.Response): void {
  const isHttps = req.secure || req.get('x-forwarded-proto') === 'https';
  const parts = [
    `${SESSION_COOKIE_NAME}=`,
    'Path=/',
    'Max-Age=0',
    'HttpOnly',
    isHttps ? 'SameSite=None' : 'SameSite=Lax',
  ];
  if (isHttps) {
    parts.push('Secure', 'Partitioned');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || entry.resetAt <= now) {
    loginAttempts.set(ip, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return true;
  }
  if (entry.count >= 20) return false;
  entry.count += 1;
  return true;
}

function listUploadedAssets(): MediaAssetItem[] {
  try {
    const files = fs.readdirSync(UPLOADS_DIR);
    return files
      .filter((f) => /\.(jpg|jpeg|png|webp)$/i.test(f))
      .map((filename) => {
        const stat = fs.statSync(path.join(UPLOADS_DIR, filename));
        return {
          filename,
          url: `/uploads/${filename}`,
          sizeBytes: stat.size,
          uploadedAt: stat.mtime.toISOString(),
        };
      })
      .sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
  } catch {
    return [];
  }
}

function getBaseUrl(req: express.Request, fallbackPort = 3000): string {
  if (process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL') {
    return process.env.APP_URL.replace(/\/$/, '');
  }
  const proto = req.get('x-forwarded-proto') || req.protocol || 'http';
  const host = req.get('x-forwarded-host') || req.get('host') || `localhost:${fallbackPort}`;
  return `${proto}://${host}`;
}

async function sendOptionalNotification(payload: {
  inquiryType: 'contact' | 'quote';
  fullName: string;
  email: string;
  interestedService: string;
}): Promise<boolean> {
  const inquiryTypeLabel = payload.inquiryType === 'quote' ? 'Quote Request' : 'Contact Inquiry';
  if (process.env.RESEND_API_KEY && process.env.NOTIFY_FROM_EMAIL && process.env.NOTIFY_TO_EMAIL) {
    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.NOTIFY_FROM_EMAIL,
        to: [process.env.NOTIFY_TO_EMAIL],
        subject: `[Brandline IT] New ${inquiryTypeLabel} from ${payload.fullName}`,
        text: `Name: ${payload.fullName}\nEmail: ${payload.email}\nService: ${payload.interestedService}\nType: ${inquiryTypeLabel}`,
      }),
    });
    return emailRes.ok;
  }

  if (process.env.INQUIRY_WEBHOOK_URL) {
    const parsed = new URL(process.env.INQUIRY_WEBHOOK_URL);
    if (parsed.protocol === 'https:') {
      const hookRes = await fetch(parsed.toString(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, inquiryType: inquiryTypeLabel }),
      });
      return hookRes.ok;
    }
  }
  return false;
}

export function createApiApp(fallbackPort = 3000): express.Express {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '8mb' }));

  app.use('/uploads', express.static(UPLOADS_DIR, { maxAge: '7d', index: false }));
  app.use('/api/uploads', express.static(UPLOADS_DIR, { maxAge: '7d', index: false }));

  // Dynamic robots.txt — excludes admin & login routes
  app.get(['/robots.txt', '/api/robots.txt'], (req, res) => {
    const baseUrl = getBaseUrl(req, fallbackPort);
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /login',
        'Disallow: /api/',
        `Sitemap: ${baseUrl}/sitemap.xml`,
      ].join('\n')
    );
  });

  // Dynamic XML Sitemap including custom published pages & CMS items
  app.get(['/sitemap.xml', '/api/sitemap.xml'], (req, res) => {
    const baseUrl = getBaseUrl(req, fallbackPort);
    const staticRoutes = [
      '/',
      '/about',
      '/services',
      '/services/digital-marketing',
      '/services/graphic-design',
      '/services/video-editing',
      '/services/web-development',
      '/portfolio',
      '/case-studies',
      '/process',
      '/pricing',
      '/contact',
      '/get-a-quote',
      '/faq',
      '/blog',
      '/privacy-policy',
      '/terms-and-conditions',
    ];
    const dynamicRoutes = [
      ...store.projects.filter((p) => p.published).map((p) => `/portfolio/${p.slug}`),
      ...store.case_studies.filter((c) => c.published).map((c) => `/case-studies/${c.slug}`),
      ...store.blog_posts.filter((b) => b.published).map((b) => `/blog/${b.slug}`),
      ...store.custom_pages.filter((p) => p.published).map((p) => `/p/${p.slug}`),
    ];
    const allRoutes = Array.from(new Set([...staticRoutes, ...dynamicRoutes]));
    const lastMod = new Date().toISOString().split('T')[0];
    const urlsXml = allRoutes
      .map(
        (route) =>
          `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <lastmod>${lastMod}</lastmod>\n    <changefreq>${route === '/' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${route === '/' ? '1.0' : '0.8'}</priority>\n  </url>`
      )
      .join('\n');

    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>`
    );
  });

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // --- Admin Auth Endpoints (Email + Password Only) ---
  app.post('/api/auth/login', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: 'Too many login attempts. Please wait and try again.' });
      return;
    }

    const body = (req.body || {}) as { email?: string; password?: string };
    const email = (body.email || '').trim().toLowerCase();
    const password = typeof body.password === 'string' ? body.password : '';

    if (!isValidAdminEmail(email) || !password) {
      res.status(400).json({ error: 'Please enter a valid email address and password.' });
      return;
    }

    const admin = store.admins.find((a) => a.email.toLowerCase() === email);
    if (!admin || !verifyPasswordHash(password, admin.passwordHash)) {
      res.status(401).json({ error: 'Invalid email or password.' });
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
        isPrimary: Boolean(admin.isPrimary),
      },
    });
  });

  app.post('/api/auth/setup', (req, res) => {
    const ip = req.ip || 'unknown';
    if (!checkRateLimit(ip)) {
      res.status(429).json({ error: 'Too many setup attempts. Please wait and try again.' });
      return;
    }

    if (store.admins.length > 0 || resolveConfiguredAdmin() !== null) {
      res.status(403).json({
        error: 'Administrator account is already configured. Please sign in instead.',
      });
      return;
    }

    const body = (req.body || {}) as { email?: string; password?: string };
    const email = (body.email || '').trim().toLowerCase();
    const password = typeof body.password === 'string' ? body.password : '';

    if (!isValidAdminEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid administrator email address.' });
      return;
    }
    if (!isValidAdminPassword(password)) {
      res.status(400).json({ error: 'Password must be between 8 and 128 characters.' });
      return;
    }

    const newAdmin: StoredAdminUser = {
      id: 'admin-primary',
      email,
      passwordHash: hashPassword(password),
      role: 'admin',
      isPrimary: true,
      addedBy: 'setup',
      createdAt: new Date().toISOString(),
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
        isPrimary: true,
      },
    });
  });

  app.post('/api/auth/logout', (req, res) => {
    clearSessionCookie(req, res);
    res.json({ ok: true });
  });

  app.get('/api/auth/session', (req, res) => {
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
        isPrimary: Boolean(admin.isPrimary),
      },
    });
  });

  // --- Public CMS Read Endpoint ---
  app.get('/api/cms', (_req, res) => {
    res.json({
      siteConfig: store.siteConfig,
      services: [...store.services]
        .filter((s) => s.published)
        .sort((a, b) => a.order - b.order),
      projects: store.projects.filter((p) => p.published),
      caseStudies: store.case_studies.filter((c) => c.published),
      packages: [...store.pricing_packages]
        .filter((p) => p.published)
        .sort((a, b) => a.order - b.order),
      testimonials: store.testimonials.filter((t) => t.published),
      faqs: [...store.faqs]
        .filter((f) => f.published)
        .sort((a, b) => a.order - b.order),
      blogPosts: store.blog_posts.filter((b) => b.published),
      customPages: [...store.custom_pages]
        .filter((p) => p.published)
        .sort((a, b) => a.order - b.order),
    });
  });

  // --- Public Inquiry Submission ---
  app.post('/api/inquiries', async (req, res) => {
    try {
      const body = (req.body || {}) as Record<string, unknown>;
      const input = {
        inquiryType: body.inquiryType === 'quote' ? ('quote' as const) : ('contact' as const),
        fullName: typeof body.fullName === 'string' ? body.fullName : '',
        email: typeof body.email === 'string' ? body.email : '',
        phone: typeof body.phone === 'string' ? body.phone : '',
        whatsapp: typeof body.whatsapp === 'string' ? body.whatsapp : '',
        company: typeof body.company === 'string' ? body.company : '',
        interestedService:
          typeof body.interestedService === 'string' ? body.interestedService : '',
        budget: typeof body.budget === 'string' ? body.budget : '',
        timeline: typeof body.timeline === 'string' ? body.timeline : '',
        projectGoals: typeof body.projectGoals === 'string' ? body.projectGoals : '',
        projectDetails: typeof body.projectDetails === 'string' ? body.projectDetails : '',
        websiteTrap: typeof body.websiteTrap === 'string' ? body.websiteTrap : '',
      };

      const check = validateInquiryInput(input);
      if (!check.valid) {
        res.status(400).json({ error: Object.values(check.errors)[0] || 'Invalid inquiry' });
        return;
      }

      const id = `inq-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;
      const now = new Date().toISOString();
      const record: InquiryItem = {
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
        projectGoals: clampString(input.projectGoals, 1000),
        projectDetails: clampString(input.projectDetails, 4000),
        status: 'New',
        internalNotes: '',
        createdAt: now,
        updatedAt: now,
      };

      store.inquiries.unshift(record);
      saveStore(store);

      let emailDispatched = false;
      try {
        emailDispatched = await sendOptionalNotification({
          inquiryType: record.inquiryType,
          fullName: record.fullName,
          email: record.email,
          interestedService: record.interestedService,
        });
      } catch {
        emailDispatched = false;
      }

      res.status(201).json({ id: record.id, emailDispatched });
    } catch {
      res.status(500).json({ error: 'Unable to record inquiry' });
    }
  });

  app.post('/api/inquiries/notify', async (req, res) => {
    try {
      const body = req.body as Record<string, unknown>;
      if (!body || typeof body.fullName !== 'string' || typeof body.email !== 'string') {
        res.status(400).json({ ok: false, error: 'Invalid inquiry payload' });
        return;
      }
      const dispatched = await sendOptionalNotification({
        inquiryType: body.inquiryType === 'quote' ? 'quote' : 'contact',
        fullName: body.fullName.slice(0, 120),
        email: body.email.slice(0, 160),
        interestedService:
          typeof body.interestedService === 'string'
            ? body.interestedService.slice(0, 100)
            : 'General',
      });
      res.json({ ok: true, emailDispatched: dispatched });
    } catch {
      res.status(500).json({ ok: false, error: 'Failed to process notification' });
    }
  });

  // --- Admin Middleware ---
  const requireAdmin: express.RequestHandler = (req, res, next) => {
    const { admin, viaCookie } = extractAdminFromRequest(req);
    if (!admin) {
      res.status(401).json({ error: 'Authentication required' });
      return;
    }
    if (
      viaCookie &&
      ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method) &&
      !isSameOriginRequest(req)
    ) {
      res.status(403).json({ error: 'Invalid request origin' });
      return;
    }
    (req as express.Request & { adminUser?: StoredAdminUser }).adminUser = admin;
    next();
  };

  // --- Protected Admin Bootstrap (all drafts + inquiries + admin accounts + media) ---
  app.get('/api/admin/bootstrap', requireAdmin, (_req, res) => {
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
      media: listUploadedAssets(),
    });
  });

  // --- Protected Site Config Update ---
  app.put('/api/admin/config/:configId', requireAdmin, (req, res) => {
    const configId = req.params.configId;
    if (!['home', 'about', 'contact', 'legal', 'analytics', 'pages'].includes(configId)) {
      res.status(400).json({ error: 'Invalid site configuration key' });
      return;
    }
    const data = req.body;
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      res.status(400).json({ error: 'Configuration payload must be an object' });
      return;
    }

    if (configId === 'home') {
      store.siteConfig.home = { ...store.siteConfig.home, ...(data as Partial<HomeConfigData>) };
    } else if (configId === 'about') {
      store.siteConfig.about = { ...store.siteConfig.about, ...(data as Partial<AboutConfigData>) };
    } else if (configId === 'contact') {
      store.siteConfig.contact = {
        ...store.siteConfig.contact,
        ...(data as Partial<ContactConfigData>),
      };
    } else if (configId === 'legal') {
      store.siteConfig.legal = { ...store.siteConfig.legal, ...(data as Partial<LegalConfigData>) };
    } else if (configId === 'analytics') {
      store.siteConfig.analytics = {
        ...store.siteConfig.analytics,
        ...(data as Partial<AnalyticsConfigData>),
      };
    } else if (configId === 'pages') {
      store.siteConfig.pages = mergeCorePagesConfig(
        store.siteConfig.pages,
        data as Partial<Record<string, Partial<CorePageConfig>>>
      );
    }

    saveStore(store);
    res.json({ ok: true, data: store.siteConfig[configId as keyof CmsStore['siteConfig']] });
  });

  // --- Protected CMS Collection Upsert ---
  const VALID_COLLECTIONS = new Set([
    'services',
    'projects',
    'case_studies',
    'pricing_packages',
    'testimonials',
    'faqs',
    'blog_posts',
    'custom_pages',
  ]);

  app.put('/api/admin/collections/:collection/:id', requireAdmin, (req, res) => {
    const { collection, id } = req.params;
    if (!VALID_COLLECTIONS.has(collection)) {
      res.status(400).json({ error: 'Invalid collection' });
      return;
    }
    if (!id || !/^[a-zA-Z0-9_-]{1,128}$/.test(id)) {
      res.status(400).json({ error: 'Invalid document ID' });
      return;
    }
    const payload = (req.body || {}) as Record<string, unknown>;
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      res.status(400).json({ error: 'Invalid payload' });
      return;
    }

    const record: Record<string, unknown> = { ...payload, id };
    if (collection === 'custom_pages') {
      record.slug = normalizePageSlug(String(payload.slug || payload.title || id));
    } else if ('slug' in payload) {
      record.slug = sanitizeSlug(String(payload.slug || payload.title || id));
    }

    const list = store[collection as keyof Pick<
      CmsStore,
      | 'services'
      | 'projects'
      | 'case_studies'
      | 'pricing_packages'
      | 'testimonials'
      | 'faqs'
      | 'blog_posts'
      | 'custom_pages'
    >] as Array<{ id: string }>;

    const idx = list.findIndex((item) => item.id === id);
    if (idx === -1) {
      list.unshift(record as { id: string });
    } else {
      list[idx] = record as { id: string };
    }

    saveStore(store);
    res.json({ ok: true, item: record });
  });

  // --- Protected CMS Collection & Inquiry Delete ---
  app.delete('/api/admin/collections/:collection/:id', requireAdmin, (req, res) => {
    const { collection, id } = req.params;
    if (!VALID_COLLECTIONS.has(collection) && collection !== 'inquiries') {
      res.status(400).json({ error: 'Invalid collection' });
      return;
    }
    const key = collection as keyof Pick<
      CmsStore,
      | 'services'
      | 'projects'
      | 'case_studies'
      | 'pricing_packages'
      | 'testimonials'
      | 'faqs'
      | 'blog_posts'
      | 'custom_pages'
      | 'inquiries'
    >;
    const current = store[key] as Array<{ id: string }>;
    const next = current.filter((item) => item.id !== id);
    (store[key] as Array<{ id: string }>) = next;
    saveStore(store);
    res.json({ ok: true });
  });

  // --- Protected Inquiry Status / Notes Update ---
  app.patch('/api/admin/inquiries/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    const body = (req.body || {}) as { status?: InquiryStatus; internalNotes?: string };
    const allowedStatuses: InquiryStatus[] = [
      'New',
      'In Review',
      'Contacted',
      'Proposal Sent',
      'Closed',
    ];
    if (!body.status || !allowedStatuses.includes(body.status)) {
      res.status(400).json({ error: 'Invalid inquiry status' });
      return;
    }
    const idx = store.inquiries.findIndex((item) => item.id === id);
    if (idx === -1) {
      res.status(404).json({ error: 'Inquiry not found' });
      return;
    }
    store.inquiries[idx] = {
      ...store.inquiries[idx],
      status: body.status,
      internalNotes: clampString(body.internalNotes || '', 2000),
      updatedAt: new Date().toISOString(),
    };
    saveStore(store);
    res.json({ ok: true, item: store.inquiries[idx] });
  });

  // --- Protected Admin User Management ---
  app.post('/api/admin/admins', requireAdmin, (req, res) => {
    const caller = (req as express.Request & { adminUser?: StoredAdminUser }).adminUser;
    if (!caller || caller.role !== 'admin') {
      res.status(403).json({ error: 'Full administrator role required' });
      return;
    }

    const body = (req.body || {}) as {
      email?: string;
      password?: string;
      role?: 'admin' | 'editor';
    };
    const email = (body.email || '').trim().toLowerCase();
    const password = typeof body.password === 'string' ? body.password : '';
    const role: 'admin' | 'editor' = body.role === 'editor' ? 'editor' : 'admin';

    if (!isValidAdminEmail(email)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (!isValidAdminPassword(password)) {
      res.status(400).json({ error: 'Password must be between 8 and 128 characters.' });
      return;
    }

    const existingIdx = store.admins.findIndex((a) => a.email.toLowerCase() === email);
    const passwordHash = hashPassword(password);
    if (existingIdx !== -1) {
      store.admins[existingIdx] = {
        ...store.admins[existingIdx],
        passwordHash,
        role: store.admins[existingIdx].isPrimary ? 'admin' : role,
      };
    } else {
      store.admins.push({
        id: `admin-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
        email,
        passwordHash,
        role,
        isPrimary: false,
        addedBy: caller.email,
        createdAt: new Date().toISOString(),
      });
    }

    saveStore(store);
    res.status(201).json({
      ok: true,
      admins: store.admins.map(({ passwordHash: _ph, ...safe }) => safe),
    });
  });

  app.delete('/api/admin/admins/:id', requireAdmin, (req, res) => {
    const caller = (req as express.Request & { adminUser?: StoredAdminUser }).adminUser;
    if (!caller || caller.role !== 'admin') {
      res.status(403).json({ error: 'Full administrator role required' });
      return;
    }

    const target = store.admins.find((a) => a.id === req.params.id);
    if (!target) {
      res.status(404).json({ error: 'Admin user not found' });
      return;
    }
    if (target.isPrimary || target.id === caller.id) {
      res.status(400).json({ error: 'Primary or currently signed-in admin account cannot be removed.' });
      return;
    }
    store.admins = store.admins.filter((a) => a.id !== target.id);
    saveStore(store);
    res.json({
      ok: true,
      admins: store.admins.map(({ passwordHash: _ph, ...safe }) => safe),
    });
  });

  // --- Protected Admin Image Upload Endpoint ---
  app.post('/api/uploads', requireAdmin, (req, res) => {
    try {
      const { mimeType, base64Data } = req.body as {
        mimeType?: string;
        base64Data?: string;
      };

      if (!mimeType || !ALLOWED_IMAGE_MIME_TYPES[mimeType]) {
        res.status(400).json({ error: 'Only JPEG, PNG, and WebP images are supported' });
        return;
      }
      if (!base64Data || typeof base64Data !== 'string') {
        res.status(400).json({ error: 'Image data is required' });
        return;
      }

      const cleanBase64 = base64Data.includes(',') ? base64Data.split(',')[1] : base64Data;
      const buffer = Buffer.from(cleanBase64, 'base64');
      if (buffer.length === 0 || buffer.length > MAX_UPLOAD_BYTES) {
        res.status(400).json({ error: 'Image size must be between 1 byte and 4 MB' });
        return;
      }

      ensureDirectories();
      const ext = ALLOWED_IMAGE_MIME_TYPES[mimeType];
      const safeName = `brandline-${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
      const targetPath = path.resolve(UPLOADS_DIR, safeName);
      if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
        res.status(400).json({ error: 'Invalid file destination' });
        return;
      }

      fs.writeFileSync(targetPath, buffer);
      res.json({
        url: `/uploads/${safeName}`,
        asset: {
          filename: safeName,
          url: `/uploads/${safeName}`,
          sizeBytes: buffer.length,
          uploadedAt: new Date().toISOString(),
        },
      });
    } catch {
      res.status(500).json({ error: 'Upload failed' });
    }
  });

  app.delete('/api/uploads/:filename', requireAdmin, (req, res) => {
    const filename = req.params.filename || '';
    if (!/^brandline-\d+-[a-f0-9]+\.(jpg|png|webp)$/.test(filename)) {
      res.status(400).json({ error: 'Invalid media filename' });
      return;
    }
    const targetPath = path.resolve(UPLOADS_DIR, filename);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
      res.status(400).json({ error: 'Invalid file path' });
      return;
    }
    if (fs.existsSync(targetPath)) {
      fs.unlinkSync(targetPath);
    }
    res.json({ ok: true });
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  return app;
}
