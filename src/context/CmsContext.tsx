import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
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
} from '../content/defaultContent';
import type {
  AboutConfigData,
  AdminAccountItem,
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
} from '../types/cms';
import type { InquiryFormInput } from '../utils/validation';
import { clampString } from '../utils/validation';

export interface AuthAdminUser {
  id: string;
  email: string;
  role: 'admin' | 'editor';
  isPrimary?: boolean;
}

type CmsCollectionName =
  | 'services'
  | 'projects'
  | 'case_studies'
  | 'pricing_packages'
  | 'testimonials'
  | 'faqs'
  | 'blog_posts'
  | 'custom_pages';

interface CmsContextValue {
  authReady: boolean;
  needsSetup: boolean;
  user: AuthAdminUser | null;
  isAdmin: boolean;
  loading: boolean;
  adminLoading: boolean;
  homeConfig: HomeConfigData;
  aboutConfig: AboutConfigData;
  contactConfig: ContactConfigData;
  legalConfig: LegalConfigData;
  analyticsConfig: AnalyticsConfigData;
  pagesConfig: CorePagesConfigMap;
  services: ServiceItem[];
  projects: ProjectItem[];
  caseStudies: CaseStudyItem[];
  packages: PricingPackageItem[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  blogPosts: BlogPostItem[];
  customPages: CustomPageItem[];
  inquiries: InquiryItem[];
  adminAccounts: AdminAccountItem[];
  mediaAssets: MediaAssetItem[];
  refreshPublicData: () => Promise<void>;
  refreshAdminData: (tokenOverride?: string) => Promise<void>;
  signInWithCredentials: (email: string, password: string) => Promise<void>;
  setupInitialAdmin: (email: string, password: string) => Promise<void>;
  signOutAdmin: () => Promise<void>;
  saveSiteConfig: <T extends object>(
    configId: 'home' | 'about' | 'contact' | 'legal' | 'analytics' | 'pages',
    data: T
  ) => Promise<void>;
  upsertDocument: (
    collectionName: CmsCollectionName,
    id: string,
    payload: Record<string, unknown>
  ) => Promise<void>;
  deleteCmsDocument: (
    collectionName: CmsCollectionName | 'inquiries',
    id: string
  ) => Promise<void>;
  submitInquiry: (input: InquiryFormInput) => Promise<{ id: string; emailDispatched: boolean }>;
  updateInquiry: (id: string, status: InquiryStatus, internalNotes: string) => Promise<void>;
  addAdminUser: (email: string, password: string, role: 'admin' | 'editor') => Promise<void>;
  deleteAdminUser: (id: string) => Promise<void>;
  uploadMediaImage: (file: File) => Promise<string>;
  deleteMediaImage: (filename: string) => Promise<void>;
}

async function readJsonPayload<T>(res: Response, fallbackError: string): Promise<T> {
  const raw = await res.text();
  if (!raw) {
    if (!res.ok) {
      throw new Error(`${fallbackError} (HTTP ${res.status})`);
    }
    return {} as T;
  }
  try {
    return JSON.parse(raw) as T;
  } catch {
    throw new Error(
      `Server returned a non-JSON response (HTTP ${res.status}). Please verify the API service is deployed and reachable.`
    );
  }
}

const CmsContext = createContext<CmsContextValue | null>(null);

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authReady, setAuthReady] = useState(false);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [user, setUser] = useState<AuthAdminUser | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [adminLoading, setAdminLoading] = useState(false);

  const [homeConfig, setHomeConfig] = useState<HomeConfigData>(DEFAULT_HOME_CONFIG);
  const [aboutConfig, setAboutConfig] = useState<AboutConfigData>(DEFAULT_ABOUT_CONFIG);
  const [contactConfig, setContactConfig] = useState<ContactConfigData>(DEFAULT_CONTACT_CONFIG);
  const [legalConfig, setLegalConfig] = useState<LegalConfigData>(DEFAULT_LEGAL_CONFIG);
  const [analyticsConfig, setAnalyticsConfig] = useState<AnalyticsConfigData>(
    DEFAULT_ANALYTICS_CONFIG
  );
  const [pagesConfig, setPagesConfig] = useState<CorePagesConfigMap>(DEFAULT_CORE_PAGES_CONFIG);

  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [projects, setProjects] = useState<ProjectItem[]>(DEFAULT_PROJECTS);
  const [caseStudies, setCaseStudies] = useState<CaseStudyItem[]>(DEFAULT_CASE_STUDIES);
  const [packages, setPackages] = useState<PricingPackageItem[]>(DEFAULT_PRICING_PACKAGES);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(DEFAULT_TESTIMONIALS);
  const [faqs, setFaqs] = useState<FaqItem[]>(DEFAULT_FAQS);
  const [blogPosts, setBlogPosts] = useState<BlogPostItem[]>(DEFAULT_BLOG_POSTS);
  const [customPages, setCustomPages] = useState<CustomPageItem[]>(DEFAULT_CUSTOM_PAGES);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [adminAccounts, setAdminAccounts] = useState<AdminAccountItem[]>([]);
  const [mediaAssets, setMediaAssets] = useState<MediaAssetItem[]>([]);

  const authHeaders = useCallback(
    (tokenOverride?: string): Record<string, string> => {
      const tok = tokenOverride ?? authToken;
      return tok ? { Authorization: `Bearer ${tok}` } : {};
    },
    [authToken]
  );

  const applyCmsPayload = useCallback(
    (payload: {
      siteConfig?: {
        home?: Partial<HomeConfigData>;
        about?: Partial<AboutConfigData>;
        contact?: Partial<ContactConfigData>;
        legal?: Partial<LegalConfigData>;
        analytics?: Partial<AnalyticsConfigData>;
        pages?: Partial<Record<string, Partial<CorePageConfig>>>;
      };
      services?: ServiceItem[];
      projects?: ProjectItem[];
      caseStudies?: CaseStudyItem[];
      packages?: PricingPackageItem[];
      testimonials?: TestimonialItem[];
      faqs?: FaqItem[];
      blogPosts?: BlogPostItem[];
      customPages?: CustomPageItem[];
    }) => {
      if (payload.siteConfig?.home) {
        setHomeConfig({ ...DEFAULT_HOME_CONFIG, ...payload.siteConfig.home });
      }
      if (payload.siteConfig?.about) {
        setAboutConfig({ ...DEFAULT_ABOUT_CONFIG, ...payload.siteConfig.about });
      }
      if (payload.siteConfig?.contact) {
        setContactConfig({ ...DEFAULT_CONTACT_CONFIG, ...payload.siteConfig.contact });
      }
      if (payload.siteConfig?.legal) {
        setLegalConfig({ ...DEFAULT_LEGAL_CONFIG, ...payload.siteConfig.legal });
      }
      if (payload.siteConfig?.analytics) {
        setAnalyticsConfig({ ...DEFAULT_ANALYTICS_CONFIG, ...payload.siteConfig.analytics });
      }
      if (payload.siteConfig?.pages) {
        const mergedPages = { ...DEFAULT_CORE_PAGES_CONFIG };
        for (const key of CORE_PAGE_KEYS) {
          const patch = payload.siteConfig.pages[key];
          if (patch) {
            mergedPages[key] = {
              ...DEFAULT_CORE_PAGES_CONFIG[key],
              ...patch,
              key,
              extraSections: Array.isArray(patch.extraSections) ? patch.extraSections : [],
            };
          }
        }
        setPagesConfig(mergedPages);
      }
      if (Array.isArray(payload.services)) setServices(payload.services);
      if (Array.isArray(payload.projects)) setProjects(payload.projects);
      if (Array.isArray(payload.caseStudies)) setCaseStudies(payload.caseStudies);
      if (Array.isArray(payload.packages)) setPackages(payload.packages);
      if (Array.isArray(payload.testimonials)) setTestimonials(payload.testimonials);
      if (Array.isArray(payload.faqs)) setFaqs(payload.faqs);
      if (Array.isArray(payload.blogPosts)) setBlogPosts(payload.blogPosts);
      if (Array.isArray(payload.customPages)) setCustomPages(payload.customPages);
    },
    []
  );

  const refreshPublicData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/cms', { credentials: 'include' });
      if (res.ok) {
        const data = await readJsonPayload<Parameters<typeof applyCmsPayload>[0]>(
          res,
          'Unable to load website content'
        );
        applyCmsPayload(data);
      }
    } catch (err) {
      console.error('Public CMS fetch fallback active:', err);
    } finally {
      setLoading(false);
    }
  }, [applyCmsPayload]);

  const refreshAdminData = useCallback(
    async (tokenOverride?: string) => {
      setAdminLoading(true);
      try {
        const res = await fetch('/api/admin/bootstrap', {
          credentials: 'include',
          headers: authHeaders(tokenOverride),
        });
        if (!res.ok) return;
        const data = await readJsonPayload<
          Parameters<typeof applyCmsPayload>[0] & {
            inquiries?: InquiryItem[];
            admins?: AdminAccountItem[];
            media?: MediaAssetItem[];
          }
        >(res, 'Unable to load admin workspace');
        applyCmsPayload(data);
        if (Array.isArray(data.inquiries)) setInquiries(data.inquiries);
        if (Array.isArray(data.admins)) setAdminAccounts(data.admins);
        if (Array.isArray(data.media)) setMediaAssets(data.media);
      } finally {
        setAdminLoading(false);
      }
    },
    [applyCmsPayload, authHeaders]
  );

  useEffect(() => {
    refreshPublicData();
  }, [refreshPublicData]);

  useEffect(() => {
    let active = true;
    fetch('/api/auth/session', { credentials: 'include' })
      .then((res) =>
        readJsonPayload<{ authenticated?: boolean; needsSetup?: boolean; user?: AuthAdminUser | null }>(
          res,
          'Session check failed'
        )
      )
      .then(async (data) => {
        if (!active) return;
        setNeedsSetup(Boolean(data.needsSetup));
        if (data.authenticated && data.user) {
          setUser(data.user);
          await refreshAdminData();
        } else {
          setUser(null);
        }
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setAuthReady(true);
      });
    return () => {
      active = false;
    };
  }, [refreshAdminData]);

  // Inject configurable Google Search Console verification meta tag if set
  useEffect(() => {
    const existingMeta = document.querySelector('meta[name="google-site-verification"]');
    if (analyticsConfig.searchConsoleMeta) {
      if (existingMeta) {
        existingMeta.setAttribute('content', analyticsConfig.searchConsoleMeta);
      } else {
        const meta = document.createElement('meta');
        meta.name = 'google-site-verification';
        meta.content = analyticsConfig.searchConsoleMeta;
        document.head.appendChild(meta);
      }
    }
  }, [analyticsConfig.searchConsoleMeta]);

  const signInWithCredentials = async (email: string, password: string) => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await readJsonPayload<{
      token?: string;
      user?: AuthAdminUser;
      error?: string;
    }>(res, 'Sign in failed');
    if (!res.ok || !data.user || !data.token) {
      throw new Error(data.error || 'Invalid email or password.');
    }
    setNeedsSetup(false);
    setAuthToken(data.token);
    setUser(data.user);
    setAuthReady(true);
    await refreshAdminData(data.token);
  };

  const setupInitialAdmin = async (email: string, password: string) => {
    const res = await fetch('/api/auth/setup', {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await readJsonPayload<{
      token?: string;
      user?: AuthAdminUser;
      error?: string;
    }>(res, 'Administrator setup failed');
    if (!res.ok || !data.user || !data.token) {
      throw new Error(data.error || 'Unable to complete administrator setup.');
    }
    setNeedsSetup(false);
    setAuthToken(data.token);
    setUser(data.user);
    setAuthReady(true);
    await refreshAdminData(data.token);
  };

  const signOutAdmin = async () => {
    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
      headers: authHeaders(),
    });
    setAuthToken(null);
    setUser(null);
    setInquiries([]);
    setAdminAccounts([]);
    setMediaAssets([]);
    await refreshPublicData();
  };

  const saveSiteConfig = async <T extends object>(
    configId: 'home' | 'about' | 'contact' | 'legal' | 'analytics' | 'pages',
    data: T
  ) => {
    const res = await fetch(`/api/admin/config/${configId}`, {
      method: 'PUT',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders(),
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await readJsonPayload<{ error?: string }>(res, 'Failed to save configuration.');
      throw new Error(err.error || 'Failed to save configuration.');
    }
    if (configId === 'home') setHomeConfig(data as unknown as HomeConfigData);
    if (configId === 'about') setAboutConfig(data as unknown as AboutConfigData);
    if (configId === 'contact') setContactConfig(data as unknown as ContactConfigData);
    if (configId === 'legal') setLegalConfig(data as unknown as LegalConfigData);
    if (configId === 'analytics') setAnalyticsConfig(data as unknown as AnalyticsConfigData);
    if (configId === 'pages') setPagesConfig(data as unknown as CorePagesConfigMap);
  };

  const upsertDocument = async (
    collectionName: CmsCollectionName,
    id: string,
    payload: Record<string, unknown>
  ) => {
    const res = await fetch(`/api/admin/collections/${collectionName}/${encodeURIComponent(id)}`, {
      method: 'PUT',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders(),
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const err = await readJsonPayload<{ error?: string }>(res, 'Failed to save item.');
      throw new Error(err.error || 'Failed to save item.');
    }
    await refreshAdminData();
  };

  const deleteCmsDocument = async (
    collectionName: CmsCollectionName | 'inquiries',
    id: string
  ) => {
    const res = await fetch(`/api/admin/collections/${collectionName}/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      credentials: 'include',
      headers: authHeaders(),
    });
    if (!res.ok) {
      const err = await readJsonPayload<{ error?: string }>(res, 'Failed to delete item.');
      throw new Error(err.error || 'Failed to delete item.');
    }
    if (collectionName === 'inquiries') {
      setInquiries((prev) => prev.filter((item) => item.id !== id));
    } else {
      await refreshAdminData();
    }
  };

  const submitInquiry = async (
    input: InquiryFormInput
  ): Promise<{ id: string; emailDispatched: boolean }> => {
    const res = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    const data = await readJsonPayload<{ id?: string; emailDispatched?: boolean; error?: string }>(
      res,
      'Unable to submit inquiry.'
    );
    if (!res.ok || !data.id) {
      throw new Error(data.error || 'Unable to submit inquiry.');
    }

    // Best-effort secondary mirror to Firestore public inquiry box
    try {
      await setDoc(doc(db, 'inquiries', data.id), {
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
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch {
      // Secondary Firestore mirror failure does not block primary inquiry recording
    }

    return { id: data.id, emailDispatched: Boolean(data.emailDispatched) };
  };

  const updateInquiry = async (id: string, status: InquiryStatus, internalNotes: string) => {
    const res = await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders(),
      },
      body: JSON.stringify({ status, internalNotes }),
    });
    if (!res.ok) {
      const err = await readJsonPayload<{ error?: string }>(res, 'Failed to update inquiry.');
      throw new Error(err.error || 'Failed to update inquiry.');
    }
    setInquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status, internalNotes } : item))
    );
  };

  const addAdminUser = async (email: string, password: string, role: 'admin' | 'editor') => {
    const res = await fetch('/api/admin/admins', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders(),
      },
      body: JSON.stringify({ email, password, role }),
    });
    const data = await readJsonPayload<{ admins?: AdminAccountItem[]; error?: string }>(
      res,
      'Failed to save administrator.'
    );
    if (!res.ok) {
      throw new Error(data.error || 'Failed to save administrator.');
    }
    if (Array.isArray(data.admins)) {
      setAdminAccounts(data.admins);
    }
  };

  const deleteAdminUser = async (id: string) => {
    const res = await fetch(`/api/admin/admins/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      credentials: 'include',
      headers: authHeaders(),
    });
    const data = await readJsonPayload<{ admins?: AdminAccountItem[]; error?: string }>(
      res,
      'Failed to remove administrator.'
    );
    if (!res.ok) {
      throw new Error(data.error || 'Failed to remove administrator.');
    }
    if (Array.isArray(data.admins)) {
      setAdminAccounts(data.admins);
    }
  };

  const uploadMediaImage = async (file: File): Promise<string> => {
    const base64Data = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Failed to read selected file.'));
      reader.readAsDataURL(file);
    });

    const res = await fetch('/api/uploads', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        ...authHeaders(),
      },
      body: JSON.stringify({
        filename: file.name,
        mimeType: file.type,
        base64Data,
      }),
    });
    const data = await readJsonPayload<{
      url?: string;
      asset?: MediaAssetItem;
      error?: string;
    }>(res, 'Image upload failed.');
    if (!res.ok || !data.url) {
      throw new Error(data.error || 'Image upload failed.');
    }
    if (data.asset) {
      setMediaAssets((prev) => [data.asset!, ...prev]);
    }
    return data.url;
  };

  const deleteMediaImage = async (filename: string) => {
    const res = await fetch(`/api/uploads/${encodeURIComponent(filename)}`, {
      method: 'DELETE',
      credentials: 'include',
      headers: authHeaders(),
    });
    if (!res.ok) {
      const err = await readJsonPayload<{ error?: string }>(res, 'Failed to remove image.');
      throw new Error(err.error || 'Failed to remove image.');
    }
    setMediaAssets((prev) => prev.filter((item) => item.filename !== filename));
  };

  return (
    <CmsContext.Provider
      value={{
        authReady,
        needsSetup,
        user,
        isAdmin: Boolean(user),
        loading,
        adminLoading,
        homeConfig,
        aboutConfig,
        contactConfig,
        legalConfig,
        analyticsConfig,
        pagesConfig,
        services,
        projects,
        caseStudies,
        packages,
        testimonials,
        faqs,
        blogPosts,
        customPages,
        inquiries,
        adminAccounts,
        mediaAssets,
        refreshPublicData,
        refreshAdminData,
        signInWithCredentials,
        setupInitialAdmin,
        signOutAdmin,
        saveSiteConfig,
        upsertDocument,
        deleteCmsDocument,
        submitInquiry,
        updateInquiry,
        addAdminUser,
        deleteAdminUser,
        uploadMediaImage,
        deleteMediaImage,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
};

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used inside CmsProvider');
  }
  return ctx;
}
