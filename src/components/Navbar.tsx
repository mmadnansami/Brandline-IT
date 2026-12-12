import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { OFFICIAL_LOGO_PATH } from '../content/defaultContent';

const SERVICE_LINKS = [
  { label: 'All Services Overview', to: '/services' },
  { label: 'Digital Marketing', to: '/services/digital-marketing' },
  { label: 'Graphic Design', to: '/services/graphic-design' },
  { label: 'Video Editing', to: '/services/video-editing' },
  { label: 'Web Development', to: '/services/web-development' },
];

export const Navbar: React.FC = () => {
  const { customPages } = useCms();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const navCustomPages = customPages.filter((p) => p.published && p.showInNav);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isServicesActive = location.pathname.startsWith('/services');

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 py-1 border-b-2 ${
      isActive
        ? 'text-white border-[#C49CF0]'
        : 'text-[#E3D6F7] border-transparent hover:text-white hover:border-[#C49CF0]/60'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#24084C] border-b border-[#642D92]/40 shadow-md shadow-[#24084C]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] sm:h-[76px] flex items-center justify-between gap-8">
        {/* Zone 1: Official White Transparent PNG Logo directly on Deep Purple */}
        <Link
          to="/"
          aria-label="Brandline IT Home"
          className="shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-white rounded-lg"
        >
          <img
            src={OFFICIAL_LOGO_PATH}
            alt="Brandline IT — Digital Solution, Real Growth"
            className="h-9 sm:h-11 w-auto max-w-[180px] sm:max-w-[210px] object-contain"
          />
        </Link>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={`whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-150 py-1 border-b-2 cursor-pointer ${
                isServicesActive
                  ? 'text-white border-[#C49CF0]'
                  : 'text-[#E3D6F7] border-transparent hover:text-white hover:border-[#C49CF0]/60'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                aria-label="Brandline IT Services"
                className="absolute left-0 top-full mt-3 w-64 rounded-xl bg-[#2C0B5E] border border-[#9A65CE]/35 shadow-2xl shadow-[#160535]/40 py-2"
              >
                {SERVICE_LINKS.map((item, idx) => (
                  <Link
                    key={item.to}
                    role="menuitem"
                    to={item.to}
                    className={`block px-4 py-2.5 text-sm transition-colors ${
                      idx === 0
                        ? 'text-white font-semibold border-b border-[#9A65CE]/25 mb-1 hover:bg-[#642D92]/40'
                        : 'text-[#E3D6F7] hover:text-white hover:bg-[#642D92]/50'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/portfolio" className={navLinkClass}>
            Portfolio
          </NavLink>
          <NavLink to="/pricing" className={navLinkClass}>
            Pricing
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
          {navCustomPages.map((pg) => (
            <NavLink key={pg.id} to={`/p/${pg.slug}`} className={navLinkClass}>
              {pg.title}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Purple Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/get-a-quote"
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 px-5 py-2.5 rounded-lg bg-[#642D92] hover:bg-[#7739AD] border border-[#9A65CE]/45 text-sm font-semibold text-white transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Start a Project
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#9A65CE]/40 bg-[#3B126B] text-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-[#24084C] border-t border-[#9A65CE]/25 px-4 py-5 space-y-4 max-h-[82vh] overflow-y-auto"
        >
          <div className="grid grid-cols-1 gap-1">
            <Link to="/" className="px-3 py-2.5 rounded-lg text-sm font-medium text-white hover:bg-[#642D92]/40">
              Home
            </Link>
            <Link to="/about" className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#E3D6F7] hover:text-white hover:bg-[#642D92]/40">
              About Us
            </Link>
            <div className="pt-2 pb-1 px-3 text-xs font-semibold text-[#C49CF0]">Services</div>
            {SERVICE_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="px-5 py-2 rounded-lg text-sm text-[#E3D6F7] hover:text-white hover:bg-[#642D92]/40"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-[#9A65CE]/20 mt-2 space-y-1">
              <Link to="/portfolio" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#E3D6F7] hover:text-white hover:bg-[#642D92]/40">
                Portfolio
              </Link>
              <Link to="/case-studies" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#E3D6F7] hover:text-white hover:bg-[#642D92]/40">
                Case Studies
              </Link>
              <Link to="/process" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#E3D6F7] hover:text-white hover:bg-[#642D92]/40">
                Our Process
              </Link>
              <Link to="/pricing" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#E3D6F7] hover:text-white hover:bg-[#642D92]/40">
                Pricing &amp; Packages
              </Link>
              <Link to="/blog" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#E3D6F7] hover:text-white hover:bg-[#642D92]/40">
                Blog / Insights
              </Link>
              <Link to="/faq" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#E3D6F7] hover:text-white hover:bg-[#642D92]/40">
                FAQ
              </Link>
              <Link to="/contact" className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#E3D6F7] hover:text-white hover:bg-[#642D92]/40">
                Contact Us
              </Link>
              {navCustomPages.map((pg) => (
                <Link
                  key={pg.id}
                  to={`/p/${pg.slug}`}
                  className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#E3D6F7] hover:text-white hover:bg-[#642D92]/40"
                >
                  {pg.title}
                </Link>
              ))}
            </div>
          </div>

          <Link
            to="/get-a-quote"
            className="block w-full text-center px-5 py-3 rounded-lg bg-[#642D92] hover:bg-[#7739AD] border border-[#9A65CE]/40 text-sm font-semibold text-white"
          >
            Start a Project
          </Link>
        </nav>
      )}
    </header>
  );
};
