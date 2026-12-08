"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import { SERVICE_ICONS, TAG_ICONS } from '@/components/ServiceIcons';
import { useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ApplyModal } from '@/components/ApplyModal';

// Menu entries: every service, plus Contract & Bridge (served from the LPO Financing page).
type MenuItem = { key: string; href: string; label: string; blurb: string; iconKey: string; icons: 'service' | 'tag' };
const menuItems: MenuItem[] = [
  { key: 'personal-loans', href: '/services/personal-loans', label: 'Personal Loans', blurb: 'Quick loans for salary earners', iconKey: 'personal-loans', icons: 'service' },
  { key: 'lpo-financing', href: '/services/lpo-financing', label: 'LPO Financing', blurb: 'Finance your purchase orders', iconKey: 'lpo-financing', icons: 'service' },
  { key: 'contract-bridge', href: '/services/contract-bridge', label: 'Contract & Bridge', blurb: 'Keep active projects moving', iconKey: 'contract-bridge', icons: 'service' },
  { key: 'asset-financing', href: '/services/asset-financing', label: 'Asset Financing', blurb: 'Vehicles, equipment and machinery', iconKey: 'asset-financing', icons: 'service' },
  { key: 'invoice-discounting', href: '/services/invoice-discounting', label: 'Invoice Discounting', blurb: 'Turn unpaid invoices into cash', iconKey: 'invoice-discounting', icons: 'service' },
  { key: 'investments', href: '/services/investments', label: 'Investments', blurb: 'Grow your money with fixed returns', iconKey: 'investments', icons: 'service' },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = false;
  const isProductPage = pathname?.startsWith('/services/');
  const isBorderless = true;
  const isAbsoluteHeader = isHome;
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setIsServicesOpen(true);
  };
  // Small delay so the pointer can travel from the button to the (page-centred) panel.
  const closeServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setIsServicesOpen(false), 180);
  };
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);

  // All page heroes now use the same light/white background as the homepage.
  const isLightHero = true;
  const linkClass = isLightHero ? "text-brand-dark hover:text-gray-600" : "text-white hover:text-gray-300";
  const iconClass = isLightHero ? "text-brand-dark" : "text-white";

  return (
    <header aria-label="Main navigation" className={`${isAbsoluteHeader ? 'absolute top-0 left-0 w-full z-50 bg-transparent' : `bg-white w-full relative z-50 ${isBorderless ? '' : 'border-b border-gray-100'}`}`}>
      <a
        href="#main-content"
        style={{
          position: 'absolute',
          left: '-9999px',
          top: 'auto',
          width: '1px',
          height: '1px',
          overflow: 'hidden'
        }}
        onFocus={(e) => {
          e.currentTarget.style.position = 'static';
          e.currentTarget.style.width = 'auto';
          e.currentTarget.style.height = 'auto';
        }}
        onBlur={(e) => {
          e.currentTarget.style.position = 'absolute';
          e.currentTarget.style.left = '-9999px';
          e.currentTarget.style.width = '1px';
          e.currentTarget.style.height = '1px';
        }}
        className="bg-brand-yellow text-brand-dark px-4 py-2 z-50 rounded-md m-2"
      >
        Skip to main content
      </a>
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center relative focus:outline-none focus:ring-2 focus:ring-brand-yellow rounded-lg" aria-label="SwiftBanq Home">
              <Image
                src="/SBQ_Logo.svg"
                alt="SwiftBanq Credit Solutions"
                width={160}
                height={40}
                priority
                className={`${isLightHero ? 'h-6 w-auto md:h-7 lg:h-8' : 'brightness-0 invert h-6 w-auto md:h-7 lg:h-8'}`}
              />
            </Link>
          </div>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center space-x-8 xl:space-x-10 whitespace-nowrap">

            <Link href="/" className={`${linkClass} ${pathname === '/' ? 'font-bold' : ''}`}>Home</Link>

            {/* Services Dropdown */}
            <div className="group">
              <button
                className={`flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark rounded py-2 ${linkClass}`}
                onMouseEnter={openServices}
                onMouseLeave={closeServices}
                onClick={() => setIsServicesOpen((v) => !v)}
                aria-expanded={isServicesOpen}
                aria-haspopup="true"
                aria-controls="services-menu"
              >
                Our Services <ChevronDown className="ml-1 w-4 h-4" aria-hidden="true" />
              </button>

              <div
                id="services-menu"
                className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[47rem] max-w-[calc(100vw-2rem)] transition-all duration-200 ${isServicesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}
                onMouseEnter={openServices}
                onMouseLeave={closeServices}
              >
                <div className="rounded-[1.75rem] border border-gray-200 bg-white p-3 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.25)]">
                  <ul role="menu" aria-orientation="vertical" className="grid grid-cols-2 gap-1">
                    {menuItems.map((item) => {
                      const Icon = (item.icons === 'tag' ? TAG_ICONS : SERVICE_ICONS)[item.iconKey];
                      return (
                        <li key={item.key} role="none">
                          <Link
                            href={item.href}
                            role="menuitem"
                            onClick={() => { if (closeTimer.current) clearTimeout(closeTimer.current); setIsServicesOpen(false); }}
                            className="group/item flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-brand-gray"
                          >
                            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-gray transition-transform group-hover/item:scale-105" aria-hidden="true">
                              {Icon && <Icon className="h-10 w-10" />}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-base font-bold text-brand-dark leading-tight">{item.label}</span>
                              <span className="mt-0.5 block text-sm font-medium text-gray-600 leading-snug">{item.blurb}</span>
                            </span>
                            <ArrowUpRight className="h-5 w-5 shrink-0 text-gray-400 opacity-0 transition-opacity group-hover/item:opacity-100" aria-hidden="true" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>

            <Link href="/about" className={linkClass}>About Us</Link>

            <Link href="/blog" className={linkClass}>Our Blog</Link>

            <Link href="/contact" className={linkClass}>Contact Us</Link>
          </div>

          <div className="hidden lg:flex items-center whitespace-nowrap">
            <button
              onClick={() => setIsApplyModalOpen(true)}
              className={`bg-brand-yellow text-black font-bold rounded-full hover:bg-brand-yellow/90 transition-colors flex items-center gap-2 ${isBorderless ? 'px-10 py-2.5 text-lg' : 'px-6 py-3 text-sm'}`}
            >
              Apply Now
              {isBorderless ? (
                <span className="bg-brand-dark text-brand-yellow w-8 h-8 flex items-center justify-center rounded-full text-lg" aria-hidden="true">→</span>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-dark rounded p-1"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X className={`h-6 w-6 ${iconClass}`} aria-hidden="true" /> : <Menu className={`h-6 w-6 ${iconClass}`} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div id="mobile-menu" className="lg:hidden bg-brand-cream px-4 pb-6 py-2 overflow-y-auto w-full absolute top-full left-0 shadow-lg border-t border-brand-dark/5">
          <nav aria-label="Mobile navigation">
              <Link onClick={() => setIsOpen(false)} href="/" className="block px-4 py-3 text-lg font-medium text-gray-700 hover:text-[#103623] hover:bg-white/50 rounded-xl">Home</Link>
            <div className="space-y-1 pt-2">
              <div className="px-4 py-2 font-bold text-gray-900 text-lg">Our Services</div>
              <div className="flex flex-col pl-4 border-l-2 border-brand-yellow/30 ml-4 mb-2 space-y-1">
                {menuItems.map((item) => (
                  <Link key={item.key} onClick={() => setIsOpen(false)} href={item.href} className="block py-2 text-base font-medium text-gray-600 hover:text-brand-dark">
                    {item.label}
                  </Link>
                ))}
              </div>
              <Link onClick={() => setIsOpen(false)} href="/about" className="block px-4 py-3 text-lg font-medium text-gray-700 hover:text-[#103623] hover:bg-white/50 rounded-xl">About Us</Link>
              <Link onClick={() => setIsOpen(false)} href="/blog" className="block px-4 py-3 text-lg font-medium text-gray-700 hover:text-[#103623] hover:bg-white/50 rounded-xl">Our Blog</Link>
              <Link onClick={() => setIsOpen(false)} href="/contact" className="block px-4 py-3 text-lg font-medium text-gray-700 hover:text-[#103623] hover:bg-white/50 rounded-xl">Contact Us</Link>
              <button
                onClick={() => { setIsOpen(false); setIsApplyModalOpen(true); }}
                className={`flex items-center justify-center gap-2 font-bold text-black bg-brand-yellow hover:bg-brand-yellow/90 transition-colors rounded-full mt-6 w-full ${isBorderless ? 'px-10 py-4 text-lg' : 'px-6 py-3 text-sm'}`}
              >
                Apply Now
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </nav>
        </div>
      )}

      <ApplyModal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} />
    </header>
  );
}
