import React, { useEffect } from 'react';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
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

export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  path,
  ogType = 'website',
  jsonLd,
}) => {
  useEffect(() => {
    const fullTitle = title.includes('Toronto High Service Cleaners')
      ? title
      : `${title} | Toronto High Service Cleaners`;
    document.title = fullTitle;

    const canonicalUrl =
      typeof window !== 'undefined' ? `${window.location.origin}${path}` : path;

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);

    let canonicalLink = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // Replace dynamic JSON-LD script blocks cleanly
    document.head
      .querySelectorAll('script[data-thsc-jsonld="true"]')
      .forEach((node) => node.remove());

    const organizationSchema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Toronto High Service Cleaners',
      url: typeof window !== 'undefined' ? window.location.origin : '',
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
  }, [title, description, path, ogType, jsonLd]);

  return null;
};
