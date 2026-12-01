import React, { useEffect, useState } from 'react';
import { Cookie, ShieldCheck, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { Link } from '../lib/router';

export const COOKIE_CONSENT_KEY = 'thsc_cookie_consent_v1';

export interface CookiePreferences {
  essential: true;
  analytics: boolean;
  updatedAt: string;
}

export function readCookieConsent(): CookiePreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    if (typeof parsed.analytics === 'boolean') {
      return {
        essential: true,
        analytics: parsed.analytics,
        updatedAt: parsed.updatedAt || new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export const CookieConsent: React.FC = () => {
  const { isCookieSettingsOpen, setCookieSettingsOpen } = useSite();
  const [saved, setSaved] = useState<CookiePreferences | null>(() => readCookieConsent());
  const [analyticsDraft, setAnalyticsDraft] = useState<boolean>(() => saved?.analytics ?? false);

  useEffect(() => {
    if (isCookieSettingsOpen) {
      setAnalyticsDraft(saved?.analytics ?? false);
    }
  }, [isCookieSettingsOpen, saved]);

  const persistChoice = (analytics: boolean) => {
    const next: CookiePreferences = {
      essential: true,
      analytics,
      updatedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors gracefully
    }
    setSaved(next);
    setAnalyticsDraft(analytics);
    setCookieSettingsOpen(false);
  };

  const showBanner = saved === null && !isCookieSettingsOpen;

  return (
    <>
      {/* Non-intrusive bottom cookie banner */}
      {showBanner && (
        <aside
          aria-label="Cookie consent notice"
          className="fixed bottom-16 lg:bottom-5 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-lg z-40 rounded-2xl border border-[#F2D5E0] bg-white p-5 shadow-xl"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF3F7] text-[#E85D91]">
              <Cookie className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-base font-semibold text-[#25232A]">
                Your privacy &amp; cookie preferences
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#77727A]">
                We use essential storage so the CAD pricing calculator and booking request form work
                reliably, plus optional analytics cookies to understand which Toronto services and
                guides are most useful. Read our{' '}
                <Link
                  to="/privacy-policy"
                  className="font-semibold text-[#D9364F] underline underline-offset-2"
                >
                  Privacy Policy
                </Link>
                .
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => persistChoice(true)}
                  className="rounded-lg bg-[#D9364F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#BD2840] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Accept All
                </button>
                <button
                  type="button"
                  onClick={() => persistChoice(false)}
                  className="rounded-lg border border-[#ECE6EA] bg-white px-4 py-2 text-xs font-semibold text-[#25232A] hover:border-[#E85D91] hover:bg-[#FFF3F7] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Essential Only
                </button>
                <button
                  type="button"
                  onClick={() => setCookieSettingsOpen(true)}
                  className="px-2.5 py-2 text-xs font-semibold text-[#77727A] hover:text-[#D9364F] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Customize
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Cookie Preferences Modal */}
      {isCookieSettingsOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#25232A]/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Cookie Preferences"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#ECE6EA] bg-white p-6 sm:p-7 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#ECE6EA] pb-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-5 w-5 text-[#E85D91]" aria-hidden="true" />
                <h2 className="font-display text-xl font-semibold text-[#25232A]">
                  Cookie Preferences
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCookieSettingsOpen(false)}
                aria-label="Close cookie preferences"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#ECE6EA] text-[#25232A] hover:bg-[#FFF3F7] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <p className="text-sm leading-relaxed text-[#77727A]">
                Manage how Toronto High Service Cleaners stores preferences and measures site
                activity in alignment with Canadian privacy standards (PIPEDA).
              </p>

              <div className="rounded-xl border border-[#ECE6EA] bg-[#FFF3F7]/50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-[#25232A]">
                    Essential Cookies &amp; Storage
                  </span>
                  <span className="text-xs font-semibold text-[#D9364F]">Always Active</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#77727A]">
                  Required to carry your calculator selections into the booking request form,
                  preserve form inputs safely, and remember your cookie consent choice.
                </p>
              </div>

              <label className="flex items-start justify-between gap-4 rounded-xl border border-[#ECE6EA] p-4 cursor-pointer">
                <div>
                  <span className="block text-sm font-semibold text-[#25232A]">
                    Analytics &amp; Performance Cookies
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-[#77727A]">
                    Helps us see which GTA locations, pricing options, checklists, and blog articles
                    visitors use most so we can improve the site. Never used to sell personal data.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsDraft}
                  onChange={(e) => setAnalyticsDraft(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[#D9364F]"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-[#ECE6EA] pt-4">
              <button
                type="button"
                onClick={() => persistChoice(false)}
                className="rounded-lg border border-[#ECE6EA] px-4 py-2.5 text-xs font-semibold text-[#25232A] hover:bg-[#FFF3F7] cursor-pointer"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => persistChoice(analyticsDraft)}
                className="rounded-lg border border-[#E85D91] bg-[#FFF3F7] px-4 py-2.5 text-xs font-semibold text-[#D9364F] hover:bg-[#FCE6EE] cursor-pointer"
              >
                Save Preferences
              </button>
              <button
                type="button"
                onClick={() => persistChoice(true)}
                className="rounded-lg bg-[#D9364F] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#BD2840] cursor-pointer"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
