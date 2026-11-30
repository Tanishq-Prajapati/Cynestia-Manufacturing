import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { FIRM_CONTACT } from '../data/siteContent';
import { BrandLogo } from './BrandLogo';

export type PageRoute =
  | 'home'
  | 'approach'
  | 'capabilities'
  | 'assessment'
  | 'insights'
  | 'about'
  | 'contact';

interface SiteHeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_LINKS: Array<{ route: PageRoute; label: string }> = [
  { route: 'approach', label: 'Approach' },
  { route: 'capabilities', label: 'Capabilities' },
  { route: 'assessment', label: 'Assessment' },
  { route: 'insights', label: 'Insights' },
  { route: 'about', label: 'About' },
];

export function SiteHeader({ currentRoute, onNavigate }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[#292C29]/15 bg-[#F0EDE4]/95 backdrop-blur-md'
          : 'border-[#292C29]/10 bg-[#F0EDE4]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-element Brand Logo + Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="inline-flex items-center gap-2.5 font-editorial text-xl font-semibold tracking-tight text-[#243D35] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B86F50]"
        >
          <BrandLogo size="sm" surface="light" />
          <span>{FIRM_CONTACT.brandName}</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentRoute === link.route;
            return (
              <a
                key={link.route}
                href={`#/${link.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B86F50] ${
                  isActive
                    ? 'text-[#243D35]'
                    : 'text-[#555954] hover:text-[#292C29]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#B86F50] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action + Mobile trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center justify-center bg-[#243D35] px-4 py-2 text-xs font-medium tracking-wide text-[#F0EDE4] transition-colors duration-150 hover:bg-[#1B2F29] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B86F50] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start a Conversation
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#292C29]/15 text-[#292C29] md:hidden hover:bg-[#E4DFD3] focus-visible:outline-2 focus-visible:outline-[#B86F50] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#292C29]/12 bg-[#F7F5EE] px-6 py-5 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className={`flex min-h-[44px] items-center justify-between border-b border-[#292C29]/8 px-2 text-left text-sm font-medium ${
                currentRoute === 'home' ? 'text-[#243D35]' : 'text-[#292C29]'
              }`}
            >
              <span>Home</span>
              {currentRoute === 'home' && (
                <span className="text-xs text-[#B86F50]">Current</span>
              )}
            </button>
            {NAV_LINKS.map((link) => {
              const isActive = currentRoute === link.route;
              return (
                <button
                  key={link.route}
                  type="button"
                  onClick={() => handleLinkClick(link.route)}
                  className={`flex min-h-[44px] items-center justify-between border-b border-[#292C29]/8 px-2 text-left text-sm font-medium ${
                    isActive ? 'text-[#243D35]' : 'text-[#292C29]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="text-xs text-[#B86F50]">Current</span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-4 flex min-h-[44px] w-full items-center justify-center bg-[#243D35] px-4 py-2.5 text-sm font-medium text-[#F0EDE4]"
            >
              Start a Conversation
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
