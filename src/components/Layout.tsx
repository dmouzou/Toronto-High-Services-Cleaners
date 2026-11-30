import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { LOCATIONS } from '../data/locations';
import { SERVICES } from '../data/services';
import { trackEvent } from '../lib/analytics';
import { Link, useRouter } from '../lib/router';
import { BrandLogo } from './BrandLogo';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { config, setManagerOpen } = useSite();
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'services' | 'resources' | null>(null);
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const whatsappUrl = `https://wa.me/${config.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    config.whatsappPrefill
  )}`;

  const residentialServices = SERVICES.filter(
    (s) => s.category === 'Residential' && config.enabledServices[s.slug] !== false
  );
  const commercialServices = SERVICES.filter(
    (s) => s.category === 'Commercial' && config.enabledServices[s.slug] !== false
  );
  const activeLocations = LOCATIONS.filter((l) => config.enabledLocations[l.slug] !== false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#25232A] pb-16 lg:pb-0">
      {/* Slim Pink Top Contact Strip (PRD Section 3.6 & 7.1) */}
      <div className="bg-[#E85D91] text-white text-xs sm:text-[13px]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-medium">
            <MapPin className="h-3.5 w-3.5 shrink-0 opacity-90" aria-hidden="true" />
            <span>{config.serviceAreaSummary}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`tel:${config.phoneHref}`}
              onClick={() => trackEvent('phone_click', { placement: 'top_strip' })}
              className="inline-flex items-center gap-1.5 font-medium hover:underline underline-offset-4 whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">{config.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${config.email}`}
              onClick={() => trackEvent('email_click', { placement: 'top_strip' })}
              className="hidden md:inline-flex items-center gap-1.5 hover:underline underline-offset-4 whitespace-nowrap"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{config.email}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { placement: 'top_strip' })}
              className="inline-flex items-center gap-1.5 font-medium hover:underline underline-offset-4 whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main White Single-Row 3-Zone Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-[#ECE6EA] bg-white/95 backdrop-blur-sm">
        <div
          ref={navRef}
          className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8"
        >
          {/* Zone 1: Brand Logo */}
          <Link to="/" aria-label="Toronto High Service Cleaners Home" className="shrink-0">
            <BrandLogo variant="on-white" />
          </Link>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#25232A]">
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
                aria-expanded={openMenu === 'services'}
                className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  pathname.startsWith('/services') ? 'text-[#D9364F]' : 'hover:text-[#D9364F]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    openMenu === 'services' ? 'rotate-180 text-[#D9364F]' : 'text-[#77727A]'
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openMenu === 'services' && (
                <div className="absolute left-0 top-full mt-2 w-[560px] rounded-xl border border-[#ECE6EA] bg-white p-6 shadow-lg">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs font-semibold text-[#E85D91] mb-3">
                        Residential Cleaning
                      </p>
                      <ul className="space-y-2">
                        {residentialServices.map((s) => (
                          <li key={s.slug}>
                            <Link
                              to={`/services/${s.slug}`}
                              className="block text-sm text-[#25232A] hover:text-[#D9364F] transition-colors"
                            >
                              {s.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-semibold text-[#E85D91] mb-3">
                          Commercial Cleaning
                        </p>
                        <ul className="space-y-2 mb-6">
                          {commercialServices.map((s) => (
                            <li key={s.slug}>
                              <Link
                                to={`/services/${s.slug}`}
                                className="block text-sm text-[#25232A] hover:text-[#D9364F] transition-colors"
                              >
                                {s.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <p className="text-xs font-semibold text-[#E85D91] mb-3">
                          Helpful Resources
                        </p>
                        <ul className="space-y-2">
                          <li>
                            <Link
                              to="/checklists"
                              className="block text-sm text-[#25232A] hover:text-[#D9364F] transition-colors"
                            >
                              Cleaning Checklists (9)
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="/guides"
                              className="block text-sm text-[#25232A] hover:text-[#D9364F] transition-colors"
                            >
                              Cleaning Guides (3)
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <Link
                        to="/services"
                        className="mt-6 inline-flex items-center text-sm font-semibold text-[#D9364F] hover:underline underline-offset-4"
                      >
                        View all 12 services &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/pricing"
              className={`py-2 whitespace-nowrap shrink-0 transition-colors ${
                pathname === '/pricing' ? 'text-[#D9364F]' : 'hover:text-[#D9364F]'
              }`}
            >
              Pricing
            </Link>

            <Link
              to="/locations"
              className={`py-2 whitespace-nowrap shrink-0 transition-colors ${
                pathname.startsWith('/locations') ? 'text-[#D9364F]' : 'hover:text-[#D9364F]'
              }`}
            >
              Locations
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'resources' ? null : 'resources')}
                aria-expanded={openMenu === 'resources'}
                className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  ['/about', '/why-choose-us', '/how-it-works', '/reviews', '/faq'].includes(pathname)
                    ? 'text-[#D9364F]'
                    : 'hover:text-[#D9364F]'
                }`}
              >
                <span>About Us</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-150 ${
                    openMenu === 'resources' ? 'rotate-180 text-[#D9364F]' : 'text-[#77727A]'
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openMenu === 'resources' && (
                <div className="absolute left-0 top-full mt-2 w-56 rounded-xl border border-[#ECE6EA] bg-white p-3 shadow-lg">
                  <ul className="space-y-1 text-sm">
                    {[
                      { label: 'About Us', to: '/about' },
                      { label: 'Why Choose Us', to: '/why-choose-us' },
                      { label: 'How It Works', to: '/how-it-works' },
                      { label: 'Customer Reviews', to: '/reviews' },
                      { label: 'Frequently Asked Questions', to: '/faq' },
                    ].map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          className="block rounded-lg px-3 py-2 text-[#25232A] hover:bg-[#FFF3F7] hover:text-[#D9364F] transition-colors"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <Link
              to="/blog"
              className={`py-2 whitespace-nowrap shrink-0 transition-colors ${
                pathname.startsWith('/blog') ? 'text-[#D9364F]' : 'hover:text-[#D9364F]'
              }`}
            >
              Blog
            </Link>

            <Link
              to="/contact"
              className={`py-2 whitespace-nowrap shrink-0 transition-colors ${
                pathname === '/contact' ? 'text-[#D9364F]' : 'hover:text-[#D9364F]'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/book"
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#D9364F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#BD2840] transition-colors whitespace-nowrap shrink-0"
            >
              Book a Cleaning
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#ECE6EA] text-[#25232A] hover:bg-[#FFF3F7] cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#ECE6EA] bg-white px-4 py-5 sm:px-6 max-h-[80vh] overflow-y-auto">
            <nav aria-label="Mobile navigation" className="space-y-1">
              {[
                { label: 'Home', to: '/' },
                { label: 'All Services (12)', to: '/services' },
                { label: 'Pricing & Calculator', to: '/pricing' },
                { label: 'GTA Locations (13)', to: '/locations' },
                { label: 'Cleaning Checklists', to: '/checklists' },
                { label: 'Cleaning Guides', to: '/guides' },
                { label: 'How It Works', to: '/how-it-works' },
                { label: 'Why Choose Us', to: '/why-choose-us' },
                { label: 'About Us', to: '/about' },
                { label: 'Customer Reviews', to: '/reviews' },
                { label: 'Blog', to: '/blog' },
                { label: 'FAQ', to: '/faq' },
                { label: 'Contact', to: '/contact' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`block rounded-lg px-3 py-2.5 text-[15px] font-medium ${
                    pathname === item.to
                      ? 'bg-[#FFF3F7] text-[#D9364F]'
                      : 'text-[#25232A] hover:bg-[#FFF3F7]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-5 pt-4 border-t border-[#ECE6EA] space-y-3">
              <Link
                to="/book"
                className="flex w-full items-center justify-center rounded-lg bg-[#D9364F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#BD2840]"
              >
                Book a Cleaning
              </Link>
              <div className="grid grid-cols-2 gap-2.5 text-sm">
                <a
                  href={`tel:${config.phoneHref}`}
                  onClick={() => trackEvent('phone_click', { placement: 'mobile_menu' })}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-[#ECE6EA] py-2.5 font-medium text-[#25232A]"
                >
                  <Phone className="h-4 w-4 text-[#E85D91]" />
                  <span>Call Us</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { placement: 'mobile_menu' })}
                  className="flex items-center justify-center gap-1.5 rounded-lg border border-[#ECE6EA] py-2.5 font-medium text-[#25232A]"
                >
                  <MessageCircle className="h-4 w-4 text-[#E85D91]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Page Content */}
      <main className="flex-1">{children}</main>

      {/* Structured Footer (PRD Section 7.14 & 6.7) */}
      <footer className="border-t border-[#ECE6EA] bg-[#FFF3F7]/70 text-[#25232A]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand & Contact Column */}
            <div className="lg:col-span-4 space-y-4">
              <Link to="/" aria-label="Toronto High Service Cleaners">
                <BrandLogo variant="on-white" compact />
              </Link>
              <p className="text-sm leading-relaxed text-[#77727A] max-w-sm">
                {config.tagline} Residential and small commercial cleaning requests across the
                Greater Toronto Area with transparent CAD estimates and manual booking confirmation.
              </p>
              <div className="space-y-2 text-sm text-[#25232A] pt-1">
                <p>
                  <a
                    href={`tel:${config.phoneHref}`}
                    onClick={() => trackEvent('phone_click', { placement: 'footer' })}
                    className="inline-flex items-center gap-2 hover:text-[#D9364F] transition-colors tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-[#E85D91]" aria-hidden="true" />
                    <span>{config.phoneDisplay}</span>
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${config.email}`}
                    onClick={() => trackEvent('email_click', { placement: 'footer' })}
                    className="inline-flex items-center gap-2 hover:text-[#D9364F] transition-colors break-all"
                  >
                    <Mail className="h-4 w-4 text-[#E85D91] shrink-0" aria-hidden="true" />
                    <span>{config.email}</span>
                  </a>
                </p>
                <p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { placement: 'footer' })}
                    className="inline-flex items-center gap-2 hover:text-[#D9364F] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-[#E85D91]" aria-hidden="true" />
                    <span>Message us on WhatsApp</span>
                  </a>
                </p>
                <p className="text-xs text-[#77727A] pt-1">{config.businessHours}</p>
              </div>
            </div>

            {/* Services Column */}
            <div className="lg:col-span-3">
              <h2 className="font-sans text-sm font-semibold text-[#25232A] mb-4">
                Cleaning Services
              </h2>
              <ul className="grid grid-cols-1 gap-2 text-sm text-[#77727A]">
                {SERVICES.filter((s) => config.enabledServices[s.slug] !== false)
                  .slice(0, 8)
                  .map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={`/services/${s.slug}`}
                        className="hover:text-[#D9364F] transition-colors"
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                <li>
                  <Link
                    to="/services"
                    className="font-medium text-[#D9364F] hover:underline underline-offset-4"
                  >
                    View all 12 services &rarr;
                  </Link>
                </li>
              </ul>
            </div>

            {/* GTA Locations Column */}
            <div className="lg:col-span-3">
              <h2 className="font-sans text-sm font-semibold text-[#25232A] mb-4">
                Areas We Serve
              </h2>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#77727A]">
                {activeLocations.slice(0, 10).map((loc) => (
                  <li key={loc.slug}>
                    <Link
                      to={`/locations/${loc.slug}`}
                      className="hover:text-[#D9364F] transition-colors"
                    >
                      {loc.name}
                    </Link>
                  </li>
                ))}
                <li className="col-span-2 pt-1">
                  <Link
                    to="/locations"
                    className="font-medium text-[#D9364F] hover:underline underline-offset-4"
                  >
                    All {activeLocations.length} GTA locations &rarr;
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company, Resources & Legal Column */}
            <div className="lg:col-span-2">
              <h2 className="font-sans text-sm font-semibold text-[#25232A] mb-4">
                Resources &amp; Legal
              </h2>
              <ul className="space-y-2 text-sm text-[#77727A]">
                <li>
                  <Link to="/pricing" className="hover:text-[#D9364F] transition-colors">
                    Pricing Calculator
                  </Link>
                </li>
                <li>
                  <Link to="/checklists" className="hover:text-[#D9364F] transition-colors">
                    Cleaning Checklists
                  </Link>
                </li>
                <li>
                  <Link to="/guides" className="hover:text-[#D9364F] transition-colors">
                    Cleaning Guides
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-[#D9364F] transition-colors">
                    Cleaning Blog
                  </Link>
                </li>
                <li>
                  <Link to="/reviews" className="hover:text-[#D9364F] transition-colors">
                    Reviews
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-[#D9364F] transition-colors">
                    FAQs
                  </Link>
                </li>
                <li className="pt-2 border-t border-[#ECE6EA]">
                  <Link to="/privacy-policy" className="hover:text-[#D9364F] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms-and-conditions"
                    className="hover:text-[#D9364F] transition-colors"
                  >
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    to="/cancellation-policy"
                    className="hover:text-[#D9364F] transition-colors"
                  >
                    Cancellation Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/satisfaction-guarantee"
                    className="hover:text-[#D9364F] transition-colors"
                  >
                    Satisfaction Guarantee
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-[#ECE6EA] pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-[#77727A]">
            <p>
              &copy; {new Date().getFullYear()} {config.businessName}. Greater Toronto Area, Ontario,
              Canada. All prices shown in CAD are indicative estimates subject to confirmation.
            </p>
            <button
              type="button"
              onClick={() => setManagerOpen(true)}
              className="inline-flex items-center gap-1.5 self-start sm:self-auto font-medium text-[#25232A] hover:text-[#D9364F] transition-colors cursor-pointer whitespace-nowrap"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#E85D91]" aria-hidden="true" />
              <span>Site Manager</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Compact Mobile Sticky Quick Action Bar (<= 54px height, <= 15% mobile cap) */}
      <div className="fixed bottom-0 inset-x-0 z-30 lg:hidden border-t border-[#ECE6EA] bg-white/95 backdrop-blur-sm px-3 py-2">
        <div className="mx-auto grid max-w-lg grid-cols-3 gap-2">
          <a
            href={`tel:${config.phoneHref}`}
            onClick={() => trackEvent('phone_click', { placement: 'mobile_sticky' })}
            className="flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#ECE6EA] text-xs font-semibold text-[#25232A] whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5 text-[#E85D91]" aria-hidden="true" />
            <span>Call</span>
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { placement: 'mobile_sticky' })}
            className="flex h-10 items-center justify-center gap-1.5 rounded-lg border border-[#ECE6EA] text-xs font-semibold text-[#25232A] whitespace-nowrap"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#E85D91]" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <Link
            to="/book"
            className="flex h-10 items-center justify-center rounded-lg bg-[#D9364F] text-xs font-semibold text-white whitespace-nowrap"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};
