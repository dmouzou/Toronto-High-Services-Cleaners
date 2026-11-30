import React, { useState } from 'react';
import { Download, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import type { BlogArticle } from '../data/blog';
import { SITE_IMAGES } from '../data/images';
import { LOCATIONS } from '../data/locations';
import { SERVICES } from '../data/services';
import type { CustomerReview } from '../data/siteConfig';
import {
  PROPERTY_TYPE_LABELS,
  type CleaningFrequency,
  type CleaningType,
  type PropertyType,
} from '../shared/pricing';

type ManagerTab = 'general' | 'pricing' | 'coverage' | 'reviews' | 'blog' | 'policies';

export const SiteManagerDrawer: React.FC = () => {
  const { config, updateConfig, resetConfig, isManagerOpen, setManagerOpen } = useSite();
  const [tab, setTab] = useState<ManagerTab>('general');
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  // Quick Add Review state
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewArea, setNewReviewArea] = useState('Toronto');
  const [newReviewService, setNewReviewService] = useState('house-cleaning');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewSource, setNewReviewSource] = useState('Verified Google Review');
  const [newReviewText, setNewReviewText] = useState('');

  // Quick Add Blog Post state
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostCategory, setNewPostCategory] = useState<BlogArticle['category']>('Home Care');
  const [newPostExcerpt, setNewPostExcerpt] = useState('');
  const [newPostBody, setNewPostBody] = useState('');

  if (!isManagerOpen) return null;

  const flash = (msg: string) => {
    setStatusNotice(msg);
    window.setTimeout(() => setStatusNotice(null), 2800);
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
      date: new Date().toLocaleDateString('en-CA', { month: 'long', year: 'numeric' }),
      source: newReviewSource.trim() || 'Verified Customer Review',
      text: newReviewText.trim(),
      isPlaceholderSample: false,
    };
    updateConfig((prev) => ({ ...prev, reviews: [entry, ...prev.reviews] }));
    setNewReviewName('');
    setNewReviewText('');
    flash('Added customer review.');
  };

  const handleAddBlogPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostBody.trim()) return;
    const slug = newPostTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const today = new Date().toISOString().split('T')[0];
    const article: BlogArticle = {
      slug: slug || `article-${Date.now()}`,
      title: newPostTitle.trim(),
      category: newPostCategory,
      excerpt: newPostExcerpt.trim() || newPostBody.trim().slice(0, 140),
      featuredImage: SITE_IMAGES.heroHome,
      featuredImageAlt: newPostTitle.trim(),
      publishedAt: today,
      author: `${config.businessName} Editorial Team`,
      readTime: '4 min read',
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
    updateConfig((prev) => ({ ...prev, blogArticles: [article, ...prev.blogArticles] }));
    setNewPostTitle('');
    setNewPostExcerpt('');
    setNewPostBody('');
    flash('Published new blog article.');
  };

  const tabs: { id: ManagerTab; label: string }[] = [
    { id: 'general', label: 'Contact & Info' },
    { id: 'pricing', label: 'Pricing Rules' },
    { id: 'coverage', label: 'Services & Areas' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'blog', label: 'Blog Manager' },
    { id: 'policies', label: 'Policies & FAQs' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#25232A]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Site Manager Configuration Drawer"
    >
      <div className="flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#ECE6EA] px-6 py-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#25232A]">Site Manager</h2>
            <p className="text-xs text-[#77727A]">
              Update contact details, CAD pricing rules, coverage, reviews, blog articles, and policies live.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#ECE6EA] px-3 py-1.5 text-xs font-medium text-[#25232A] hover:bg-[#FFF3F7] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={() => {
                resetConfig();
                flash('Restored default configuration.');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#ECE6EA] px-3 py-1.5 text-xs font-medium text-[#25232A] hover:bg-[#FFF3F7] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={() => setManagerOpen(false)}
              aria-label="Close Site Manager"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#ECE6EA] text-[#25232A] hover:bg-[#FFF3F7] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="flex gap-1 overflow-x-auto border-b border-[#ECE6EA] bg-[#FFF3F7]/60 px-4 py-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                tab === t.id
                  ? 'bg-white text-[#D9364F] shadow-xs'
                  : 'text-[#77727A] hover:text-[#25232A]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {statusNotice && (
          <div className="bg-[#FFF3F7] border-b border-[#F2D5E0] px-6 py-2 text-xs font-medium text-[#D9364F]">
            {statusNotice}
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {tab === 'general' && (
            <div className="space-y-4">
              <p className="text-xs text-[#77727A]">
                Changes here update the top contact strip, header links, WhatsApp CTA, footer, and legal pages immediately.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#25232A] mb-1">
                    Main Phone (Display)
                  </label>
                  <input
                    type="text"
                    value={config.phoneDisplay}
                    onChange={(e) =>
                      updateConfig((prev) => ({
                        ...prev,
                        phoneDisplay: e.target.value,
                        phoneHref: `+1${e.target.value.replace(/\D/g, '').slice(-10)}`,
                      }))
                    }
                    className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#25232A] mb-1">
                    Business Email
                  </label>
                  <input
                    type="email"
                    value={config.email}
                    onChange={(e) => updateConfig((prev) => ({ ...prev, email: e.target.value }))}
                    className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#25232A] mb-1">
                    WhatsApp Number (Digits with Country Code)
                  </label>
                  <input
                    type="text"
                    value={config.whatsappNumber}
                    onChange={(e) =>
                      updateConfig((prev) => ({ ...prev, whatsappNumber: e.target.value }))
                    }
                    className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#25232A] mb-1">
                    Business Hours
                  </label>
                  <input
                    type="text"
                    value={config.businessHours}
                    onChange={(e) =>
                      updateConfig((prev) => ({ ...prev, businessHours: e.target.value }))
                    }
                    className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#25232A] mb-1">
                  Brand Tagline
                </label>
                <input
                  type="text"
                  value={config.tagline}
                  onChange={(e) => updateConfig((prev) => ({ ...prev, tagline: e.target.value }))}
                  className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#25232A] mb-1">
                  Top Strip Service Area Summary
                </label>
                <input
                  type="text"
                  value={config.serviceAreaSummary}
                  onChange={(e) =>
                    updateConfig((prev) => ({ ...prev, serviceAreaSummary: e.target.value }))
                  }
                  className="h-10 w-full rounded-lg border border-[#ECE6EA] px-3 text-sm"
                />
              </div>
            </div>
          )}

          {tab === 'pricing' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-[#25232A] mb-3">
                  Base Starting Prices by Property Type (CAD)
                </h3>
                <div className="grid grid-cols-2 gap-3">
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
                          updateConfig((prev) => ({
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
                    min={0}
                    max={200}
                    value={config.pricing.perBedroomPrice}
                    onChange={(e) =>
                      updateConfig((prev) => ({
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
                    min={0}
                    max={200}
                    value={config.pricing.perBathroomPrice}
                    onChange={(e) =>
                      updateConfig((prev) => ({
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
                    min={0}
                    max={30}
                    value={config.pricing.rangeVariancePercent}
                    onChange={(e) =>
                      updateConfig((prev) => ({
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
                <h3 className="text-sm font-semibold text-[#25232A] mb-3">
                  Recurring Frequency Discounts (%)
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {(['weekly', 'biweekly', 'monthly'] as CleaningFrequency[]).map((f) => (
                    <div key={f}>
                      <label className="block text-xs text-[#77727A] mb-1">
                        {config.pricing.frequencyLabels[f]} (%)
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={40}
                        value={config.pricing.frequencyDiscounts[f]}
                        onChange={(e) =>
                          updateConfig((prev) => ({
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
                <h3 className="text-sm font-semibold text-[#25232A] mb-3">
                  Cleaning Type Multipliers (e.g. 1.4 = +40%)
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {(Object.keys(config.pricing.cleaningTypeMultipliers) as CleaningType[]).map(
                    (ct) => (
                      <div key={ct} className="flex items-center justify-between gap-2">
                        <span className="text-xs text-[#25232A]">
                          {config.pricing.cleaningTypeLabels[ct]}
                        </span>
                        <input
                          type="number"
                          step={0.05}
                          min={0.5}
                          max={3}
                          value={config.pricing.cleaningTypeMultipliers[ct]}
                          onChange={(e) =>
                            updateConfig((prev) => ({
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
                          className="h-9 w-20 rounded-lg border border-[#ECE6EA] px-2 text-sm tabular-nums"
                        />
                      </div>
                    )
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#25232A] mb-3">
                  Optional Extra Prices (CAD)
                </h3>
                <div className="space-y-2.5">
                  {config.pricing.extras.map((extra) => (
                    <div
                      key={extra.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#ECE6EA] px-3 py-2"
                    >
                      <span className="text-sm text-[#25232A]">{extra.label}</span>
                      <input
                        type="number"
                        min={0}
                        max={500}
                        value={extra.price}
                        onChange={(e) =>
                          updateConfig((prev) => ({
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
                <h3 className="text-sm font-semibold text-[#25232A] mb-2">
                  Approved Service Availability (12)
                </h3>
                <p className="text-xs text-[#77727A] mb-3">
                  Disable any service temporarily if suitable provider coverage is paused.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SERVICES.map((svc) => {
                    const enabled = config.enabledServices[svc.slug] !== false;
                    return (
                      <label
                        key={svc.slug}
                        className="flex items-center justify-between rounded-lg border border-[#ECE6EA] px-3 py-2 text-sm cursor-pointer"
                      >
                        <span>{svc.name}</span>
                        <input
                          type="checkbox"
                          checked={enabled}
                          onChange={(e) =>
                            updateConfig((prev) => ({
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
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#25232A] mb-2">
                  GTA Location Coverage (13)
                </h3>
                <p className="text-xs text-[#77727A] mb-3">
                  Per Section 5.2, toggle areas off until provider coverage is confirmed.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {LOCATIONS.map((loc) => {
                    const enabled = config.enabledLocations[loc.slug] !== false;
                    return (
                      <label
                        key={loc.slug}
                        className="flex items-center justify-between rounded-lg border border-[#ECE6EA] px-3 py-2 text-sm cursor-pointer"
                      >
                        <span>{loc.name}</span>
                        <input
                          type="checkbox"
                          checked={enabled}
                          onChange={(e) =>
                            updateConfig((prev) => ({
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
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === 'reviews' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddReview}
                className="rounded-xl border border-[#ECE6EA] bg-[#FFF3F7]/50 p-4 space-y-3"
              >
                <h3 className="text-sm font-semibold text-[#25232A]">
                  Add Verified Customer Review
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Customer name (e.g. Sarah T.)"
                    value={newReviewName}
                    onChange={(e) => setNewReviewName(e.target.value)}
                    className="h-10 rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Area (e.g. North York)"
                    value={newReviewArea}
                    onChange={(e) => setNewReviewArea(e.target.value)}
                    className="h-10 rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                  />
                  <select
                    value={newReviewService}
                    onChange={(e) => setNewReviewService(e.target.value)}
                    className="h-10 rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Source attribution"
                    value={newReviewSource}
                    onChange={(e) => setNewReviewSource(e.target.value)}
                    className="h-10 rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                  />
                </div>
                <textarea
                  required
                  rows={3}
                  placeholder="Exact verified review text..."
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  className="w-full rounded-lg border border-[#ECE6EA] bg-white p-3 text-sm"
                />
                <div className="flex items-center justify-between">
                  <label className="text-xs text-[#77727A] flex items-center gap-2">
                    <span>Rating:</span>
                    <select
                      value={newReviewRating}
                      onChange={(e) => setNewReviewRating(Number(e.target.value))}
                      className="rounded border border-[#ECE6EA] bg-white px-2 py-1 text-sm text-[#25232A]"
                    >
                      {[5, 4, 3, 2, 1].map((r) => (
                        <option key={r} value={r}>
                          {r} Stars
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#D9364F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#BD2840] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Review</span>
                  </button>
                </div>
              </form>

              <div className="space-y-3">
                {config.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="flex items-start justify-between gap-4 rounded-lg border border-[#ECE6EA] p-3.5"
                  >
                    <div className="text-xs space-y-1">
                      <p className="font-semibold text-[#25232A]">
                        {rev.customerName} &middot; {rev.area} &middot; {rev.rating}/5
                      </p>
                      <p className="text-[#77727A]">{rev.text}</p>
                      <p className="text-[11px] text-[#77727A]">
                        {rev.date} &middot; {rev.source}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateConfig((prev) => ({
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

          {tab === 'blog' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddBlogPost}
                className="rounded-xl border border-[#ECE6EA] bg-[#FFF3F7]/50 p-4 space-y-3"
              >
                <h3 className="text-sm font-semibold text-[#25232A]">
                  Publish New Blog Article
                </h3>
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
                  placeholder="Short excerpt for blog index"
                  value={newPostExcerpt}
                  onChange={(e) => setNewPostExcerpt(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="Write article paragraphs (separate paragraphs with blank lines)..."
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
                <p className="text-xs font-semibold text-[#25232A]">
                  Published Articles ({config.blogArticles.length})
                </p>
                {config.blogArticles.map((art) => (
                  <div
                    key={art.slug}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[#ECE6EA] px-3.5 py-2.5 text-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-[#25232A] truncate">{art.title}</p>
                      <p className="text-xs text-[#77727A]">
                        {art.category} &middot; {art.publishedAt}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        updateConfig((prev) => ({
                          ...prev,
                          blogArticles: prev.blogArticles.filter((a) => a.slug !== art.slug),
                        }))
                      }
                      aria-label={`Delete ${art.title}`}
                      className="text-[#77727A] hover:text-[#D9364F] p-1 cursor-pointer shrink-0"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'policies' && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-[#25232A] mb-1.5">
                  Satisfaction Guarantee Wording
                </label>
                <textarea
                  rows={4}
                  value={config.satisfactionGuaranteeWording}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      satisfactionGuaranteeWording: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-[#ECE6EA] p-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#25232A] mb-1.5">
                  Cancellation Policy Wording
                </label>
                <textarea
                  rows={4}
                  value={config.cancellationPolicyWording}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      cancellationPolicyWording: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-[#ECE6EA] p-3 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#25232A] mb-1.5">
                  Calculator Estimate Disclaimer
                </label>
                <textarea
                  rows={3}
                  value={config.pricing.disclaimer}
                  onChange={(e) =>
                    updateConfig((prev) => ({
                      ...prev,
                      pricing: { ...prev.pricing, disclaimer: e.target.value },
                    }))
                  }
                  className="w-full rounded-lg border border-[#ECE6EA] p-3 text-sm"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
