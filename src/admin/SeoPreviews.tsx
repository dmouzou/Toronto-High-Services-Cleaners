import React, { useEffect, useState } from 'react';
import { ImageOff, Monitor, MoreVertical, Smartphone } from 'lucide-react';
import { BrandMark } from '../components/BrandLogo';
import type { SiteSeoConfig } from '../data/siteConfig';

interface SeoPreviewsProps {
  seo: SiteSeoConfig;
  businessName: string;
  canonicalUrl?: string;
  previewTitle?: string;
  previewDescription?: string;
  previewPathLabel?: string;
}

type SearchViewport = 'desktop' | 'mobile';
type SocialPlatform = 'opengraph' | 'twitter' | 'facebook';

function truncatePreview(text: string, maxChars: number): { value: string; truncated: boolean } {
  const clean = text.trim();
  if (clean.length <= maxChars) {
    return { value: clean, truncated: false };
  }
  const sliced = clean.slice(0, maxChars).replace(/\s+\S*$/, '').trim();
  return { value: `${sliced || clean.slice(0, maxChars)}…`, truncated: true };
}

function isSafeImageSrc(src: string): boolean {
  const trimmed = src.trim();
  return (
    /^https?:\/\//i.test(trimmed) ||
    (trimmed.startsWith('/') && !trimmed.startsWith('//'))
  );
}

function parsePreviewUrl(rawCanonical: string): { displayUrl: string; domain: string } {
  const fallbackDomain = 'torontohighservicecleaners.ca';
  const trimmed = rawCanonical.trim();
  if (!trimmed) {
    return { displayUrl: `https://${fallbackDomain}`, domain: fallbackDomain };
  }
  try {
    const parsed = new URL(trimmed);
    const cleanHost = parsed.host.replace(/^www\./i, '') || fallbackDomain;
    const segments = parsed.pathname.split('/').filter(Boolean);
    const breadcrumb =
      segments.length > 0
        ? `${parsed.origin} › ${segments.join(' › ')}`
        : parsed.origin;
    return { displayUrl: breadcrumb, domain: cleanHost };
  } catch {
    return { displayUrl: `https://${fallbackDomain}`, domain: fallbackDomain };
  }
}

export const SeoPreviews: React.FC<SeoPreviewsProps> = ({
  seo,
  businessName,
  canonicalUrl,
  previewTitle,
  previewDescription,
  previewPathLabel,
}) => {
  const [searchViewport, setSearchViewport] = useState<SearchViewport>('desktop');
  const [socialPlatform, setSocialPlatform] = useState<SocialPlatform>('opengraph');
  const [imageError, setImageError] = useState(false);

  const safeImageUrl = isSafeImageSrc(seo.ogImage) ? seo.ogImage.trim() : '';

  useEffect(() => {
    setImageError(false);
  }, [safeImageUrl]);

  const rawTitle = (previewTitle && previewTitle.trim()) || seo.siteTitle.trim() || businessName;
  const effectiveDescription =
    (previewDescription && previewDescription.trim()) || seo.metaDescription.trim();
  const rawDescription =
    effectiveDescription ||
    'Add a meta description to preview how your listing will appear in Google search results.';
  const siteName = seo.ogSiteName.trim() || businessName;
  const { displayUrl, domain } = parsePreviewUrl(
    canonicalUrl || seo.pageCanonicals?.['/'] || seo.canonicalBaseUrl || ''
  );

  // Google Search length ceilings by viewport
  const titleMax = searchViewport === 'desktop' ? 60 : 54;
  const descMax = searchViewport === 'desktop' ? 160 : 120;
  const googleTitle = truncatePreview(rawTitle, titleMax);
  const googleDesc = truncatePreview(rawDescription, descMax);

  // Social card resolved fields
  const socialTitle =
    (previewTitle && previewTitle.trim()) || seo.ogTitle.trim() || rawTitle;
  const socialDescription =
    (previewDescription && previewDescription.trim()) || seo.ogDescription.trim() || rawDescription;
  const isCompactSummary = seo.twitterCard === 'summary';

  const hasValidImage = Boolean(safeImageUrl) && !imageError;

  return (
    <div className="space-y-6">
      {/* 1. REAL-TIME GOOGLE SEARCH PREVIEW */}
      <div className="rounded-xl border border-[#ECE6EA] bg-[#FAF8F9] p-4 sm:p-5 space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-sm font-semibold text-[#25232A]">
              Google Search Preview
            </h3>
            <p className="text-[11px] text-[#77727A]">
              {previewPathLabel ? `Previewing: ${previewPathLabel}` : 'Live SERP snippet simulation'}
            </p>
          </div>
          <div
            role="group"
            aria-label="Google Search preview viewport"
            className="inline-flex rounded-lg border border-[#ECE6EA] bg-white p-0.5"
          >
            <button
              type="button"
              onClick={() => setSearchViewport('desktop')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                searchViewport === 'desktop'
                  ? 'bg-[#FFF3F7] text-[#D9364F]'
                  : 'text-[#77727A] hover:text-[#25232A]'
              }`}
            >
              <Monitor className="h-3 w-3" aria-hidden="true" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setSearchViewport('mobile')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                searchViewport === 'mobile'
                  ? 'bg-[#FFF3F7] text-[#D9364F]'
                  : 'text-[#77727A] hover:text-[#25232A]'
              }`}
            >
              <Smartphone className="h-3 w-3" aria-hidden="true" />
              <span>Mobile</span>
            </button>
          </div>
        </div>

        {/* Authentic Google SERP Card */}
        <div
          className={`rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all ${
            searchViewport === 'mobile' ? 'max-w-[360px] mx-auto' : 'w-full'
          }`}
        >
          {/* Site Identity & Breadcrumb Row */}
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#ECE6EA] bg-[#FFF3F7]">
                <BrandMark size={18} />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="text-[13px] font-medium text-[#202124] truncate">{siteName}</p>
                <p className="text-[11px] text-[#4D5156] truncate">
                  {displayUrl}
                </p>
              </div>
            </div>
            <MoreVertical className="h-4 w-4 shrink-0 text-[#70757A]" aria-hidden="true" />
          </div>

          {/* SERP Title Link */}
          <p
            className={`font-normal text-[#1A0DAB] leading-[1.3] break-words ${
              searchViewport === 'mobile' ? 'text-[17px]' : 'text-[19px]'
            }`}
          >
            {googleTitle.value}
          </p>

          {/* SERP Meta Description */}
          <p className="mt-1 text-[13px] leading-[1.55] text-[#4D5156] break-words">
            {googleDesc.value}
          </p>
        </div>

        {/* Concise Character & Truncation Status */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] tabular-nums text-[#77727A]">
          <span>
            Title: <strong className="text-[#25232A]">{rawTitle.length}</strong> chars{' '}
            {googleTitle.truncated ? (
              <span className="text-[#D9364F]">&middot; Truncated on {searchViewport}</span>
            ) : rawTitle.length >= 30 ? (
              <span className="text-emerald-700">&middot; Fits cleanly</span>
            ) : (
              <span>&middot; Short</span>
            )}
          </span>
          <span>
            Description: <strong className="text-[#25232A]">{effectiveDescription.length}</strong>{' '}
            chars{' '}
            {googleDesc.truncated ? (
              <span className="text-[#D9364F]">&middot; Truncated on {searchViewport}</span>
            ) : effectiveDescription.length >= 120 ? (
              <span className="text-emerald-700">&middot; Optimal</span>
            ) : (
              <span>&middot; Short</span>
            )}
          </span>
        </div>
      </div>

      {/* 2. REAL-TIME SOCIAL CARD PREVIEW */}
      <div className="rounded-xl border border-[#ECE6EA] bg-[#FAF8F9] p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-sm font-semibold text-[#25232A]">
              Social Card Preview
            </h3>
            <p className="text-[11px] text-[#77727A]">
              {seo.ogType} &middot; {seo.twitterCard}
            </p>
          </div>
          <div
            role="group"
            aria-label="Social platform preview style"
            className="inline-flex rounded-lg border border-[#ECE6EA] bg-white p-0.5"
          >
            {(
              [
                { id: 'opengraph', label: 'LinkedIn / OG' },
                { id: 'twitter', label: 'X / Twitter' },
                { id: 'facebook', label: 'Facebook' },
              ] as const
            ).map((platform) => (
              <button
                key={platform.id}
                type="button"
                onClick={() => setSocialPlatform(platform.id)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                  socialPlatform === platform.id
                    ? 'bg-[#FFF3F7] text-[#D9364F]'
                    : 'text-[#77727A] hover:text-[#25232A]'
                }`}
              >
                {platform.label}
              </button>
            ))}
          </div>
        </div>

        {/* Platform-Accurate Card Rendering */}
        {socialPlatform === 'twitter' ? (
          isCompactSummary ? (
            /* X / Twitter Compact Summary Card (summary) */
            <div className="overflow-hidden rounded-2xl border border-[#CFD9DE] bg-white flex items-stretch">
              <div className="w-28 sm:w-32 shrink-0 border-r border-[#CFD9DE] bg-[#F7F9F9] flex items-center justify-center overflow-hidden">
                {hasValidImage ? (
                  <img
                    src={safeImageUrl}
                    alt="Social share card preview"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ImageOff className="h-5 w-5 text-[#77727A]" aria-hidden="true" />
                )}
              </div>
              <div className="p-3.5 min-w-0 flex flex-col justify-center space-y-0.5">
                <p className="text-[12px] text-[#536471] truncate">{domain}</p>
                <p className="text-[14px] font-semibold text-[#0F1419] leading-snug line-clamp-2">
                  {socialTitle}
                </p>
                <p className="text-[12px] text-[#536471] leading-snug line-clamp-2">
                  {socialDescription}
                </p>
              </div>
            </div>
          ) : (
            /* X / Twitter Large Image Card (summary_large_image) */
            <div className="space-y-1.5">
              <div className="relative overflow-hidden rounded-2xl border border-[#CFD9DE] bg-[#F7F9F9] aspect-[1.91/1]">
                {hasValidImage ? (
                  <img
                    src={safeImageUrl}
                    alt="X social share preview"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-xs text-[#77727A]">
                    <ImageOff className="h-5 w-5" aria-hidden="true" />
                    <span>Select or enter an og:image above</span>
                  </div>
                )}
                <div className="absolute inset-x-3 bottom-3">
                  <span className="inline-block max-w-full rounded bg-black/75 px-2 py-0.5 text-[12px] font-medium text-white truncate">
                    {socialTitle}
                  </span>
                </div>
              </div>
              <p className="text-[12px] text-[#536471] px-1">From {domain}</p>
            </div>
          )
        ) : socialPlatform === 'facebook' ? (
          /* Facebook Feed Link Card */
          <div className="overflow-hidden rounded-lg border border-[#DADDE1] bg-[#F0F2F5]">
            <div className="aspect-[1.91/1] w-full overflow-hidden border-b border-[#DADDE1] bg-[#E4E6EB] flex items-center justify-center">
              {hasValidImage ? (
                <img
                  src={safeImageUrl}
                  alt="Facebook link preview"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-1.5 text-xs text-[#65676B]">
                  <ImageOff className="h-5 w-5" aria-hidden="true" />
                  <span>No social image selected</span>
                </div>
              )}
            </div>
            <div className="px-3.5 py-2.5 space-y-0.5">
              <p className="text-[11px] uppercase tracking-wide text-[#65676B] truncate">
                {domain}
              </p>
              <p className="text-[15px] font-semibold text-[#050505] leading-snug line-clamp-2">
                {socialTitle}
              </p>
              <p className="text-[13px] text-[#65676B] line-clamp-1">{socialDescription}</p>
            </div>
          </div>
        ) : (
          /* LinkedIn / Standard OpenGraph Card */
          <div className="overflow-hidden rounded-xl border border-[#DCE0E5] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div className="aspect-[1.91/1] w-full overflow-hidden border-b border-[#DCE0E5] bg-[#FFF3F7] flex items-center justify-center">
              {hasValidImage ? (
                <img
                  src={safeImageUrl}
                  alt="OpenGraph share card preview"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-1.5 text-xs text-[#77727A]">
                  <ImageOff className="h-5 w-5" aria-hidden="true" />
                  <span>No social image selected</span>
                </div>
              )}
            </div>
            <div className="bg-[#F8F9FA] px-4 py-3 space-y-1">
              <p className="text-[11px] font-medium text-[#666666] truncate">
                {siteName} &middot; {domain}
              </p>
              <p className="text-[14px] font-semibold text-[#191919] leading-snug line-clamp-2">
                {socialTitle}
              </p>
              <p className="text-[12px] text-[#5E5E5E] leading-relaxed line-clamp-2">
                {socialDescription}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
