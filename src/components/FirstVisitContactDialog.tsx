import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useSite } from '../context/SiteContext';
import { computeReviewMetrics } from '../data/siteConfig';
import { trackEvent } from '../lib/analytics';
import { Link, useRouter } from '../lib/router';
import { BrandMark } from './BrandLogo';

const FIRST_VISIT_STORAGE_KEY = 'thsc_first_visit_contact_prompt_v1';
const PROMPT_DELAY_MS = 15_000;

const WHY_CHOOSE_POINTS = [
  {
    title: 'Clear CAD Flat-Rate Estimates',
    detail: 'Preview indicative rates upfront online with zero surprise add-ons or hidden fees.',
  },
  {
    title: 'Supplies & Equipment Included',
    detail: 'Cleaners arrive equipped with standard solutions, microfibre cloths, and tools.',
  },
  {
    title: 'Room-by-Room Checklists',
    detail: 'Standard tasks and optional extras are clearly defined before your visit begins.',
  },
  {
    title: 'Human Quote Confirmation',
    detail: 'Every request is confirmed directly by our local GTA team with no upfront card charge.',
  },
];

export const FirstVisitContactDialog: React.FC = () => {
  const { config } = useSite();
  const { pathname } = useRouter();
  const [open, setOpen] = useState(false);

  const metrics = useMemo(
    () => computeReviewMetrics(config.reviews, config.serviceQualityScore),
    [config.reviews, config.serviceQualityScore]
  );

  // If visitor navigates directly to /contact or /book before 15s, mark seen so we don't interrupt
  useEffect(() => {
    if (pathname === '/contact' || pathname === '/book') {
      try {
        window.localStorage.setItem(FIRST_VISIT_STORAGE_KEY, '1');
      } catch {
        // Ignore storage errors
      }
      setOpen(false);
    }
  }, [pathname]);

  // Trigger once after 15 seconds on first-ever visit
  useEffect(() => {
    if (pathname === '/contact' || pathname === '/book') return;

    let alreadySeen = false;
    try {
      alreadySeen = Boolean(window.localStorage.getItem(FIRST_VISIT_STORAGE_KEY));
    } catch {
      alreadySeen = false;
    }

    if (alreadySeen) return;

    const timer = window.setTimeout(() => {
      try {
        if (window.localStorage.getItem(FIRST_VISIT_STORAGE_KEY)) return;
        window.localStorage.setItem(FIRST_VISIT_STORAGE_KEY, '1');
      } catch {
        // Ignore storage errors
      }
      setOpen(true);
      trackEvent('first_visit_contact_dialog_shown', { path: window.location.pathname });
    }, PROMPT_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  // Escape key closes modal
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const dismiss = () => {
    setOpen(false);
    trackEvent('first_visit_contact_dialog_dismissed');
  };

  const whatsappHref = `https://wa.me/${config.whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(
    config.whatsappPrefill
  )}`;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="first-visit-contact-title"
          aria-describedby="first-visit-contact-desc"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={dismiss}
            className="fixed inset-0 bg-[#1B1922]/60 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Dialog Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-[#ECE6EA] bg-white shadow-2xl"
          >
            {/* Architectural Dark + Crimson Header Strip */}
            <div className="relative bg-[#1B1922] px-6 py-5 sm:px-7 sm:py-6 text-white">
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#D9364F] via-[#E85D91] to-[#D9364F]"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={dismiss}
                aria-label="Close contact dialog"
                className="absolute right-4 top-4 rounded-lg p-1.5 text-white/75 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="flex items-start gap-3.5 pr-8">
                <BrandMark variant="on-pink" size={40} />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F59DBB]">
                    Toronto &amp; GTA Cleaning Team
                  </p>
                  <h2
                    id="first-visit-contact-title"
                    className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight leading-snug text-white"
                  >
                    Have questions or ready for a spotless home?
                  </h2>
                </div>
              </div>

              {/* Compact Trust Metrics Bar (No review counts, no sources) */}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-3.5 text-xs text-white/90">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Star className="h-3.5 w-3.5 fill-[#E85D91] text-[#E85D91]" aria-hidden="true" />
                  <span className="tabular-nums">{metrics.averageRating} / 5.0 Rating</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#E85D91]" aria-hidden="true" />
                  <span className="tabular-nums">
                    {config.satisfiedClientsCount.toLocaleString()}+ Satisfied Clients
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Sparkles className="h-3.5 w-3.5 text-[#E85D91]" aria-hidden="true" />
                  <span className="tabular-nums">
                    {metrics.averageServiceQuality}/100 Service Quality
                  </span>
                </span>
              </div>
            </div>

            {/* Body: Why Choose Us + Direct Contact Options */}
            <div className="px-6 py-5 sm:px-7 sm:py-6 space-y-5">
              <p id="first-visit-contact-desc" className="text-sm leading-relaxed text-[#77727A]">
                Reach out to our Toronto coordinators for a tailored estimate, scope advice, or
                availability check across 13 GTA cities.
              </p>

              {/* Why Choose Us Grid */}
              <div className="rounded-xl border border-[#F2D5E0] bg-[#FFF3F7]/75 p-4 sm:p-5">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#D9364F] mb-3">
                  Why Choose Toronto High Service Cleaners
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {WHY_CHOOSE_POINTS.map((point) => (
                    <div key={point.title} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#D9364F] text-white">
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-[#25232A]">{point.title}</p>
                        <p className="mt-0.5 text-[11.5px] leading-relaxed text-[#77727A]">
                          {point.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Primary CTA Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  to="/contact"
                  onClick={() => {
                    trackEvent('first_visit_contact_dialog_cta', { target: 'contact' });
                    setOpen(false);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D9364F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#BD2840] transition-colors"
                >
                  <span>Contact Our Team</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/book"
                  onClick={() => {
                    trackEvent('first_visit_contact_dialog_cta', { target: 'book' });
                    setOpen(false);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#ECE6EA] bg-white px-5 py-3 text-sm font-semibold text-[#25232A] hover:border-[#E85D91] hover:text-[#D9364F] transition-colors"
                >
                  <span>Request Free Estimate</span>
                </Link>
              </div>

              {/* Quick Direct Channels + Dismiss */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ECE6EA] pt-4 text-xs">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`tel:${config.phoneHref}`}
                    onClick={() =>
                      trackEvent('first_visit_contact_dialog_cta', { target: 'phone' })
                    }
                    className="inline-flex items-center gap-1.5 font-semibold text-[#25232A] hover:text-[#D9364F]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#E85D91]" aria-hidden="true" />
                    <span className="tabular-nums">{config.phoneDisplay}</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent('first_visit_contact_dialog_cta', { target: 'whatsapp' })
                    }
                    className="inline-flex items-center gap-1.5 font-semibold text-[#25232A] hover:text-[#D9364F]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#E85D91]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={dismiss}
                  className="font-medium text-[#77727A] hover:text-[#25232A] underline underline-offset-4 cursor-pointer"
                >
                  Not now, continue browsing
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
