import { LOCATIONS } from '../data/locations';
import type { SiteConfig } from '../data/siteConfig';

export interface SeoCsvParsedRow {
  rowNumber: number;
  rawIdentifier: string;
  matchedPath: string | null;
  pageType: 'blog' | 'location' | null;
  pageLabel: string;
  metaTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  hasMetaTitleColumn: boolean;
  hasMetaDescriptionColumn: boolean;
  hasCanonicalColumn: boolean;
  status: 'ready' | 'warning' | 'error';
  messages: string[];
}

export interface SeoCsvParseResult {
  rows: SeoCsvParsedRow[];
  totalRows: number;
  readyCount: number;
  warningCount: number;
  errorCount: number;
  fatalError?: string;
}

/**
 * RFC-4180 compliant CSV parser supporting quoted fields, embedded commas,
 * escaped double quotes (""), and CRLF/LF line breaks.
 */
export function parseCsvMatrix(rawText: string): string[][] {
  const text = rawText.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          currentField += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        currentField += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        currentRow.push(currentField);
        currentField = '';
      } else if (ch === '\r') {
        if (text[i + 1] === '\n') i++;
        currentRow.push(currentField);
        rows.push(currentRow);
        currentRow = [];
        currentField = '';
      } else if (ch === '\n') {
        currentRow.push(currentField);
        rows.push(currentRow);
        currentRow = [];
        currentField = '';
      } else {
        currentField += ch;
      }
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField);
    rows.push(currentRow);
  }

  // Drop trailing completely empty rows
  return rows.filter((row) => row.some((cell) => cell.trim() !== ''));
}

function normalizeHeader(header: string): string {
  return header
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, '_')
    .replace(/[^a-z0-9_]/g, '');
}

export function isValidCanonicalValue(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (/\s/.test(trimmed)) return false;
  if (/^https?:\/\/[^/\s]+/i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      return Boolean(parsed.hostname && parsed.hostname.includes('.'));
    } catch {
      return false;
    }
  }
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  return false;
}

function extractPathCandidate(rawValue: string): string {
  const trimmed = rawValue.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      return parsed.pathname.replace(/\/+$/, '') || '/';
    } catch {
      return trimmed;
    }
  }
  return trimmed.replace(/\/+$/, '');
}

/**
 * Parses uploaded CSV text and maps rows to existing blog (/blog/:slug)
 * and location (/locations/:slug) pages.
 */
export function parseSeoBulkCsv(csvText: string, config: SiteConfig): SeoCsvParseResult {
  const matrix = parseCsvMatrix(csvText);
  if (matrix.length < 2) {
    return {
      rows: [],
      totalRows: 0,
      readyCount: 0,
      warningCount: 0,
      errorCount: 0,
      fatalError:
        'CSV must include a header row and at least one data row (e.g. path,meta_title,meta_description,canonical_url).',
    };
  }

  const headers = matrix[0].map(normalizeHeader);

  const findCol = (aliases: string[]): number => {
    for (const alias of aliases) {
      const idx = headers.indexOf(alias);
      if (idx !== -1) return idx;
    }
    return -1;
  };

  const pathIdx = findCol(['path', 'url', 'route', 'page', 'page_path']);
  const typeIdx = findCol(['type', 'page_type', 'scope', 'section']);
  const slugIdx = findCol(['slug', 'page_slug']);
  const titleIdx = findCol(['meta_title', 'title', 'seo_title', 'page_title']);
  const descIdx = findCol(['meta_description', 'description', 'seo_description', 'meta_desc']);
  const canonicalIdx = findCol(['canonical_url', 'canonical', 'canonical_link']);

  if (pathIdx === -1 && slugIdx === -1) {
    return {
      rows: [],
      totalRows: 0,
      readyCount: 0,
      warningCount: 0,
      errorCount: 0,
      fatalError:
        'Missing page identifier column. Include a "path" (e.g. /blog/slug or /locations/slug) or "slug" column.',
    };
  }

  if (titleIdx === -1 && descIdx === -1 && canonicalIdx === -1) {
    return {
      rows: [],
      totalRows: 0,
      readyCount: 0,
      warningCount: 0,
      errorCount: 0,
      fatalError:
        'No SEO columns detected. Include at least one of: meta_title, meta_description, or canonical_url.',
    };
  }

  // Build lookup tables for all existing blog articles and location pages
  const blogByPath = new Map<string, { path: string; label: string }>();
  const blogBySlug = new Map<string, { path: string; label: string }>();
  for (const art of config.blogArticles) {
    const p = `/blog/${art.slug}`;
    const entry = { path: p, label: `Blog: ${art.title}` };
    blogByPath.set(p.toLowerCase(), entry);
    blogBySlug.set(art.slug.toLowerCase(), entry);
  }

  const locByPath = new Map<string, { path: string; label: string }>();
  const locBySlug = new Map<string, { path: string; label: string }>();
  for (const loc of LOCATIONS) {
    const p = `/locations/${loc.slug}`;
    const entry = { path: p, label: `Location: ${loc.name} (${loc.region})` };
    locByPath.set(p.toLowerCase(), entry);
    locBySlug.set(loc.slug.toLowerCase(), entry);
  }

  const parsedRows: SeoCsvParsedRow[] = [];

  for (let i = 1; i < matrix.length; i++) {
    const row = matrix[i];
    const rowNumber = i + 1;

    const rawPath = pathIdx !== -1 ? (row[pathIdx] || '').trim() : '';
    const rawType = typeIdx !== -1 ? (row[typeIdx] || '').trim().toLowerCase() : '';
    const rawSlug = slugIdx !== -1 ? (row[slugIdx] || '').trim().replace(/^\/+|\/+$/g, '') : '';

    const rawTitle = titleIdx !== -1 ? (row[titleIdx] || '').trim() : undefined;
    const rawDesc = descIdx !== -1 ? (row[descIdx] || '').trim() : undefined;
    const rawCanonical = canonicalIdx !== -1 ? (row[canonicalIdx] || '').trim() : undefined;

    const messages: string[] = [];
    let matchedPath: string | null = null;
    let pageType: 'blog' | 'location' | null = null;
    let pageLabel = rawPath || rawSlug || `Row ${rowNumber}`;

    // Resolve target page
    const normalizedPath = extractPathCandidate(rawPath).toLowerCase();
    if (normalizedPath) {
      if (blogByPath.has(normalizedPath)) {
        const hit = blogByPath.get(normalizedPath)!;
        matchedPath = hit.path;
        pageType = 'blog';
        pageLabel = hit.label;
      } else if (locByPath.has(normalizedPath)) {
        const hit = locByPath.get(normalizedPath)!;
        matchedPath = hit.path;
        pageType = 'location';
        pageLabel = hit.label;
      }
    }

    if (!matchedPath && rawSlug) {
      const slugLower = rawSlug.toLowerCase();
      if (rawType.startsWith('blog')) {
        const hit = blogBySlug.get(slugLower);
        if (hit) {
          matchedPath = hit.path;
          pageType = 'blog';
          pageLabel = hit.label;
        }
      } else if (rawType.startsWith('loc')) {
        const hit = locBySlug.get(slugLower);
        if (hit) {
          matchedPath = hit.path;
          pageType = 'location';
          pageLabel = hit.label;
        }
      } else {
        const blogHit = blogBySlug.get(slugLower);
        const locHit = locBySlug.get(slugLower);
        if (blogHit && !locHit) {
          matchedPath = blogHit.path;
          pageType = 'blog';
          pageLabel = blogHit.label;
        } else if (locHit && !blogHit) {
          matchedPath = locHit.path;
          pageType = 'location';
          pageLabel = locHit.label;
        }
      }
    }

    let status: 'ready' | 'warning' | 'error' = 'ready';

    if (!matchedPath) {
      status = 'error';
      messages.push('Does not match any existing blog article or GTA location page.');
    }

    if (canonicalIdx !== -1 && rawCanonical && !isValidCanonicalValue(rawCanonical)) {
      status = 'error';
      messages.push('Invalid canonical URL (must be https://..., http://..., or /path).');
    }

    if (status !== 'error') {
      if (rawTitle && rawTitle.length > 65) {
        status = 'warning';
        messages.push(`Meta title is ${rawTitle.length} chars (recommended under 65).`);
      }
      if (rawDesc && rawDesc.length > 165) {
        status = 'warning';
        messages.push(`Meta description is ${rawDesc.length} chars (recommended under 165).`);
      }
      if (rawDesc && rawDesc.length > 0 && rawDesc.length < 70) {
        status = 'warning';
        messages.push(`Meta description is short (${rawDesc.length} chars).`);
      }
    }

    parsedRows.push({
      rowNumber,
      rawIdentifier: rawPath || (rawType ? `${rawType}:${rawSlug}` : rawSlug),
      matchedPath,
      pageType,
      pageLabel,
      metaTitle: rawTitle,
      metaDescription: rawDesc,
      canonicalUrl: rawCanonical,
      hasMetaTitleColumn: titleIdx !== -1,
      hasMetaDescriptionColumn: descIdx !== -1,
      hasCanonicalColumn: canonicalIdx !== -1,
      status,
      messages,
    });
  }

  const readyCount = parsedRows.filter((r) => r.status === 'ready').length;
  const warningCount = parsedRows.filter((r) => r.status === 'warning').length;
  const errorCount = parsedRows.filter((r) => r.status === 'error').length;

  return {
    rows: parsedRows,
    totalRows: parsedRows.length,
    readyCount,
    warningCount,
    errorCount,
  };
}

function escapeCsvCell(value: string): string {
  const str = String(value ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Generates a pre-filled CSV template containing all existing blog articles
 * and all 13 GTA location pages with their current SEO values.
 */
export function buildSeoCsvTemplate(config: SiteConfig): string {
  const baseOrigin =
    config.seo.canonicalBaseUrl.trim().replace(/\/+$/, '') ||
    'https://torontohighservicecleaners.ca';
  const suffix = config.seo.titleSuffix.trim() || config.businessName;

  const lines: string[] = [
    ['path', 'type', 'slug', 'meta_title', 'meta_description', 'canonical_url'].join(','),
  ];

  for (const art of config.blogArticles) {
    const path = `/blog/${art.slug}`;
    const override = config.seo.pageMetaOverrides?.[path];
    const title = override?.title?.trim() || `${art.title} | ${suffix}`;
    const desc = override?.description?.trim() || art.excerpt;
    const canonical =
      config.seo.pageCanonicals?.[path]?.trim() ||
      art.canonicalUrl?.trim() ||
      `${baseOrigin}${path}`;

    lines.push(
      [path, 'blog', art.slug, title, desc, canonical].map(escapeCsvCell).join(',')
    );
  }

  for (const loc of LOCATIONS) {
    const path = `/locations/${loc.slug}`;
    const override = config.seo.pageMetaOverrides?.[path];
    const title =
      override?.title?.trim() ||
      `House & Condo Cleaning in ${loc.name}, ON | ${suffix}`;
    const desc =
      override?.description?.trim() ||
      `Residential and small office cleaning in ${loc.name} (${loc.region}). ${loc.tagline}`;
    const canonical = config.seo.pageCanonicals?.[path]?.trim() || `${baseOrigin}${path}`;

    lines.push(
      [path, 'location', loc.slug, title, desc, canonical].map(escapeCsvCell).join(',')
    );
  }

  return lines.join('\r\n');
}

export function downloadSeoCsvTemplate(config: SiteConfig): void {
  const csvContent = buildSeoCsvTemplate(config);
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'toronto-high-service-cleaners-seo-blog-locations.csv';
  anchor.click();
  URL.revokeObjectURL(url);
}
