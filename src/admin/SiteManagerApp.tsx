import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Download,
  Globe,
  Link2,
  Plus,
  RotateCcw,
  Share2,
  Tag,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { BrandMark } from '../components/BrandLogo';
import type { BlogArticle } from '../data/blog';
import { SITE_IMAGES } from '../data/images';
import { LOCATIONS } from '../data/locations';
import { SERVICES } from '../data/services';
import { FaqManagerTab } from './FaqManagerTab';
import { SeoAuditPanel } from './SeoAuditPanel';
import { SeoCsvImporter } from './SeoCsvImporter';
import { SeoPreviews } from './SeoPreviews';
import { runSeoAudit, type SeoPageScope } from './seoAudit';
import type { SeoCsvParsedRow } from './seoCsv';
import {
  DEFAULT_SITE_CONFIG,
  mergeStoredConfig,
  SUGGESTED_SEO_KEYWORDS,
  type CustomerReview,
  type SiteConfig,
} from '../data/siteConfig';
import {
  PROPERTY_TYPE_LABELS,
  type CleaningFrequency,
  type CleaningType,
  type PropertyType,
} from '../shared/pricing';

const CONFIG_STORAGE_KEY = 'thsc_site_config_v1';

type ManagerTab =
  | 'general'
  | 'seo'
  | 'pricing'
  | 'coverage'
  | 'reviews'
  | 'faqs'
  | 'blog'
  | 'policies';
type CanonicalScope = SeoPageScope;

function isValidCanonicalInput(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (/^https?:\/\/[^/\s]+/i.test(trimmed)) return true;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  return false;
}

function loadConfig(): SiteConfig {
  try {
    const raw = window.localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<SiteConfig>;
    return mergeStoredConfig(parsed);
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

export const SiteManagerApp: React.FC = () => {
  const [config, setConfig] = useState<SiteConfig>(loadConfig);
  const [tab, setTab] = useState<ManagerTab>('general');
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  // SEO Meta Keywords & Per-Page Override Editor State
  const [keywordInput, setKeywordInput] = useState('');
  const [canonicalScope, setCanonicalScope] = useState<CanonicalScope>('core');
  const [selectedCanonicalPath, setSelectedCanonicalPath] = useState<string>('/');
  const overridePanelRef = useRef<HTMLDivElement | null>(null);

  const seoAuditReport = useMemo(() => runSeoAudit(config), [config]);

  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewArea, setNewReviewArea] = useState('Toronto');
  const [newReviewService, setNewReviewService] = useState('house-cleaning');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewSatisfaction, setNewReviewSatisfaction] = useState(98);
  const [newReviewQuality, setNewReviewQuality] = useState(97);
  const [newReviewText, setNewReviewText] = useState('');

  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostCategory, setNewPostCategory] = useState<BlogArticle['category']>('Home Care');
  const [newPostExcerpt, setNewPostExcerpt] = useState('');
  const [newPostCanonical, setNewPostCanonical] = useState('');
  const [newPostBody, setNewPostBody] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  const flash = (msg: string) => {
    setStatusNotice(msg);
    window.setTimeout(() => setStatusNotice(null), 3000);
  };

  const handleAddKeywords = (rawText: string) => {
    const candidates = rawText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    if (candidates.length === 0) return;

    setConfig((prev) => {
      const existingLower = new Set(prev.seo.metaKeywords.map((k) => k.toLowerCase()));
      const additions: string[] = [];
      for (const kw of candidates) {
        const lower = kw.toLowerCase();
        if (!existingLower.has(lower)) {
          existingLower.add(lower);
          additions.push(kw);
        }
      }
      if (additions.length === 0) return prev;
      return {
        ...prev,
        seo: {
          ...prev.seo,
          metaKeywords: [...prev.seo.metaKeywords, ...additions],
        },
      };
    });
    setKeywordInput('');
  };

  const handleToggleKeyword = (keyword: string) => {
    setConfig((prev) => {
      const lower = keyword.toLowerCase();
      const exists = prev.seo.metaKeywords.some((k) => k.toLowerCase() === lower);
      const next = exists
        ? prev.seo.metaKeywords.filter((k) => k.toLowerCase() !== lower)
        : [...prev.seo.metaKeywords, keyword];
      return {
        ...prev,
        seo: {
          ...prev.seo,
          metaKeywords: next,
        },
      };
    });
  };

  const handleSetPageCanonical = (path: string, value: string) => {
    setConfig((prev) => {
      const nextMap = { ...prev.seo.pageCanonicals };
      if (!value.trim()) {
        delete nextMap[path];
      } else {
        nextMap[path] = value;
      }
      return {
        ...prev,
        seo: {
          ...prev.seo,
          pageCanonicals: nextMap,
        },
      };
    });
  };

  const handleSetPageMetaOverride = (
    path: string,
    field: 'title' | 'description',
    value: string
  ) => {
    setConfig((prev) => {
      const nextOverrides = { ...(prev.seo.pageMetaOverrides || {}) };
      const existing = { ...(nextOverrides[path] || {}) };
      if (!value.trim()) {
        delete existing[field];
      } else {
        existing[field] = value;
      }
      if (!existing.title && !existing.description) {
        delete nextOverrides[path];
      } else {
        nextOverrides[path] = existing;
      }
      return {
        ...prev,
        seo: {
          ...prev.seo,
          pageMetaOverrides: nextOverrides,
        },
      };
    });
  };

  const handleBulkCsvImport = (validRows: SeoCsvParsedRow[]) => {
    if (validRows.length === 0) return;
    setConfig((prev) => {
      const nextCanonicals = { ...(prev.seo.pageCanonicals || {}) };
      const nextMetaOverrides = { ...(prev.seo.pageMetaOverrides || {}) };
      const blogCanonicalUpdates = new Map<string, string>();

      for (const row of validRows) {
        if (!row.matchedPath) continue;
        const path = row.matchedPath;

        if (row.hasMetaTitleColumn || row.hasMetaDescriptionColumn) {
          const entry = { ...(nextMetaOverrides[path] || {}) };
          if (row.hasMetaTitleColumn) {
            if (row.metaTitle && row.metaTitle.trim()) {
              entry.title = row.metaTitle.trim();
            } else {
              delete entry.title;
            }
          }
          if (row.hasMetaDescriptionColumn) {
            if (row.metaDescription && row.metaDescription.trim()) {
              entry.description = row.metaDescription.trim();
            } else {
              delete entry.description;
            }
          }
          if (!entry.title && !entry.description) {
            delete nextMetaOverrides[path];
          } else {
            nextMetaOverrides[path] = entry;
          }
        }

        if (row.hasCanonicalColumn) {
          const cleanCanonical = (row.canonicalUrl || '').trim();
          if (cleanCanonical) {
            nextCanonicals[path] = cleanCanonical;
          } else {
            delete nextCanonicals[path];
          }
          if (row.pageType === 'blog') {
            blogCanonicalUpdates.set(path.replace(/^\/blog\//, ''), cleanCanonical);
          }
        }
      }

      const nextBlogArticles =
        blogCanonicalUpdates.size > 0
          ? prev.blogArticles.map((art) => {
              if (!blogCanonicalUpdates.has(art.slug)) return art;
              const updatedCanonical = blogCanonicalUpdates.get(art.slug) || '';
              if (!updatedCanonical) {
                const { canonicalUrl: _removed, ...rest } = art;
                return rest;
              }
              return { ...art, canonicalUrl: updatedCanonical };
            })
          : prev.blogArticles;

      return {
        ...prev,
        blogArticles: nextBlogArticles,
        seo: {
          ...prev.seo,
          pageCanonicals: nextCanonicals,
          pageMetaOverrides: nextMetaOverrides,
        },
      };
    });
    flash(
      `Imported SEO metadata for ${validRows.length} page${validRows.length === 1 ? '' : 's'} from CSV.`
    );
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'thsc-site-config.json';
    a.click();
    URL.revokeObjectURL(url);
    flash('Exported configuration JSON.');
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<SiteConfig>;
        setConfig(mergeStoredConfig(parsed));
        flash('Imported configuration JSON.');
      } catch {
        flash('Invalid JSON configuration file.');
      }
    };
    reader.readAsText(file);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewText.trim()) return;
    const svc = SERVICES.find((s) => s.slug === newReviewService);
    const entry: CustomerReview = {
      id: `rev-${Date.now()}`,
      customerName: newReviewName.trim(),
      area: newReviewArea.trim() || 'Toronto',
      serviceSlug: newReviewService,
      serviceName: svc?.name || 'House Cleaning',
      rating: Math.max(1, Math.min(5, newReviewRating)),
      clientSatisfaction: Math.max(1, Math.min(100, Math.round(newReviewSatisfaction) || 1)),
      serviceQuality: Math.max(1, Math.min(100, Math.round(newReviewQuality) || 1)),
      date: new Date().toLocaleDateString('en-CA', { month: 'long', year: 'numeric' }),
      text: newReviewText.trim(),
    };
    setConfig((prev) => ({ ...prev, reviews: [entry, ...prev.reviews] }));
    setNewReviewName('');
    setNewReviewSatisfaction(98);
    setNewReviewQuality(97);
    setNewReviewText('');
    flash('Added customer review.');
  };

  const handleAddBlogPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostBody.trim()) return;
    const slug =
      newPostTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') || `article-${Date.now()}`;
    const today = new Date().toISOString().split('T')[0];
    const customCanonical = newPostCanonical.trim();
    const article: BlogArticle = {
      slug,
      title: newPostTitle.trim(),
      category: newPostCategory,
      excerpt: newPostExcerpt.trim() || newPostBody.trim().slice(0, 140),
      featuredImage: SITE_IMAGES.heroHome,
      featuredImageAlt: newPostTitle.trim(),
      publishedAt: today,
      author: `${config.businessName} Editorial Team`,
      readTime: '8 min read',
      ...(customCanonical && isValidCanonicalInput(customCanonical)
        ? { canonicalUrl: customCanonical }
        : {}),
      relatedServiceSlug: 'house-cleaning',
      relatedServiceLabel: 'Explore House Cleaning',
      internalLinks: [
        { label: 'Pricing Calculator', to: '/pricing' },
        { label: 'Book a Cleaning', to: '/book' },
      ],
      sections: [
        {
          heading: newPostTitle.trim(),
          paragraphs: newPostBody
            .split(/\n+/)
            .map((p) => p.trim())
            .filter(Boolean),
        },
      ],
    };
    setConfig((prev) => ({
      ...prev,
      blogArticles: [article, ...prev.blogArticles],
      seo:
        customCanonical && isValidCanonicalInput(customCanonical)
          ? {
              ...prev.seo,
              pageCanonicals: {
                ...prev.seo.pageCanonicals,
                [`/blog/${slug}`]: customCanonical,
              },
            }
          : prev.seo,
    }));
    setNewPostTitle('');
    setNewPostExcerpt('');
    setNewPostCanonical('');
    setNewPostBody('');
    flash('Published new blog article.');
  };

  const tabs: { id: ManagerTab; label: string }[] = [
    { id: 'general', label: 'Contact & Info' },
    { id: 'seo', label: 'SEO' },
    { id: 'pricing', label: 'Pricing Rules' },
    { id: 'coverage', label: 'Services & Areas' },
    { id: 'reviews', label: `Reviews (${config.reviews.length})` },
    { id: 'faqs', label: `FAQs (${config.faqs.length})` },
    { id: 'blog', label: `Blog (${config.blogArticles.length})` },
    { id: 'policies', label: 'Policies & Disclaimers' },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F9] text-[#25232A]">
      <header className="border-b border-[#ECE6EA] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <BrandMark size={36} />
            <div>
              <p className="text-xs font-semibold text-[#E85D91]">Internal Operations Console</p>
              <h1 className="font-display text-2xl font-semibold text-[#25232A]">
                Toronto High Service Cleaners | Site Manager
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 rounded-lg border border-[#ECE6EA] bg-white px-3 py-2 text-xs font-medium text-[#25232A] hover:bg-[#FFF3F7] cursor-pointer">
              <Upload className="h-3.5 w-3.5" />
              <span>Import JSON</span>
              <input
                type="file"
                accept="application/json"
                onChange={handleImportJson}
                className="hidden"
              />
            </label>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#ECE6EA] bg-white px-3 py-2 text-xs font-medium text-[#25232A] hover:bg-[#FFF3F7] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setConfig(DEFAULT_SITE_CONFIG);
                window.localStorage.removeItem(CONFIG_STORAGE_KEY);
                flash('Restored default configuration.');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#ECE6EA] bg-white px-3 py-2 text-xs font-medium text-[#25232A] hover:bg-[#FFF3F7] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Defaults</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex gap-1.5 overflow-x-auto rounded-xl border border-[#ECE6EA] bg-white p-1.5 mb-6">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                tab === t.id
                  ? 'bg-[#FFF3F7] text-[#D9364F]'
                  : 'text-[#77727A] hover:text-[#25232A]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {statusNotice && (
          <div className="mb-6 rounded-xl border border-[#F2D5E0] bg-[#FFF3F7] px-4 py-3 text-xs font-semibold text-[#D9364F]">
            {statusNotice}
          </div>
        )}

        <main className="rounded-2xl border border-[#ECE6EA] bg-white p-6 sm:p-8 space-y-6">
          {tab === 'general' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold mb-1.5">Main Phone (Display)</label>
                <input
                  type="text"
                  value={config.phoneDisplay}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      phoneDisplay: e.target.value,
                      phoneHref: `+1${e.target.value.replace(/\D/g, '').slice(-10)}`,
                    }))
                  }
                  className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Business Email</label>
                <input
                  type="email"
                  value={config.email}
                  onChange={(e) => setConfig((prev) => ({ ...prev, email: e.target.value }))}
                  className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">WhatsApp Number</label>
                <input
                  type="text"
                  value={config.whatsappNumber}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, whatsappNumber: e.target.value }))
                  }
                  className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Business Hours</label>
                <input
                  type="text"
                  value={config.businessHours}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, businessHours: e.target.value }))
                  }
                  className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1.5">Brand Tagline</label>
                <input
                  type="text"
                  value={config.tagline}
                  onChange={(e) => setConfig((prev) => ({ ...prev, tagline: e.target.value }))}
                  className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold mb-1.5">Service Area Summary</label>
                <input
                  type="text"
                  value={config.serviceAreaSummary}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, serviceAreaSummary: e.target.value }))
                  }
                  className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Total Satisfied Clients (Banner Display)
                </label>
                <input
                  type="number"
                  min={1}
                  value={config.satisfiedClientsCount}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      satisfiedClientsCount: Math.max(1, Math.round(Number(e.target.value) || 1)),
                    }))
                  }
                  className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Baseline Service Quality Score (1-100)
                </label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={config.serviceQualityScore}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      serviceQualityScore: Math.max(
                        1,
                        Math.min(100, Number(e.target.value) || 1)
                      ),
                    }))
                  }
                  className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm tabular-nums"
                />
              </div>
            </div>
          )}

          {tab === 'seo' && (() => {
            const titleLen = config.seo.siteTitle.trim().length;
            const descLen = config.seo.metaDescription.trim().length;
            const imagePresets: { label: string; value: string }[] = [
              { label: 'Hero Cleaners', value: SITE_IMAGES.heroCleanersBg },
              { label: 'Team Portrait', value: SITE_IMAGES.teamSpecialist },
              { label: 'Happy Clients', value: SITE_IMAGES.happyHomeowners },
              { label: 'Office Team', value: SITE_IMAGES.officeSpecialist },
              { label: 'Condo Living', value: SITE_IMAGES.condoLiving },
              { label: 'Deep Kitchen', value: SITE_IMAGES.deepKitchen },
            ];

            const pagesByScope: Record<CanonicalScope, typeof seoAuditReport.pages> = {
              core: seoAuditReport.pages.filter((p) => p.scope === 'core'),
              blog: seoAuditReport.pages.filter((p) => p.scope === 'blog'),
              locations: seoAuditReport.pages.filter((p) => p.scope === 'locations'),
              services: seoAuditReport.pages.filter((p) => p.scope === 'services'),
              resources: seoAuditReport.pages.filter((p) => p.scope === 'resources'),
            };

            const scopeTargets = pagesByScope[canonicalScope] || pagesByScope.core;

            const activePageSnapshot =
              scopeTargets.find((t) => t.path === selectedCanonicalPath) ||
              scopeTargets[0] ||
              seoAuditReport.pages[0];

            const activeCanonicalPath = activePageSnapshot?.path || '/';

            const cleanBaseOrigin =
              config.seo.canonicalBaseUrl.trim().replace(/\/+$/, '') ||
              'https://torontohighservicecleaners.ca';
            const defaultCanonicalForTarget = `${cleanBaseOrigin}${activeCanonicalPath}`;
            const currentCustomCanonical = config.seo.pageCanonicals?.[activeCanonicalPath] || '';
            const currentCustomTitle =
              config.seo.pageMetaOverrides?.[activeCanonicalPath]?.title || '';
            const currentCustomDesc =
              config.seo.pageMetaOverrides?.[activeCanonicalPath]?.description || '';
            const canonicalInputValid = isValidCanonicalInput(currentCustomCanonical);
            const baseOriginValid =
              !config.seo.canonicalBaseUrl.trim() ||
              /^https?:\/\/[^/\s]+$/i.test(config.seo.canonicalBaseUrl.trim().replace(/\/+$/, ''));

            const resolvedPreviewCanonical = (() => {
              const trimmed = currentCustomCanonical.trim();
              if (trimmed && canonicalInputValid) {
                return /^https?:\/\//i.test(trimmed) ? trimmed : `${cleanBaseOrigin}${trimmed}`;
              }
              return defaultCanonicalForTarget;
            })();

            const allLabelLookup = new Map<string, { label: string; scope: CanonicalScope }>();
            seoAuditReport.pages.forEach((p) =>
              allLabelLookup.set(p.path, { label: p.label, scope: p.scope })
            );

            // Collect all pages that have ANY custom override (title, description, or canonical)
            const overriddenPathSet = new Set<string>([
              ...Object.entries(config.seo.pageCanonicals || {})
                .filter(([, val]) => Boolean(val && val.trim()))
                .map(([p]) => p),
              ...Object.entries(config.seo.pageMetaOverrides || {})
                .filter(([, val]) => Boolean(val?.title?.trim() || val?.description?.trim()))
                .map(([p]) => p),
            ]);
            const activeOverridePaths = Array.from(overriddenPathSet).sort();

            const activeKeywordsLower = new Set(
              config.seo.metaKeywords.map((k) => k.toLowerCase())
            );

            const handleJumpToFixPage = (path: string, scope: SeoPageScope) => {
              setCanonicalScope(scope);
              setSelectedCanonicalPath(path);
              window.requestAnimationFrame(() => {
                overridePanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              });
            };

            return (
              <div className="space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#ECE6EA] pb-4">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#25232A]">
                      Search Engine &amp; Social Metadata
                    </h2>
                    <p className="mt-1 text-xs text-[#77727A]">
                      Configure site-wide HTML title tags, meta descriptions, meta keywords,
                      per-page canonical URLs (including blog &amp; location overrides), and social
                      sharing cards.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setConfig((prev) => ({ ...prev, seo: DEFAULT_SITE_CONFIG.seo }));
                      flash('Restored default SEO & OpenGraph metadata.');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#ECE6EA] bg-white px-3 py-1.5 text-xs font-medium text-[#25232A] hover:bg-[#FFF3F7] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset SEO Defaults</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left: SEO & OpenGraph Editor Controls */}
                  <div className="lg:col-span-7 space-y-7">
                    {/* 1. Core Search Engine Metadata */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#25232A]">
                        <Globe className="h-4 w-4 text-[#E85D91]" aria-hidden="true" />
                        <span>Search Engine Tags</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2">
                          <div className="flex items-center justify-between mb-1.5">
                            <label htmlFor="seo-site-title" className="text-xs font-semibold">
                              Site-Wide Default Title (Homepage &lt;title&gt;)
                            </label>
                            <span
                              className={`text-[11px] tabular-nums font-medium ${
                                titleLen >= 30 && titleLen <= 60
                                  ? 'text-emerald-700'
                                  : titleLen > 60
                                    ? 'text-[#D9364F]'
                                    : 'text-[#77727A]'
                              }`}
                            >
                              {titleLen} / 60 chars (optimal 30–60)
                            </span>
                          </div>
                          <input
                            id="seo-site-title"
                            type="text"
                            value={config.seo.siteTitle}
                            onChange={(e) =>
                              setConfig((prev) => ({
                                ...prev,
                                seo: { ...prev.seo, siteTitle: e.target.value },
                              }))
                            }
                            placeholder="Toronto High Service Cleaners | GTA Home & Office Cleaning"
                            className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label htmlFor="seo-title-suffix" className="block text-xs font-semibold mb-1.5">
                            Inner Page Title Suffix
                          </label>
                          <input
                            id="seo-title-suffix"
                            type="text"
                            value={config.seo.titleSuffix}
                            onChange={(e) =>
                              setConfig((prev) => ({
                                ...prev,
                                seo: { ...prev.seo, titleSuffix: e.target.value },
                              }))
                            }
                            placeholder="Toronto High Service Cleaners"
                            className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm"
                          />
                          <p className="mt-1 text-[11px] text-[#77727A]">
                            Inner pages render as: Pricing &amp; Calculator |{' '}
                            {config.seo.titleSuffix.trim() || config.businessName}
                          </p>
                        </div>

                        <div className="sm:col-span-2">
                          <div className="flex items-center justify-between mb-1.5">
                            <label htmlFor="seo-meta-desc" className="text-xs font-semibold">
                              Site-Wide Meta Description (&lt;meta name=&quot;description&quot;&gt;)
                            </label>
                            <span
                              className={`text-[11px] tabular-nums font-medium ${
                                descLen >= 120 && descLen <= 160
                                  ? 'text-emerald-700'
                                  : descLen > 160
                                    ? 'text-[#D9364F]'
                                    : 'text-[#77727A]'
                              }`}
                            >
                              {descLen} / 160 chars (optimal 120–160)
                            </span>
                          </div>
                          <textarea
                            id="seo-meta-desc"
                            rows={3}
                            value={config.seo.metaDescription}
                            onChange={(e) =>
                              setConfig((prev) => ({
                                ...prev,
                                seo: { ...prev.seo, metaDescription: e.target.value },
                              }))
                            }
                            placeholder="Summarize your GTA cleaning services in 1–2 clear sentences..."
                            className="w-full rounded-lg border border-[#ECE6EA] p-3 text-sm"
                          />
                        </div>
                      </div>
                    </div>

                    {/* 2. Site-Wide SEO Meta Keywords (Tag-Based + Multi-Select) */}
                    <div className="space-y-4 border-t border-[#ECE6EA] pt-6">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[#25232A]">
                          <Tag className="h-4 w-4 text-[#E85D91]" aria-hidden="true" />
                          <span>Site-Wide Meta Keywords</span>
                        </div>
                        <div className="flex items-center gap-3 text-[11px] text-[#77727A] tabular-nums">
                          <span>{config.seo.metaKeywords.length} active</span>
                          {config.seo.metaKeywords.length > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                setConfig((prev) => ({
                                  ...prev,
                                  seo: { ...prev.seo, metaKeywords: [] },
                                }))
                              }
                              className="font-medium text-[#D9364F] hover:underline cursor-pointer"
                            >
                              Clear all
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="space-y-3">
                        {/* Tag Input Box */}
                        <div className="rounded-lg border border-[#ECE6EA] bg-white p-2.5 focus-within:border-[#E85D91] transition-colors">
                          {config.seo.metaKeywords.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mb-2">
                              {config.seo.metaKeywords.map((kw) => (
                                <span
                                  key={kw}
                                  className="inline-flex items-center gap-1.5 rounded-md border border-[#F2D5E0] bg-[#FFF3F7] px-2.5 py-1 text-xs font-medium text-[#25232A]"
                                >
                                  <span>{kw}</span>
                                  <button
                                    type="button"
                                    onClick={() => handleToggleKeyword(kw)}
                                    aria-label={`Remove keyword ${kw}`}
                                    className="text-[#77727A] hover:text-[#D9364F] cursor-pointer"
                                  >
                                    <X className="h-3 w-3" aria-hidden="true" />
                                  </button>
                                </span>
                              ))}
                            </div>
                          )}
                          <div className="flex items-center gap-2">
                            <input
                              id="seo-keywords-input"
                              type="text"
                              value={keywordInput}
                              onChange={(e) => setKeywordInput(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ',') {
                                  e.preventDefault();
                                  handleAddKeywords(keywordInput);
                                } else if (
                                  e.key === 'Backspace' &&
                                  !keywordInput &&
                                  config.seo.metaKeywords.length > 0
                                ) {
                                  setConfig((prev) => ({
                                    ...prev,
                                    seo: {
                                      ...prev.seo,
                                      metaKeywords: prev.seo.metaKeywords.slice(0, -1),
                                    },
                                  }));
                                }
                              }}
                              placeholder="Type a keyword and press Enter (or comma-separated list)..."
                              className="h-8 flex-1 bg-transparent px-1 text-sm focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => handleAddKeywords(keywordInput)}
                              disabled={!keywordInput.trim()}
                              className="inline-flex items-center gap-1 rounded-md border border-[#ECE6EA] bg-[#FAF8F9] px-2.5 py-1 text-xs font-semibold text-[#25232A] hover:border-[#E85D91] hover:text-[#D9364F] disabled:opacity-45 cursor-pointer whitespace-nowrap"
                            >
                              <Plus className="h-3 w-3" aria-hidden="true" />
                              <span>Add</span>
                            </button>
                          </div>
                        </div>

                        {/* Multi-Select Suggested GTA Keywords */}
                        <div>
                          <p className="text-[11px] font-medium text-[#77727A] mb-2">
                            Quick multi-select GTA keywords:
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {SUGGESTED_SEO_KEYWORDS.map((suggestion) => {
                              const isSelected = activeKeywordsLower.has(suggestion.toLowerCase());
                              return (
                                <button
                                  key={suggestion}
                                  type="button"
                                  onClick={() => handleToggleKeyword(suggestion)}
                                  aria-pressed={isSelected}
                                  className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'border-[#D9364F] bg-[#FFF3F7] text-[#D9364F]'
                                      : 'border-[#ECE6EA] bg-white text-[#77727A] hover:border-[#E85D91] hover:text-[#25232A]'
                                  }`}
                                >
                                  {isSelected ? (
                                    <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
                                  ) : (
                                    <Plus className="h-3 w-3 shrink-0" aria-hidden="true" />
                                  )}
                                  <span>{suggestion}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 3. Canonical URLs & Per-Page Meta Overrides */}
                    <div
                      ref={overridePanelRef}
                      className="space-y-4 border-t border-[#ECE6EA] pt-6"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[#25232A]">
                          <Link2 className="h-4 w-4 text-[#E85D91]" aria-hidden="true" />
                          <span>Per-Page Meta &amp; Canonical Overrides</span>
                        </div>
                        <span className="text-[11px] text-[#77727A] tabular-nums">
                          {activeOverridePaths.length} page
                          {activeOverridePaths.length === 1 ? '' : 's'} customized
                        </span>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label
                            htmlFor="seo-canonical-base"
                            className="block text-xs font-semibold mb-1.5"
                          >
                            Site-Wide Canonical Base URL
                          </label>
                          <input
                            id="seo-canonical-base"
                            type="url"
                            value={config.seo.canonicalBaseUrl}
                            onChange={(e) =>
                              setConfig((prev) => ({
                                ...prev,
                                seo: { ...prev.seo, canonicalBaseUrl: e.target.value },
                              }))
                            }
                            placeholder="https://torontohighservicecleaners.ca"
                            className={`h-10 w-full rounded-lg border px-3 text-sm ${
                              baseOriginValid ? 'border-[#ECE6EA]' : 'border-[#D9364F]'
                            }`}
                          />
                          {!baseOriginValid ? (
                            <p className="mt-1 text-[11px] text-[#D9364F]">
                              Enter a valid origin starting with https:// or http:// (no path).
                            </p>
                          ) : (
                            <p className="mt-1 text-[11px] text-[#77727A]">
                              Used as the default canonical origin for every route unless overridden
                              below.
                            </p>
                          )}
                        </div>

                        {/* Per-Page Selector & Title / Description / Canonical Override Inputs */}
                        <div className="rounded-xl border border-[#ECE6EA] bg-[#FAF8F9] p-4 space-y-3.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#25232A]">
                              Override Specific Page SEO
                            </span>
                            <div
                              role="group"
                              aria-label="Override page category"
                              className="inline-flex flex-wrap rounded-lg border border-[#ECE6EA] bg-white p-0.5"
                            >
                              {(
                                [
                                  { id: 'core', label: 'Core' },
                                  { id: 'blog', label: 'Blog' },
                                  { id: 'locations', label: 'Locations' },
                                  { id: 'services', label: 'Services' },
                                  { id: 'resources', label: 'Resources' },
                                ] as const
                              ).map((scope) => (
                                <button
                                  key={scope.id}
                                  type="button"
                                  onClick={() => {
                                    setCanonicalScope(scope.id);
                                    const firstPath = pagesByScope[scope.id]?.[0]?.path || '/';
                                    setSelectedCanonicalPath(firstPath);
                                  }}
                                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                                    canonicalScope === scope.id
                                      ? 'bg-[#FFF3F7] text-[#D9364F]'
                                      : 'text-[#77727A] hover:text-[#25232A]'
                                  }`}
                                >
                                  {scope.label}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div>
                              <label
                                htmlFor="seo-canonical-target"
                                className="block text-[11px] font-semibold text-[#77727A] mb-1"
                              >
                                Select Target Page
                              </label>
                              <select
                                id="seo-canonical-target"
                                value={activeCanonicalPath}
                                onChange={(e) => setSelectedCanonicalPath(e.target.value)}
                                className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                              >
                                {scopeTargets.map((item) => {
                                  const hasCustom = overriddenPathSet.has(item.path);
                                  return (
                                    <option key={item.path} value={item.path}>
                                      {item.label}
                                      {hasCustom ? ' [Custom SEO]' : ''}
                                    </option>
                                  );
                                })}
                              </select>
                            </div>

                            {/* Custom Per-Page Meta Title */}
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <label
                                  htmlFor="seo-page-title-override"
                                  className="text-[11px] font-semibold text-[#77727A]"
                                >
                                  Custom Meta Title Override
                                </label>
                                <span className="text-[11px] text-[#77727A] tabular-nums">
                                  {(
                                    currentCustomTitle.trim() ||
                                    activePageSnapshot?.effectiveTitle ||
                                    ''
                                  ).length}{' '}
                                  chars
                                  {currentCustomTitle.trim() && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleSetPageMetaOverride(activeCanonicalPath, 'title', '')
                                      }
                                      className="ml-2 font-medium text-[#D9364F] hover:underline cursor-pointer"
                                    >
                                      Reset
                                    </button>
                                  )}
                                </span>
                              </div>
                              <input
                                id="seo-page-title-override"
                                type="text"
                                value={currentCustomTitle}
                                onChange={(e) =>
                                  handleSetPageMetaOverride(
                                    activeCanonicalPath,
                                    'title',
                                    e.target.value
                                  )
                                }
                                placeholder={activePageSnapshot?.effectiveTitle || ''}
                                className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                              />
                            </div>

                            {/* Custom Per-Page Meta Description */}
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <label
                                  htmlFor="seo-page-desc-override"
                                  className="text-[11px] font-semibold text-[#77727A]"
                                >
                                  Custom Meta Description Override
                                </label>
                                <span className="text-[11px] text-[#77727A] tabular-nums">
                                  {(
                                    currentCustomDesc.trim() ||
                                    activePageSnapshot?.effectiveDescription ||
                                    ''
                                  ).length}{' '}
                                  chars
                                  {currentCustomDesc.trim() && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleSetPageMetaOverride(
                                          activeCanonicalPath,
                                          'description',
                                          ''
                                        )
                                      }
                                      className="ml-2 font-medium text-[#D9364F] hover:underline cursor-pointer"
                                    >
                                      Reset
                                    </button>
                                  )}
                                </span>
                              </div>
                              <textarea
                                id="seo-page-desc-override"
                                rows={2}
                                value={currentCustomDesc}
                                onChange={(e) =>
                                  handleSetPageMetaOverride(
                                    activeCanonicalPath,
                                    'description',
                                    e.target.value
                                  )
                                }
                                placeholder={activePageSnapshot?.effectiveDescription || ''}
                                className="w-full rounded-lg border border-[#ECE6EA] bg-white p-2.5 text-sm"
                              />
                            </div>

                            {/* Custom Per-Page Canonical URL */}
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <label
                                  htmlFor="seo-canonical-override"
                                  className="text-[11px] font-semibold text-[#77727A]"
                                >
                                  Custom Canonical URL for{' '}
                                  <span className="font-mono text-[#25232A]">
                                    {activeCanonicalPath}
                                  </span>
                                </label>
                                {currentCustomCanonical.trim() && (
                                  <button
                                    type="button"
                                    onClick={() => handleSetPageCanonical(activeCanonicalPath, '')}
                                    className="text-[11px] font-medium text-[#D9364F] hover:underline cursor-pointer"
                                  >
                                    Clear Override
                                  </button>
                                )}
                              </div>
                              <input
                                id="seo-canonical-override"
                                type="text"
                                value={currentCustomCanonical}
                                onChange={(e) =>
                                  handleSetPageCanonical(activeCanonicalPath, e.target.value)
                                }
                                placeholder={defaultCanonicalForTarget}
                                className={`h-10 w-full rounded-lg border bg-white px-3 text-sm ${
                                  canonicalInputValid ? 'border-[#ECE6EA]' : 'border-[#D9364F]'
                                }`}
                              />
                              {!canonicalInputValid ? (
                                <p className="mt-1 text-[11px] text-[#D9364F]">
                                  Must start with https://, http://, or a single leading slash (/).
                                </p>
                              ) : (
                                <p className="mt-1 text-[11px] text-[#77727A] truncate">
                                  Active &lt;link rel=&quot;canonical&quot;&gt;:{' '}
                                  <span className="font-medium text-[#25232A]">
                                    {resolvedPreviewCanonical}
                                  </span>
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Active Overrides Summary List */}
                          {activeOverridePaths.length > 0 && (
                            <div className="border-t border-[#ECE6EA] pt-3 space-y-2">
                              <p className="text-[11px] font-semibold text-[#25232A]">
                                Active Per-Page SEO Overrides ({activeOverridePaths.length})
                              </p>
                              <div className="max-h-48 overflow-y-auto space-y-1.5 pr-0.5">
                                {activeOverridePaths.map((overridePath) => {
                                  const meta = allLabelLookup.get(overridePath);
                                  const customCan = config.seo.pageCanonicals?.[overridePath];
                                  const customMeta = config.seo.pageMetaOverrides?.[overridePath];
                                  const tags: string[] = [];
                                  if (customMeta?.title) tags.push('Title');
                                  if (customMeta?.description) tags.push('Description');
                                  if (customCan) tags.push('Canonical');

                                  return (
                                    <div
                                      key={overridePath}
                                      className="flex items-center justify-between gap-2 rounded-lg border border-[#ECE6EA] bg-white px-3 py-2 text-xs"
                                    >
                                      <button
                                        type="button"
                                        onClick={() => {
                                          if (meta) setCanonicalScope(meta.scope);
                                          setSelectedCanonicalPath(overridePath);
                                        }}
                                        className="min-w-0 flex-1 text-left cursor-pointer group"
                                      >
                                        <span className="block font-medium text-[#25232A] group-hover:text-[#D9364F] truncate">
                                          {meta?.label || overridePath}
                                        </span>
                                        <span className="block text-[11px] text-[#77727A] truncate">
                                          {tags.join(' · ')}
                                          {customCan ? ` | ${customCan}` : ''}
                                        </span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          handleSetPageCanonical(overridePath, '');
                                          handleSetPageMetaOverride(overridePath, 'title', '');
                                          handleSetPageMetaOverride(
                                            overridePath,
                                            'description',
                                            ''
                                          );
                                        }}
                                        aria-label={`Remove SEO overrides for ${overridePath}`}
                                        className="p-1 text-[#77727A] hover:text-[#D9364F] cursor-pointer shrink-0"
                                      >
                                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                                      </button>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* 3B. Bulk CSV Upload for Blog & Location Pages */}
                    <SeoCsvImporter config={config} onApplyRows={handleBulkCsvImport} />

                    {/* 4. Social Media & OpenGraph Tags */}
                    <div className="space-y-4 border-t border-[#ECE6EA] pt-6">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#25232A]">
                        <Share2 className="h-4 w-4 text-[#E85D91]" aria-hidden="true" />
                        <span>OpenGraph &amp; Social Media Tags</span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2">
                          <label htmlFor="seo-og-title" className="block text-xs font-semibold mb-1.5">
                            OpenGraph Title (og:title &amp; twitter:title)
                          </label>
                          <input
                            id="seo-og-title"
                            type="text"
                            value={config.seo.ogTitle}
                            onChange={(e) =>
                              setConfig((prev) => ({
                                ...prev,
                                seo: { ...prev.seo, ogTitle: e.target.value },
                              }))
                            }
                            placeholder="Leave blank to inherit Site-Wide Default Title"
                            className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label htmlFor="seo-og-desc" className="block text-xs font-semibold mb-1.5">
                            OpenGraph Description (og:description &amp; twitter:description)
                          </label>
                          <textarea
                            id="seo-og-desc"
                            rows={3}
                            value={config.seo.ogDescription}
                            onChange={(e) =>
                              setConfig((prev) => ({
                                ...prev,
                                seo: { ...prev.seo, ogDescription: e.target.value },
                              }))
                            }
                            placeholder="Leave blank to inherit Site-Wide Meta Description"
                            className="w-full rounded-lg border border-[#ECE6EA] p-3 text-sm"
                          />
                        </div>

                        <div>
                          <label htmlFor="seo-og-site-name" className="block text-xs font-semibold mb-1.5">
                            OpenGraph Site Name (og:site_name)
                          </label>
                          <input
                            id="seo-og-site-name"
                            type="text"
                            value={config.seo.ogSiteName}
                            onChange={(e) =>
                              setConfig((prev) => ({
                                ...prev,
                                seo: { ...prev.seo, ogSiteName: e.target.value },
                              }))
                            }
                            className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label htmlFor="seo-og-type" className="block text-xs font-semibold mb-1.5">
                              og:type
                            </label>
                            <select
                              id="seo-og-type"
                              value={config.seo.ogType}
                              onChange={(e) =>
                                setConfig((prev) => ({
                                  ...prev,
                                  seo: {
                                    ...prev.seo,
                                    ogType: e.target.value as 'website' | 'article',
                                  },
                                }))
                              }
                              className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-2.5 text-sm"
                            >
                              <option value="website">website</option>
                              <option value="article">article</option>
                            </select>
                          </div>

                          <div>
                            <label htmlFor="seo-twitter-card" className="block text-xs font-semibold mb-1.5">
                              twitter:card
                            </label>
                            <select
                              id="seo-twitter-card"
                              value={config.seo.twitterCard}
                              onChange={(e) =>
                                setConfig((prev) => ({
                                  ...prev,
                                  seo: {
                                    ...prev.seo,
                                    twitterCard: e.target.value as 'summary_large_image' | 'summary',
                                  },
                                }))
                              }
                              className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-2.5 text-sm"
                            >
                              <option value="summary_large_image">summary_large_image</option>
                              <option value="summary">summary</option>
                            </select>
                          </div>
                        </div>

                        <div className="sm:col-span-2 space-y-2.5">
                          <label htmlFor="seo-og-image" className="block text-xs font-semibold">
                            Social Share Image (og:image &amp; twitter:image)
                          </label>
                          <input
                            id="seo-og-image"
                            type="text"
                            value={config.seo.ogImage}
                            onChange={(e) =>
                              setConfig((prev) => ({
                                ...prev,
                                seo: { ...prev.seo, ogImage: e.target.value },
                              }))
                            }
                            placeholder="/src/assets/images/... or https://..."
                            className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm"
                          />

                          {/* Visual Thumbnail Picker */}
                          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                            {imagePresets.map((preset) => {
                              const selected = config.seo.ogImage === preset.value;
                              return (
                                <button
                                  key={preset.value}
                                  type="button"
                                  onClick={() =>
                                    setConfig((prev) => ({
                                      ...prev,
                                      seo: { ...prev.seo, ogImage: preset.value },
                                    }))
                                  }
                                  className={`group relative overflow-hidden rounded-lg border text-left transition-colors cursor-pointer ${
                                    selected
                                      ? 'border-[#D9364F] ring-1 ring-[#D9364F]'
                                      : 'border-[#ECE6EA] hover:border-[#E85D91]'
                                  }`}
                                >
                                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#FFF3F7]">
                                    <img
                                      src={preset.value}
                                      alt={preset.label}
                                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                                    />
                                  </div>
                                  <span
                                    className={`block px-1.5 py-1 text-[10px] font-medium truncate ${
                                      selected ? 'bg-[#FFF3F7] text-[#D9364F]' : 'bg-white text-[#77727A]'
                                    }`}
                                  >
                                    {preset.label}
                                  </span>
                                  {selected && (
                                    <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#D9364F] text-white">
                                      <Check className="h-2.5 w-2.5" aria-hidden="true" />
                                    </span>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Sticky Real-Time Google Search & Social Card Previews */}
                  <aside className="lg:col-span-5 lg:sticky lg:top-6">
                    <SeoPreviews
                      seo={config.seo}
                      businessName={config.businessName}
                      canonicalUrl={resolvedPreviewCanonical}
                      previewTitle={
                        activeCanonicalPath === '/'
                          ? currentCustomTitle || config.seo.siteTitle
                          : currentCustomTitle || activePageSnapshot?.effectiveTitle
                      }
                      previewDescription={
                        activeCanonicalPath === '/'
                          ? currentCustomDesc || config.seo.metaDescription
                          : currentCustomDesc || activePageSnapshot?.effectiveDescription
                      }
                      previewPathLabel={activeCanonicalPath}
                    />
                  </aside>
                </div>

                {/* 5. Automated Site-Wide SEO Audit Section */}
                <SeoAuditPanel
                  report={seoAuditReport}
                  onFixPath={handleJumpToFixPage}
                  onClearOrphanCanonical={(orphanPath) => {
                    handleSetPageCanonical(orphanPath, '');
                    flash(`Removed stale canonical override for ${orphanPath}.`);
                  }}
                />
              </div>
            );
          })()}

          {tab === 'pricing' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-sm font-semibold mb-3">Base Prices by Property Type (CAD)</h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(['house', 'condo', 'apartment', 'small-office'] as PropertyType[]).map((pt) => (
                    <div key={pt}>
                      <label className="block text-xs text-[#77727A] mb-1">
                        {PROPERTY_TYPE_LABELS[pt]}
                      </label>
                      <input
                        type="number"
                        min={50}
                        max={1000}
                        value={config.pricing.propertyBasePrices[pt]}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            pricing: {
                              ...prev.pricing,
                              propertyBasePrices: {
                                ...prev.pricing.propertyBasePrices,
                                [pt]: Math.max(50, Number(e.target.value) || 0),
                              },
                            },
                          }))
                        }
                        className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm tabular-nums"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs text-[#77727A] mb-1">Per Extra Bedroom ($)</label>
                  <input
                    type="number"
                    value={config.pricing.perBedroomPrice}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        pricing: { ...prev.pricing, perBedroomPrice: Number(e.target.value) || 0 },
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#77727A] mb-1">Per Extra Bath ($)</label>
                  <input
                    type="number"
                    value={config.pricing.perBathroomPrice}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        pricing: { ...prev.pricing, perBathroomPrice: Number(e.target.value) || 0 },
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#77727A] mb-1">Range +/- (%)</label>
                  <input
                    type="number"
                    value={config.pricing.rangeVariancePercent}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        pricing: {
                          ...prev.pricing,
                          rangeVariancePercent: Math.max(0, Math.min(30, Number(e.target.value) || 0)),
                        },
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm tabular-nums"
                  />
                </div>
              </div>

              <div>
                <h2 className="text-sm font-semibold mb-3">Recurring Frequency Discounts (%)</h2>
                <div className="grid grid-cols-3 gap-3">
                  {(['weekly', 'biweekly', 'monthly'] as CleaningFrequency[]).map((f) => (
                    <div key={f}>
                      <label className="block text-xs text-[#77727A] mb-1">
                        {config.pricing.frequencyLabels[f]} (%)
                      </label>
                      <input
                        type="number"
                        value={config.pricing.frequencyDiscounts[f]}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            pricing: {
                              ...prev.pricing,
                              frequencyDiscounts: {
                                ...prev.pricing.frequencyDiscounts,
                                [f]: Math.max(0, Math.min(40, Number(e.target.value) || 0)),
                              },
                            },
                          }))
                        }
                        className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm tabular-nums"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-sm font-semibold mb-3">Cleaning Type Multipliers</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(Object.keys(config.pricing.cleaningTypeMultipliers) as CleaningType[]).map(
                    (ct) => (
                      <div key={ct} className="flex items-center justify-between gap-2 rounded-lg border border-[#ECE6EA] px-3 py-2">
                        <span className="text-xs">{config.pricing.cleaningTypeLabels[ct]}</span>
                        <input
                          type="number"
                          step={0.05}
                          value={config.pricing.cleaningTypeMultipliers[ct]}
                          onChange={(e) =>
                            setConfig((prev) => ({
                              ...prev,
                              pricing: {
                                ...prev.pricing,
                                cleaningTypeMultipliers: {
                                  ...prev.pricing.cleaningTypeMultipliers,
                                  [ct]: Number(e.target.value) || 1,
                                },
                              },
                            }))
                          }
                          className="h-8 w-20 rounded border border-[#ECE6EA] px-2 text-sm tabular-nums"
                        />
                      </div>
                    )
                  )}
                </div>
              </div>

              <div>
                <h2 className="text-sm font-semibold mb-3">Optional Extra Prices (CAD)</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {config.pricing.extras.map((extra) => (
                    <div
                      key={extra.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#ECE6EA] px-3 py-2"
                    >
                      <span className="text-sm">{extra.label}</span>
                      <input
                        type="number"
                        value={extra.price}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            pricing: {
                              ...prev.pricing,
                              extras: prev.pricing.extras.map((item) =>
                                item.id === extra.id
                                  ? { ...item, price: Number(e.target.value) || 0 }
                                  : item
                              ),
                            },
                          }))
                        }
                        className="h-9 w-24 rounded-lg border border-[#ECE6EA] px-2.5 text-sm tabular-nums"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'coverage' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-sm font-semibold mb-3">Approved Services (12)</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SERVICES.map((svc) => (
                    <label
                      key={svc.slug}
                      className="flex items-center justify-between rounded-lg border border-[#ECE6EA] px-3.5 py-2.5 text-sm cursor-pointer"
                    >
                      <span>{svc.name}</span>
                      <input
                        type="checkbox"
                        checked={config.enabledServices[svc.slug] !== false}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            enabledServices: {
                              ...prev.enabledServices,
                              [svc.slug]: e.target.checked,
                            },
                          }))
                        }
                        className="h-4 w-4 accent-[#D9364F]"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-sm font-semibold mb-3">GTA Locations (13)</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {LOCATIONS.map((loc) => (
                    <label
                      key={loc.slug}
                      className="flex items-center justify-between rounded-lg border border-[#ECE6EA] px-3.5 py-2.5 text-sm cursor-pointer"
                    >
                      <span>{loc.name}</span>
                      <input
                        type="checkbox"
                        checked={config.enabledLocations[loc.slug] !== false}
                        onChange={(e) =>
                          setConfig((prev) => ({
                            ...prev,
                            enabledLocations: {
                              ...prev.enabledLocations,
                              [loc.slug]: e.target.checked,
                            },
                          }))
                        }
                        className="h-4 w-4 accent-[#D9364F]"
                      />
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'reviews' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddReview}
                className="rounded-xl border border-[#ECE6EA] bg-[#FFF3F7]/50 p-5 space-y-3"
              >
                <h2 className="text-sm font-semibold">Add Verified Customer Review</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="rev-name" className="block text-[11px] font-semibold text-[#77727A] mb-1">
                      Customer Name
                    </label>
                    <input
                      id="rev-name"
                      type="text"
                      required
                      placeholder="Customer name"
                      value={newReviewName}
                      onChange={(e) => setNewReviewName(e.target.value)}
                      className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rev-area" className="block text-[11px] font-semibold text-[#77727A] mb-1">
                      GTA Area
                    </label>
                    <input
                      id="rev-area"
                      type="text"
                      placeholder="GTA area"
                      value={newReviewArea}
                      onChange={(e) => setNewReviewArea(e.target.value)}
                      className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rev-service" className="block text-[11px] font-semibold text-[#77727A] mb-1">
                      Service
                    </label>
                    <select
                      id="rev-service"
                      value={newReviewService}
                      onChange={(e) => setNewReviewService(e.target.value)}
                      className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.slug}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="rev-rating" className="block text-[11px] font-semibold text-[#77727A] mb-1">
                      Star Rating (1-5)
                    </label>
                    <select
                      id="rev-rating"
                      value={newReviewRating}
                      onChange={(e) => setNewReviewRating(Number(e.target.value))}
                      className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm tabular-nums"
                    >
                      {[5, 4, 3, 2, 1].map((r) => (
                        <option key={r} value={r}>
                          {r} Stars
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="rev-satisfaction" className="block text-[11px] font-semibold text-[#77727A] mb-1">
                      Client Satisfaction (1-100)
                    </label>
                    <input
                      id="rev-satisfaction"
                      type="number"
                      min={1}
                      max={100}
                      required
                      value={newReviewSatisfaction}
                      onChange={(e) =>
                        setNewReviewSatisfaction(
                          Math.max(1, Math.min(100, Number(e.target.value) || 1))
                        )
                      }
                      className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="rev-quality" className="block text-[11px] font-semibold text-[#77727A] mb-1">
                      Service Quality (1-100)
                    </label>
                    <input
                      id="rev-quality"
                      type="number"
                      min={1}
                      max={100}
                      required
                      value={newReviewQuality}
                      onChange={(e) =>
                        setNewReviewQuality(
                          Math.max(1, Math.min(100, Number(e.target.value) || 1))
                        )
                      }
                      className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="rev-text" className="block text-[11px] font-semibold text-[#77727A] mb-1">
                    Customer Review Text
                  </label>
                  <textarea
                    id="rev-text"
                    required
                    rows={3}
                    placeholder="Exact customer review text..."
                    value={newReviewText}
                    onChange={(e) => setNewReviewText(e.target.value)}
                    className="w-full rounded-lg border border-[#ECE6EA] bg-white p-3 text-sm"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#D9364F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#BD2840] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Review</span>
                  </button>
                </div>
              </form>

              <div className="space-y-2.5">
                {config.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="flex items-start justify-between gap-4 rounded-lg border border-[#ECE6EA] p-4"
                  >
                    <div className="text-xs space-y-1">
                      <p className="font-semibold text-[#25232A] tabular-nums">
                        {rev.customerName} &middot; {rev.area} &middot; {rev.rating}/5
                      </p>
                      <p className="text-[#77727A]">{rev.text}</p>
                      <p className="text-[11px] text-[#77727A] tabular-nums">
                        {rev.serviceName} &middot; {rev.date} &middot; Client Satisfaction:{' '}
                        {rev.clientSatisfaction}/100 &middot; Service Quality:{' '}
                        {rev.serviceQuality}/100
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setConfig((prev) => ({
                          ...prev,
                          reviews: prev.reviews.filter((r) => r.id !== rev.id),
                        }))
                      }
                      aria-label={`Remove review by ${rev.customerName}`}
                      className="text-[#77727A] hover:text-[#D9364F] p-1 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'faqs' && (
            <FaqManagerTab
              faqs={config.faqs}
              onChangeFaqs={(nextFaqs) =>
                setConfig((prev) => ({
                  ...prev,
                  faqs: nextFaqs,
                }))
              }
              onNotify={flash}
            />
          )}

          {tab === 'blog' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddBlogPost}
                className="rounded-xl border border-[#ECE6EA] bg-[#FFF3F7]/50 p-5 space-y-3"
              >
                <h2 className="text-sm font-semibold">Publish Blog Article</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Article headline"
                    value={newPostTitle}
                    onChange={(e) => setNewPostTitle(e.target.value)}
                    className="sm:col-span-2 h-10 rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                  />
                  <select
                    value={newPostCategory}
                    onChange={(e) =>
                      setNewPostCategory(e.target.value as BlogArticle['category'])
                    }
                    className="h-10 rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                  >
                    <option value="Home Care">Home Care</option>
                    <option value="Pricing">Pricing</option>
                    <option value="Checklists">Checklists</option>
                    <option value="Moving">Moving</option>
                    <option value="Short-Term Rentals">Short-Term Rentals</option>
                  </select>
                </div>
                <input
                  type="text"
                  placeholder="Short excerpt"
                  value={newPostExcerpt}
                  onChange={(e) => setNewPostExcerpt(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                />
                <input
                  type="text"
                  placeholder="Custom canonical URL override (optional, e.g. https://...)"
                  value={newPostCanonical}
                  onChange={(e) => setNewPostCanonical(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                />
                <textarea
                  required
                  rows={5}
                  placeholder="Write paragraphs separated by blank lines..."
                  value={newPostBody}
                  onChange={(e) => setNewPostBody(e.target.value)}
                  className="w-full rounded-lg border border-[#ECE6EA] bg-white p-3 text-sm"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#D9364F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#BD2840] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Publish Article</span>
                  </button>
                </div>
              </form>

              <div className="space-y-2.5">
                {config.blogArticles.map((art) => {
                  const blogPath = `/blog/${art.slug}`;
                  const customCanonical = config.seo.pageCanonicals?.[blogPath] || art.canonicalUrl;
                  return (
                    <div
                      key={art.slug}
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#ECE6EA] px-4 py-3 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-medium truncate">{art.title}</p>
                        <p className="text-xs text-[#77727A]">
                          {art.category} &middot; {art.publishedAt} &middot; {art.readTime}
                          {customCanonical ? ` · Canonical: ${customCanonical}` : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setCanonicalScope('blog');
                            setSelectedCanonicalPath(blogPath);
                            setTab('seo');
                          }}
                          className="rounded-md border border-[#ECE6EA] px-2.5 py-1 text-[11px] font-medium text-[#77727A] hover:border-[#E85D91] hover:text-[#D9364F] cursor-pointer"
                        >
                          Canonical
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfig((prev) => ({
                              ...prev,
                              blogArticles: prev.blogArticles.filter((a) => a.slug !== art.slug),
                            }))
                          }
                          aria-label={`Delete ${art.title}`}
                          className="text-[#77727A] hover:text-[#D9364F] p-1 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'policies' && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Satisfaction Guarantee Wording
                </label>
                <textarea
                  rows={4}
                  value={config.satisfactionGuaranteeWording}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      satisfactionGuaranteeWording: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-[#ECE6EA] p-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Cancellation Policy Wording
                </label>
                <textarea
                  rows={4}
                  value={config.cancellationPolicyWording}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      cancellationPolicyWording: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-[#ECE6EA] p-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Pricing Estimate Disclaimer
                </label>
                <textarea
                  rows={3}
                  value={config.pricing.disclaimer}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      pricing: { ...prev.pricing, disclaimer: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-[#ECE6EA] p-3 text-sm"
                />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
