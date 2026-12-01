import { CHECKLISTS } from '../data/checklists';
import { GUIDES } from '../data/guides';
import { getLegalDocs } from '../data/legal';
import { LOCATIONS } from '../data/locations';
import { SERVICES } from '../data/services';
import type { SiteConfig } from '../data/siteConfig';
import { isValidCanonicalValue } from './seoCsv';

export type SeoPageScope = 'core' | 'blog' | 'locations' | 'services' | 'resources';

export interface SitePageSeoSnapshot {
  path: string;
  label: string;
  scope: SeoPageScope;
  defaultTitle: string;
  defaultDescription: string;
  effectiveTitle: string;
  effectiveDescription: string;
  rawCanonicalOverride: string;
  effectiveCanonical: string;
}

export type SeoAuditCategory =
  | 'missing_description'
  | 'duplicate_title'
  | 'broken_canonical';

export type SeoAuditSeverity = 'error' | 'warning';

export interface SeoAuditIssue {
  id: string;
  category: SeoAuditCategory;
  severity: SeoAuditSeverity;
  path: string;
  pageLabel: string;
  scope: SeoPageScope;
  summary: string;
  detail: string;
  recommendation: string;
}

export interface SeoAuditReport {
  totalPages: number;
  score: number;
  errorCount: number;
  warningCount: number;
  passedPages: number;
  countsByCategory: Record<SeoAuditCategory, number>;
  issues: SeoAuditIssue[];
  pages: SitePageSeoSnapshot[];
}

export const CORE_PAGE_SEO_DEFAULTS: {
  path: string;
  label: string;
  defaultTitle: string;
  defaultDescription: string;
}[] = [
  {
    path: '/',
    label: 'Homepage (/)',
    defaultTitle: 'Toronto High Service Cleaners | GTA Home & Office Cleaning',
    defaultDescription:
      'Residential and small commercial cleaning across Toronto and the GTA. Preview CAD flat-rate estimates and request a confirmed cleaning online.',
  },
  {
    path: '/services',
    label: 'Services Overview (/services)',
    defaultTitle: 'Cleaning Services in Toronto & GTA',
    defaultDescription:
      'Compare 12 residential and small commercial cleaning services across Toronto and the GTA, including house, condo, deep, move-out, Airbnb, and office cleaning.',
  },
  {
    path: '/pricing',
    label: 'Pricing & Calculator (/pricing)',
    defaultTitle: 'Toronto Cleaning Prices & Flat-Rate Calculator (CAD)',
    defaultDescription:
      'Calculate an indicative flat-rate CAD cleaning estimate for Toronto and GTA homes, condos, apartments, and small offices with optional add-ons.',
  },
  {
    path: '/book',
    label: 'Booking Request (/book)',
    defaultTitle: 'Request a Cleaning Estimate in Toronto & GTA',
    defaultDescription:
      'Submit a cleaning request online with your preferred date, home size, and extras. No card required upfront; our coordinator confirms every quote directly.',
  },
  {
    path: '/locations',
    label: 'GTA Locations Index (/locations)',
    defaultTitle: 'Greater Toronto Area Cleaning Locations (13 Cities)',
    defaultDescription:
      'View all 13 GTA cities and neighbourhoods covered by Toronto High Service Cleaners, including Toronto, North York, Mississauga, Vaughan, Markham, and Oakville.',
  },
  {
    path: '/blog',
    label: 'Blog Index (/blog)',
    defaultTitle: 'Toronto Cleaning Blog | Costs, Checklists & Home Care Tips',
    defaultDescription:
      'Read practical articles written for Toronto and GTA homeowners, condo residents, tenants, and Airbnb hosts, covering CAD cleaning costs, checklists, and moving prep.',
  },
  {
    path: '/reviews',
    label: 'Customer Reviews (/reviews)',
    defaultTitle: 'Toronto Cleaning Reviews & Client Satisfaction',
    defaultDescription:
      'Read client feedback from homeowners, condo residents, tenants, and small office managers across Toronto and the Greater Toronto Area.',
  },
  {
    path: '/checklists',
    label: 'Cleaning Checklists (/checklists)',
    defaultTitle: 'Cleaning Checklists | Standard Tasks vs Optional Extras',
    defaultDescription:
      'Explore all 9 room-by-room cleaning checklists covering house, condo, apartment, deep, spring, move-in, move-out, Airbnb, and office cleaning in Toronto.',
  },
  {
    path: '/guides',
    label: 'Cleaning Guides (/guides)',
    defaultTitle: 'Toronto Cleaning Guides | Frequency, Supplies & Prices',
    defaultDescription:
      'Practical GTA cleaning guides covering cleaning frequency, supplies brought by providers, and transparent flat-rate CAD pricing.',
  },
  {
    path: '/about',
    label: 'About Us (/about)',
    defaultTitle: 'About Toronto High Service Cleaners',
    defaultDescription:
      'Learn about our GTA residential and small office cleaning standards, transparent flat-rate quoting, and manual confirmation process.',
  },
  {
    path: '/why-choose-us',
    label: 'Why Choose Us (/why-choose-us)',
    defaultTitle: 'Why Choose Toronto High Service Cleaners',
    defaultDescription:
      'Discover how our clear CAD flat-rate estimates, supplied equipment, room-by-room checklists, and responsive follow-up deliver reliable cleans across the GTA.',
  },
  {
    path: '/how-it-works',
    label: 'How It Works (/how-it-works)',
    defaultTitle: 'How Our Toronto Cleaning Booking Works',
    defaultDescription:
      'Step-by-step overview of estimating your CAD cleaning price online, confirming scope with our coordinator, and preparing for arrival.',
  },
  {
    path: '/faq',
    label: 'FAQ (/faq)',
    defaultTitle: 'Toronto Cleaning Service FAQ',
    defaultDescription:
      'Answers to common questions about flat-rate CAD pricing, supplies brought by cleaners, GTA coverage areas, rescheduling, and satisfaction follow-up.',
  },
  {
    path: '/contact',
    label: 'Contact (/contact)',
    defaultTitle: 'Contact Toronto High Service Cleaners',
    defaultDescription:
      'Call, email, or message Toronto High Service Cleaners for residential and small office cleaning inquiries across Toronto and the GTA.',
  },
];

function buildEffectiveTitle(
  path: string,
  defaultTitle: string,
  config: SiteConfig
): string {
  const seo = config.seo;
  const suffix = seo.titleSuffix.trim() || config.businessName;
  const customTitle = seo.pageMetaOverrides?.[path]?.title?.trim() || '';

  if (customTitle) return customTitle;
  if (path === '/') return seo.siteTitle.trim();
  if (!defaultTitle.trim()) return '';
  return defaultTitle.includes(suffix) ? defaultTitle : `${defaultTitle} | ${suffix}`;
}

function buildEffectiveDescription(
  path: string,
  defaultDescription: string,
  config: SiteConfig
): string {
  const seo = config.seo;
  const customDesc = seo.pageMetaOverrides?.[path]?.description?.trim() || '';

  if (customDesc) return customDesc;
  if (path === '/') return seo.metaDescription.trim();
  return defaultDescription.trim();
}

/**
 * Builds an inventory of every public page on the site along with its resolved
 * meta title, meta description, and canonical URL.
 */
export function buildSiteSeoInventory(config: SiteConfig): SitePageSeoSnapshot[] {
  const baseOrigin = config.seo.canonicalBaseUrl.trim().replace(/\/+$/, '');
  const safeBase = /^https?:\/\/[^/\s]+$/i.test(baseOrigin)
    ? baseOrigin
    : 'https://torontohighservicecleaners.ca';

  const makeSnapshot = (
    path: string,
    label: string,
    scope: SeoPageScope,
    defaultTitle: string,
    defaultDescription: string,
    explicitCanonical?: string
  ): SitePageSeoSnapshot => {
    const rawCanonicalOverride =
      config.seo.pageCanonicals?.[path]?.trim() || explicitCanonical?.trim() || '';

    let effectiveCanonical = `${safeBase}${path}`;
    if (rawCanonicalOverride && isValidCanonicalValue(rawCanonicalOverride)) {
      effectiveCanonical = /^https?:\/\//i.test(rawCanonicalOverride)
        ? rawCanonicalOverride
        : `${safeBase}${rawCanonicalOverride}`;
    }

    return {
      path,
      label,
      scope,
      defaultTitle,
      defaultDescription,
      effectiveTitle: buildEffectiveTitle(path, defaultTitle, config),
      effectiveDescription: buildEffectiveDescription(path, defaultDescription, config),
      rawCanonicalOverride,
      effectiveCanonical,
    };
  };

  const pages: SitePageSeoSnapshot[] = [];

  // 1. Core Pages
  for (const core of CORE_PAGE_SEO_DEFAULTS) {
    pages.push(
      makeSnapshot(core.path, core.label, 'core', core.defaultTitle, core.defaultDescription)
    );
  }

  // 2. Service Pages
  for (const svc of SERVICES) {
    pages.push(
      makeSnapshot(
        `/services/${svc.slug}`,
        `Service: ${svc.name}`,
        'services',
        `${svc.name} in Toronto & GTA`,
        svc.shortSummary
      )
    );
  }

  // 3. Location Pages
  for (const loc of LOCATIONS) {
    pages.push(
      makeSnapshot(
        `/locations/${loc.slug}`,
        `Location: ${loc.name} (${loc.region})`,
        'locations',
        `House & Condo Cleaning in ${loc.name}, ON`,
        `Residential and small office cleaning in ${loc.name} (${loc.region}). ${loc.tagline}`
      )
    );
  }

  // 4. Blog Articles
  for (const art of config.blogArticles) {
    pages.push(
      makeSnapshot(
        `/blog/${art.slug}`,
        `Blog: ${art.title}`,
        'blog',
        art.title,
        art.excerpt,
        art.canonicalUrl
      )
    );
  }

  // 5. Checklists
  for (const cl of CHECKLISTS) {
    pages.push(
      makeSnapshot(
        `/checklists/${cl.slug}`,
        `Checklist: ${cl.title}`,
        'resources',
        cl.title,
        cl.summary
      )
    );
  }

  // 6. Guides
  for (const guide of GUIDES) {
    pages.push(
      makeSnapshot(
        `/guides/${guide.slug}`,
        `Guide: ${guide.title}`,
        'resources',
        guide.title,
        guide.summary
      )
    );
  }

  // 7. Legal Pages
  const legalDocs = getLegalDocs({
    businessName: config.businessName,
    email: config.email,
    phone: config.phoneDisplay,
    guaranteeWording: config.satisfactionGuaranteeWording,
    cancellationWording: config.cancellationPolicyWording,
  });
  for (const doc of Object.values(legalDocs)) {
    pages.push(
      makeSnapshot(`/${doc.slug}`, `Policy: ${doc.title}`, 'resources', doc.title, doc.subtitle)
    );
  }

  return pages;
}

/**
 * Automatically audits all site routes for missing meta descriptions,
 * duplicate meta titles, and broken or mismatched canonical links.
 */
export function runSeoAudit(config: SiteConfig): SeoAuditReport {
  const pages = buildSiteSeoInventory(config);
  const validPathSet = new Set(pages.map((p) => p.path.toLowerCase()));
  const issues: SeoAuditIssue[] = [];

  const rawBase = config.seo.canonicalBaseUrl.trim().replace(/\/+$/, '');
  const baseValid = Boolean(rawBase) && /^https?:\/\/[^/\s]+\.[^/\s]+$/i.test(rawBase);

  // Check 0: Site-wide Canonical Base URL validity
  if (!baseValid) {
    issues.push({
      id: 'broken-canonical-base',
      category: 'broken_canonical',
      severity: 'error',
      path: '/',
      pageLabel: 'Site-Wide Canonical Base URL',
      scope: 'core',
      summary: 'Invalid or missing site-wide canonical base URL',
      detail: rawBase
        ? `Current base URL "${rawBase}" is not a valid https:// domain origin.`
        : 'Site-wide canonical base URL is blank.',
      recommendation:
        'Set Site-Wide Canonical Base URL to a valid origin such as https://torontohighservicecleaners.ca.',
    });
  }

  // Track title occurrences & canonical occurrences across pages
  const titleGroups = new Map<string, SitePageSeoSnapshot[]>();
  const canonicalGroups = new Map<string, SitePageSeoSnapshot[]>();

  for (const page of pages) {
    // 1. Missing / weak meta descriptions
    const desc = page.effectiveDescription.trim();
    if (!desc) {
      issues.push({
        id: `missing-desc:${page.path}`,
        category: 'missing_description',
        severity: 'error',
        path: page.path,
        pageLabel: page.label,
        scope: page.scope,
        summary: 'Missing meta description',
        detail: `No meta description is set for ${page.path}. Search engines will auto-generate a snippet from page text.`,
        recommendation:
          'Add a concise 120 to 160 character meta description summarizing the page for GTA searchers.',
      });
    } else if (desc.length < 70) {
      issues.push({
        id: `short-desc:${page.path}`,
        category: 'missing_description',
        severity: 'warning',
        path: page.path,
        pageLabel: page.label,
        scope: page.scope,
        summary: `Short meta description (${desc.length} chars)`,
        detail: `"${desc}" is below the recommended 70 to 160 character length.`,
        recommendation:
          'Expand the description with specific service scope or GTA city details to improve click-through rate.',
      });
    }

    // 2. Missing titles + collect for duplicate detection
    const title = page.effectiveTitle.trim();
    if (!title) {
      issues.push({
        id: `missing-title:${page.path}`,
        category: 'duplicate_title',
        severity: 'error',
        path: page.path,
        pageLabel: page.label,
        scope: page.scope,
        summary: 'Missing meta title',
        detail: `No HTML <title> tag is resolved for ${page.path}.`,
        recommendation: 'Set a unique, descriptive 30 to 60 character meta title.',
      });
    } else {
      const key = title.toLowerCase();
      const bucket = titleGroups.get(key) || [];
      bucket.push(page);
      titleGroups.set(key, bucket);
    }

    // 3. Broken canonical links
    const override = page.rawCanonicalOverride.trim();
    if (override) {
      if (!isValidCanonicalValue(override)) {
        issues.push({
          id: `broken-canonical-syntax:${page.path}`,
          category: 'broken_canonical',
          severity: 'error',
          path: page.path,
          pageLabel: page.label,
          scope: page.scope,
          summary: 'Malformed canonical URL',
          detail: `Custom canonical "${override}" is not a valid absolute URL or root-relative path.`,
          recommendation:
            'Use a valid https:// URL or a root-relative route path starting with "/" (with no spaces).',
        });
      } else {
        // Check if canonical points to a non-existent internal path on this site
        let targetInternalPath: string | null = null;
        if (override.startsWith('/')) {
          targetInternalPath = override.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';
        } else if (baseValid) {
          try {
            const parsedOverride = new URL(override);
            const parsedBase = new URL(rawBase);
            if (parsedOverride.host.toLowerCase() === parsedBase.host.toLowerCase()) {
              targetInternalPath =
                parsedOverride.pathname.replace(/\/+$/, '') || '/';
            }
          } catch {
            // Already handled above
          }
        }

        if (targetInternalPath && !validPathSet.has(targetInternalPath.toLowerCase())) {
          issues.push({
            id: `broken-canonical-target:${page.path}`,
            category: 'broken_canonical',
            severity: 'error',
            path: page.path,
            pageLabel: page.label,
            scope: page.scope,
            summary: 'Canonical link points to non-existent page',
            detail: `Canonical "${override}" resolves to internal path "${targetInternalPath}", which does not match any active route on the site.`,
            recommendation:
              'Update the canonical URL to an existing route path or clear the override to restore self-canonicalization.',
          });
        }
      }
    }

    // Collect effective canonicals to detect unintended canonical collisions
    const canonicalKey = page.effectiveCanonical.trim().toLowerCase().replace(/\/+$/, '');
    if (canonicalKey) {
      const cBucket = canonicalGroups.get(canonicalKey) || [];
      cBucket.push(page);
      canonicalGroups.set(canonicalKey, cBucket);
    }
  }

  // Also detect orphaned pageCanonicals keys pointing to deleted/unknown paths
  for (const [overridePath, overrideUrl] of Object.entries(config.seo.pageCanonicals || {})) {
    if (!overrideUrl || !overrideUrl.trim()) continue;
    if (!validPathSet.has(overridePath.toLowerCase())) {
      issues.push({
        id: `orphan-canonical-key:${overridePath}`,
        category: 'broken_canonical',
        severity: 'warning',
        path: overridePath,
        pageLabel: `Unmatched Path: ${overridePath}`,
        scope: 'core',
        summary: 'Canonical override assigned to inactive route',
        detail: `A canonical override ("${overrideUrl}") is stored for "${overridePath}", which does not match any current route.`,
        recommendation: 'Remove the stale override to keep your SEO configuration clean.',
      });
    }
  }

  // Flag duplicate titles across 2+ pages
  for (const [, group] of titleGroups.entries()) {
    if (group.length > 1) {
      const pathsList = group.map((p) => p.path).join(', ');
      for (const page of group) {
        issues.push({
          id: `dup-title:${page.path}`,
          category: 'duplicate_title',
          severity: 'error',
          path: page.path,
          pageLabel: page.label,
          scope: page.scope,
          summary: `Duplicate meta title shared by ${group.length} pages`,
          detail: `"${page.effectiveTitle}" is used identically on: ${pathsList}.`,
          recommendation:
            'Assign a distinct per-page meta title override so each page targets unique search intent.',
        });
      }
    }
  }

  // Flag duplicate canonical targets across multiple distinct pages (warning)
  for (const [canonicalUrl, group] of canonicalGroups.entries()) {
    if (group.length > 1) {
      const pathsList = group.map((p) => p.path).join(', ');
      for (const page of group) {
        // Only flag pages whose override caused them to point elsewhere
        if (page.rawCanonicalOverride.trim()) {
          issues.push({
            id: `dup-canonical:${page.path}`,
            category: 'broken_canonical',
            severity: 'warning',
            path: page.path,
            pageLabel: page.label,
            scope: page.scope,
            summary: `Shared canonical target across ${group.length} pages`,
            detail: `Multiple routes (${pathsList}) consolidate canonical authority to ${canonicalUrl}.`,
            recommendation:
              'Confirm this consolidation is intentional; otherwise clear the override so this page remains independently indexable.',
          });
        }
      }
    }
  }

  // Sort: errors first, then warnings, then alphabetically by path
  issues.sort((a, b) => {
    if (a.severity !== b.severity) return a.severity === 'error' ? -1 : 1;
    return a.path.localeCompare(b.path);
  });

  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;
  const affectedErrorPaths = new Set(
    issues.filter((i) => i.severity === 'error').map((i) => i.path)
  );
  const passedPages = Math.max(0, pages.length - affectedErrorPaths.size);

  const rawScore = 100 - errorCount * 12 - warningCount * 3;
  const score = Math.max(0, Math.min(100, rawScore));

  const countsByCategory: Record<SeoAuditCategory, number> = {
    missing_description: issues.filter((i) => i.category === 'missing_description').length,
    duplicate_title: issues.filter((i) => i.category === 'duplicate_title').length,
    broken_canonical: issues.filter((i) => i.category === 'broken_canonical').length,
  };

  return {
    totalPages: pages.length,
    score,
    errorCount,
    warningCount,
    passedPages,
    countsByCategory,
    issues,
    pages,
  };
}
