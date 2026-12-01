import React, { useEffect } from 'react';
import { useSite } from '../context/SiteContext';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  canonicalUrl?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function removeMeta(attr: 'name' | 'property', key: string) {
  const tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (tag) tag.remove();
}

function normalizeOrigin(originCandidate: string): string {
  const trimmed = originCandidate.trim().replace(/\/+$/, '');
  if (/^https?:\/\/[^/\s]+$/i.test(trimmed)) {
    return trimmed;
  }
  return '';
}

function resolveSafeUrl(urlOrPath: string, fallbackBase: string): string {
  const trimmed = urlOrPath.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return fallbackBase ? `${fallbackBase}${trimmed}` : trimmed;
  }
  return '';
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  path,
  canonicalUrl: explicitCanonical,
  ogType,
  ogImage,
  jsonLd,
}) => {
  const { config } = useSite();
  const seo = config.seo;

  useEffect(() => {
    const isHome = path === '/';
    const suffix = seo.titleSuffix.trim() || config.businessName;
    const customMeta = seo.pageMetaOverrides?.[path];
    const customTitle = customMeta?.title?.trim() || '';
    const customDescription = customMeta?.description?.trim() || '';

    const resolvedTitle = customTitle
      ? customTitle
      : isHome
        ? seo.siteTitle.trim() || title
        : title.includes(suffix)
          ? title
          : `${title} | ${suffix}`;

    const resolvedDescription = customDescription
      ? customDescription
      : isHome
        ? seo.metaDescription.trim() || description
        : description || seo.metaDescription.trim();

    const resolvedOgTitle = customTitle
      ? customTitle
      : isHome
        ? seo.ogTitle.trim() || resolvedTitle
        : resolvedTitle;

    const resolvedOgDescription = customDescription
      ? customDescription
      : isHome
        ? seo.ogDescription.trim() || resolvedDescription
        : resolvedDescription;

    const resolvedOgType = ogType || seo.ogType || 'website';
    const resolvedOgSiteName = seo.ogSiteName.trim() || config.businessName;
    const windowOrigin = typeof window !== 'undefined' ? window.location.origin : '';
    const canonicalOrigin = normalizeOrigin(seo.canonicalBaseUrl || '') || windowOrigin;
    const resolvedOgImage = resolveSafeUrl(ogImage || seo.ogImage || '', windowOrigin);
    const resolvedTwitterCard = seo.twitterCard || 'summary_large_image';

    // Priority: 1. Per-page override in Site Manager SEO config (covers core pages, /blog/*, /locations/*)
    //           2. Explicit canonicalUrl prop (e.g. from article metadata)
    //           3. Default canonical origin + current route path
    const pageOverride = seo.pageCanonicals?.[path]?.trim() || '';
    const defaultCanonical = canonicalOrigin ? `${canonicalOrigin}${path}` : path;
    const resolvedCanonical =
      resolveSafeUrl(pageOverride, canonicalOrigin) ||
      resolveSafeUrl(explicitCanonical || '', canonicalOrigin) ||
      defaultCanonical;

    document.title = resolvedTitle;

    upsertMeta('name', 'description', resolvedDescription);

    const keywordsList = Array.isArray(seo.metaKeywords)
      ? seo.metaKeywords.map((k) => k.trim()).filter(Boolean)
      : [];
    if (keywordsList.length > 0) {
      upsertMeta('name', 'keywords', keywordsList.join(', '));
    } else {
      removeMeta('name', 'keywords');
    }

    upsertMeta('property', 'og:title', resolvedOgTitle);
    upsertMeta('property', 'og:description', resolvedOgDescription);
    upsertMeta('property', 'og:type', resolvedOgType);
    upsertMeta('property', 'og:url', resolvedCanonical);
    upsertMeta('property', 'og:site_name', resolvedOgSiteName);
    if (resolvedOgImage) {
      upsertMeta('property', 'og:image', resolvedOgImage);
      upsertMeta('name', 'twitter:image', resolvedOgImage);
    }
    upsertMeta('name', 'twitter:card', resolvedTwitterCard);
    upsertMeta('name', 'twitter:title', resolvedOgTitle);
    upsertMeta('name', 'twitter:description', resolvedOgDescription);

    let canonicalLink = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', resolvedCanonical);

    // Replace dynamic JSON-LD script blocks cleanly
    document.head
      .querySelectorAll('script[data-thsc-jsonld="true"]')
      .forEach((node) => node.remove());

    const organizationSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: config.businessName,
      url: canonicalOrigin || windowOrigin,
      areaServed: {
        '@type': 'AdministrativeArea',
        name: 'Greater Toronto Area, Ontario, Canada',
      },
    };

    const blocks: Record<string, unknown>[] = [organizationSchema];
    if (jsonLd) {
      if (Array.isArray(jsonLd)) {
        blocks.push(...jsonLd);
      } else {
        blocks.push(jsonLd);
      }
    }

    blocks.forEach((schemaObj) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-thsc-jsonld', 'true');
      script.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    });
  }, [title, description, path, explicitCanonical, ogType, ogImage, jsonLd, config.businessName, seo]);

  return null;
};
