import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
  LogOut,
  ShieldAlert,
  LayoutDashboard,
  Inbox,
  Briefcase,
  FileText,
  Package,
  Layers,
  MessageSquareQuote,
  HelpCircle,
  BookOpen,
  Settings,
  LayoutTemplate,
  Image as ImageIcon,
  Users,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { OFFICIAL_LOGO_PATH } from '../../content/defaultContent';
import { SeoHead } from '../../components/SeoHead';
import { AdminInquiriesPanel } from './AdminInquiriesPanel';
import { AdminSiteSettingsPanel } from './AdminSiteSettingsPanel';
import {
  AdminBlogManager,
  AdminCollectionsManager,
  AdminPortfolioManager,
  AdminPricingManager,
} from './AdminContentManagers';
import { AdminPagesBuilderPanel } from './AdminPagesBuilderPanel';
import { AdminMediaPanel, AdminUsersPanel } from './AdminUsersAndMediaPanels';

type AdminTab =
  | 'overview'
  | 'pages'
  | 'inquiries'
  | 'portfolio'
  | 'case_studies'
  | 'services'
  | 'pricing'
  | 'testimonials'
  | 'faqs'
  | 'blog'
  | 'media'
  | 'admins'
  | 'settings';

export const AdminDashboardPage: React.FC = () => {
  const {
    authReady,
    user,
    isAdmin,
    adminLoading,
    services,
    projects,
    caseStudies,
    packages,
    blogPosts,
    customPages,
    inquiries,
    adminAccounts,
    mediaAssets,
    signOutAdmin,
  } = useCms();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  if (!authReady) {
    return (
      <div className="min-h-[70vh] bg-[#F7F3FF] flex items-center justify-center">
        <p className="text-sm text-[#433262]">Verifying session...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin) {
    return (
      <section className="min-h-[75vh] bg-[#F7F3FF] flex items-center justify-center px-4 py-20">
        <SeoHead
          title="Access Restricted — Brandline IT"
          description="Administrator permission required."
          noIndex
        />
        <div className="max-w-md w-full bg-white border border-[#642D92]/15 shadow-[0_6px_28px_rgba(59,18,107,0.07)] rounded-2xl p-8 text-center space-y-5">
          <ShieldAlert className="w-8 h-8 text-[#642D92] mx-auto" aria-hidden="true" />
          <h1 className="text-2xl font-bold text-[#160535]">Administrator Access Required</h1>
          <p className="text-sm text-[#433262]">
            Signed in as <span className="text-[#160535] font-semibold">{user.email}</span>, which
            does not hold administrator permissions.
          </p>
          <button
            type="button"
            onClick={signOutAdmin}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-[#642D92]/35 bg-[#F7F3FF] text-sm font-semibold text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </section>
    );
  }

  const navItems: Array<{ id: AdminTab; label: string; icon: React.ReactNode }> = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'pages', label: `All Pages (${13 + customPages.length})`, icon: <LayoutTemplate className="w-4 h-4" /> },
    { id: 'inquiries', label: `Inquiries (${inquiries.length})`, icon: <Inbox className="w-4 h-4" /> },
    { id: 'portfolio', label: 'Portfolio', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'case_studies', label: 'Case Studies', icon: <FileText className="w-4 h-4" /> },
    { id: 'services', label: 'Services', icon: <Layers className="w-4 h-4" /> },
    { id: 'pricing', label: 'Pricing', icon: <Package className="w-4 h-4" /> },
    { id: 'testimonials', label: 'Testimonials', icon: <MessageSquareQuote className="w-4 h-4" /> },
    { id: 'faqs', label: 'FAQs', icon: <HelpCircle className="w-4 h-4" /> },
    { id: 'blog', label: 'Blog Posts', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'media', label: `Media Library (${mediaAssets.length})`, icon: <ImageIcon className="w-4 h-4" /> },
    { id: 'admins', label: `Admin Access (${adminAccounts.length})`, icon: <Users className="w-4 h-4" /> },
    { id: 'settings', label: 'Site & Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  const publishedProjectsCount = projects.filter((p) => p.published).length;
  const newInquiriesCount = inquiries.filter((i) => i.status === 'New').length;

  return (
    <>
      <SeoHead
        title="Admin Control Center — Brandline IT"
        description="Brandline IT Website Builder and CMS."
        noIndex
      />
      <section className="min-h-[82vh] bg-[#F7F3FF] py-8 lg:py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#642D92]/15">
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center justify-center rounded-xl bg-[#24084C] px-3.5 py-2 shadow-sm">
                <img
                  src={OFFICIAL_LOGO_PATH}
                  alt="Brandline IT"
                  className="h-7 w-auto object-contain"
                />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[#160535]">Brandline IT Control Center</h1>
                <p className="text-xs text-[#433262]">
                  Manage custom pages, sections, portfolio, services, media uploads, and admin accounts.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs text-[#433262] font-medium">{user.email}</span>
              <button
                type="button"
                onClick={signOutAdmin}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#642D92]/30 bg-white text-xs font-semibold text-[#3B126B] hover:bg-[#EDE4FF] cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sidebar (Deep Purple UX) */}
            <aside className="lg:col-span-3 rounded-2xl bg-[#24084C] border border-[#642D92]/30 p-3 space-y-1 shadow-[0_8px_24px_rgba(36,8,76,0.14)]">
              {navItems.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'brand-gradient text-white shadow-sm'
                        : 'text-[#E4D6FA] hover:text-white hover:bg-[#3B126B]/80'
                    }`}
                  >
                    {item.icon}
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </aside>

            {/* Main Content (White UI) */}
            <div className="lg:col-span-9 rounded-2xl bg-white border border-[#642D92]/15 shadow-[0_2px_14px_rgba(59,18,107,0.05)] p-6 sm:p-8">
              {adminLoading && (
                <p className="text-xs font-medium text-[#642D92] mb-4">
                  Syncing workspace records...
                </p>
              )}

              {activeTab === 'overview' && (
                <div className="space-y-8">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="p-5 rounded-xl bg-[#F7F3FF] border border-[#642D92]/15">
                      <p className="text-xs text-[#433262]">Total Inquiries</p>
                      <p className="text-2xl font-bold font-mono tabular-nums text-[#160535] mt-1">
                        {inquiries.length}
                      </p>
                    </div>
                    <div className="p-5 rounded-xl bg-[#F7F3FF] border border-[#642D92]/15">
                      <p className="text-xs text-[#433262]">New Inquiries</p>
                      <p className="text-2xl font-bold font-mono tabular-nums text-[#642D92] mt-1">
                        {newInquiriesCount}
                      </p>
                    </div>
                    <div className="p-5 rounded-xl bg-[#F7F3FF] border border-[#642D92]/15">
                      <p className="text-xs text-[#433262]">Published Projects</p>
                      <p className="text-2xl font-bold font-mono tabular-nums text-[#160535] mt-1">
                        {publishedProjectsCount}
                      </p>
                    </div>
                    <div className="p-5 rounded-xl bg-[#F7F3FF] border border-[#642D92]/15">
                      <p className="text-xs text-[#433262]">Custom Pages</p>
                      <p className="text-2xl font-bold font-mono tabular-nums text-[#160535] mt-1">
                        {customPages.length}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 rounded-xl bg-[#F7F3FF] border border-[#642D92]/15 space-y-3">
                      <div className="flex items-center justify-between">
                        <h2 className="text-base font-bold text-[#160535]">Recent Inquiries</h2>
                        <button
                          type="button"
                          onClick={() => setActiveTab('inquiries')}
                          className="text-xs font-semibold text-[#642D92] hover:text-[#3B126B] cursor-pointer"
                        >
                          Manage All
                        </button>
                      </div>
                      {inquiries.length === 0 ? (
                        <p className="text-xs text-[#433262]">No client inquiries recorded yet.</p>
                      ) : (
                        <ul className="divide-y divide-[#642D92]/12 text-xs">
                          {inquiries.slice(0, 5).map((inq) => (
                            <li key={inq.id} className="py-2.5 flex items-center justify-between gap-2">
                              <div>
                                <p className="font-semibold text-[#160535]">{inq.fullName}</p>
                                <p className="text-[#635285]">{inq.interestedService}</p>
                              </div>
                              <span className="text-[#642D92] font-semibold">{inq.status}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="p-6 rounded-xl bg-[#F7F3FF] border border-[#642D92]/15 space-y-3">
                      <h2 className="text-base font-bold text-[#160535]">Website Summary</h2>
                      <dl className="space-y-2 text-xs">
                        <div className="flex justify-between py-1 border-b border-[#642D92]/10">
                          <dt className="text-[#433262]">Core Services</dt>
                          <dd className="font-mono tabular-nums font-semibold text-[#160535]">{services.length}</dd>
                        </div>
                        <div className="flex justify-between py-1 border-b border-[#642D92]/10">
                          <dt className="text-[#433262]">Portfolio Projects</dt>
                          <dd className="font-mono tabular-nums font-semibold text-[#160535]">{projects.length}</dd>
                        </div>
                        <div className="flex justify-between py-1 border-b border-[#642D92]/10">
                          <dt className="text-[#433262]">Case Studies</dt>
                          <dd className="font-mono tabular-nums font-semibold text-[#160535]">{caseStudies.length}</dd>
                        </div>
                        <div className="flex justify-between py-1 border-b border-[#642D92]/10">
                          <dt className="text-[#433262]">Pricing Packages</dt>
                          <dd className="font-mono tabular-nums font-semibold text-[#160535]">{packages.length}</dd>
                        </div>
                        <div className="flex justify-between py-1 border-b border-[#642D92]/10">
                          <dt className="text-[#433262]">Blog Articles</dt>
                          <dd className="font-mono tabular-nums font-semibold text-[#160535]">{blogPosts.length}</dd>
                        </div>
                        <div className="flex justify-between py-1">
                          <dt className="text-[#433262]">Uploaded Media Assets</dt>
                          <dd className="font-mono tabular-nums font-semibold text-[#160535]">{mediaAssets.length}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'pages' && (
                <AdminPagesBuilderPanel onJumpToTab={(t) => setActiveTab(t)} />
              )}
              {activeTab === 'inquiries' && <AdminInquiriesPanel />}
              {activeTab === 'portfolio' && <AdminPortfolioManager />}
              {activeTab === 'pricing' && <AdminPricingManager />}
              {activeTab === 'blog' && <AdminBlogManager />}
              {(activeTab === 'case_studies' ||
                activeTab === 'services' ||
                activeTab === 'testimonials' ||
                activeTab === 'faqs') && <AdminCollectionsManager tab={activeTab} />}
              {activeTab === 'media' && <AdminMediaPanel />}
              {activeTab === 'admins' && <AdminUsersPanel />}
              {activeTab === 'settings' && <AdminSiteSettingsPanel />}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
