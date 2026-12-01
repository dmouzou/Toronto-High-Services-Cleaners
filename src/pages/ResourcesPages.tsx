import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ClipboardList,
  Download,
  Lightbulb,
  PlusCircle,
  Search,
} from 'lucide-react';
import {
  ChecklistRevealIllustration,
  HomeCareEditorialIllustration,
  JournalReadingIllustration,
} from '../components/Illustrations';
import { Breadcrumbs, SafeImage } from '../components/SharedUi';
import { useSite } from '../context/SiteContext';
import type { BlogArticle } from '../data/blog';
import { CHECKLISTS, getChecklistBySlug } from '../data/checklists';
import { getGuideBySlug, GUIDES } from '../data/guides';
import { getLegalDocs, type LegalDoc } from '../data/legal';
import { trackEvent } from '../lib/analytics';
import { downloadChecklistPdf } from '../lib/checklistPdf';
import { Link } from '../lib/router';
import { SeoHead } from '../lib/seo';

/* =========================================================
   9 CLEANING CHECKLIST PAGES (PRD Section 6.3)
   ========================================================= */

export const ChecklistsIndexPage: React.FC = () => {
  const { config } = useSite();

  return (
    <>
      <SeoHead
        title="Cleaning Checklists | Standard Tasks vs Optional Extras"
        description="Explore all 9 room-by-room cleaning checklists covering house, condo, apartment, deep, spring, move-in, move-out, Airbnb, and office cleaning in Toronto."
        path="/checklists"
      />
      <section className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Cleaning Checklists' }]} />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#E85D91] mb-2">
                9 Interactive &amp; Printable PDF Checklists
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
                Room-by-room cleaning checklists
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#77727A]">
                Every checklist distinguishes typical standard included tasks from selectable optional
                extras so you know exactly what to expect before confirming an appointment. View
                online or download any checklist as a printable PDF.
              </p>
            </div>
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <ChecklistRevealIllustration className="w-full max-w-[240px] h-auto" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CHECKLISTS.map((cl) => (
            <div
              key={cl.slug}
              className="group rounded-xl border border-[#ECE6EA] bg-white p-6 hover:border-[#E85D91] transition-colors flex flex-col justify-between"
            >
              <div>
                <ClipboardList className="h-5 w-5 text-[#E85D91] mb-3" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold text-[#25232A] group-hover:text-[#D9364F]">
                  <Link to={`/checklists/${cl.slug}`}>{cl.title}</Link>
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#77727A]">{cl.summary}</p>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECE6EA] pt-4">
                <Link
                  to={`/checklists/${cl.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9364F] hover:underline underline-offset-4"
                >
                  <span>Open checklist</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    downloadChecklistPdf(cl, {
                      businessName: config.businessName,
                      phoneDisplay: config.phoneDisplay,
                      email: config.email,
                      includeCheckedState: false,
                    });
                    trackEvent('checklist_pdf_download', {
                      checklistSlug: cl.slug,
                      source: 'index',
                    });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#ECE6EA] bg-[#FAF8F9] px-3 py-1.5 text-xs font-semibold text-[#25232A] hover:border-[#E85D91] hover:bg-[#FFF3F7] hover:text-[#D9364F] transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>PDF</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export const ChecklistDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const { config } = useSite();
  const checklist = getChecklistBySlug(slug);
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setCheckedTasks({});
  }, [slug]);

  if (!checklist) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#25232A]">Checklist not found</h1>
        <Link
          to="/checklists"
          className="mt-6 inline-flex rounded-lg bg-[#D9364F] px-6 py-3 text-sm font-semibold text-white"
        >
          View All Checklists
        </Link>
      </div>
    );
  }

  const toggle = (key: string) =>
    setCheckedTasks((prev) => ({ ...prev, [key]: !prev[key] }));

  const checkedCount = Object.values(checkedTasks).filter(Boolean).length;

  const handleDownloadPdf = (includeCheckedState: boolean) => {
    downloadChecklistPdf(checklist, {
      businessName: config.businessName,
      phoneDisplay: config.phoneDisplay,
      email: config.email,
      checkedTasks,
      includeCheckedState,
    });
    trackEvent('checklist_pdf_download', {
      checklistSlug: checklist.slug,
      source: 'detail',
      includeCheckedState,
    });
  };

  return (
    <>
      <SeoHead
        title={`${checklist.title} | Toronto High Service Cleaners`}
        description={checklist.summary}
        path={`/checklists/${checklist.slug}`}
      />
      <section className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Checklists', to: '/checklists' },
              { label: checklist.title },
            ]}
          />
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-[#E85D91] mb-2">
                Standard Tasks vs Optional Extras
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
                {checklist.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#77727A]">{checklist.summary}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => handleDownloadPdf(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#25232A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#D9364F] transition-colors cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>
                  {checkedCount > 0 ? 'Download PDF (With Checkmarks)' : 'Download PDF Checklist'}
                </span>
              </button>
              {checkedCount > 0 && (
                <button
                  type="button"
                  onClick={() => handleDownloadPdf(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#ECE6EA] bg-white px-4 py-3 text-xs font-semibold text-[#25232A] hover:border-[#E85D91] hover:text-[#D9364F] transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Blank PDF</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-8">
            <p className="text-xs text-[#77727A]">
              Tip: Click any item below to check off tasks as you plan or prepare your property. Your
              checked progress can be saved directly into the downloaded PDF.
            </p>
            {checklist.sections.map((section) => (
              <div key={section.area} className="rounded-2xl border border-[#ECE6EA] p-6">
                <h2 className="font-display text-2xl font-semibold text-[#25232A] mb-4">
                  {section.area}
                </h2>
                <ul className="space-y-3">
                  {section.tasks.map((task) => {
                    const key = `${section.area}:${task}`;
                    const done = Boolean(checkedTasks[key]);
                    return (
                      <li key={key}>
                        <button
                          type="button"
                          onClick={() => toggle(key)}
                          className="flex w-full items-start gap-3 text-left text-sm cursor-pointer group"
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                              done
                                ? 'border-[#D9364F] bg-[#D9364F] text-white'
                                : 'border-[#E85D91]/60 bg-white text-transparent group-hover:border-[#D9364F]'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <span
                            className={
                              done ? 'line-through text-[#77727A]' : 'text-[#25232A]'
                            }
                          >
                            {task}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-[#F2D5E0] bg-[#FFF3F7] p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#D9364F] mb-3">
                <PlusCircle className="h-4 w-4" aria-hidden="true" />
                <span>Optional Extras (Add-On Charges)</span>
              </div>
              <ul className="space-y-2.5 text-sm text-[#25232A]">
                {checklist.optionalExtras.map((extra) => (
                  <li key={extra} className="flex items-start gap-2">
                    <span className="text-[#E85D91]" aria-hidden="true">
                      &bull;
                    </span>
                    <span>{extra}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-[#F2D5E0] pt-4 text-xs leading-relaxed text-[#77727A]">
                {checklist.notes}
              </p>
              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => handleDownloadPdf(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25232A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1B1922] transition-colors cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Checklist PDF</span>
                </button>
                <Link
                  to="/book"
                  className="flex w-full items-center justify-center rounded-lg bg-[#D9364F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#BD2840]"
                >
                  Request This Cleaning
                </Link>
                <Link
                  to={`/services/${checklist.relatedServiceSlug}`}
                  className="flex w-full items-center justify-center rounded-lg border border-[#ECE6EA] bg-white px-5 py-2.5 text-xs font-semibold text-[#25232A] hover:border-[#E85D91]"
                >
                  View Related Service Page
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};

/* =========================================================
   3 CLEANING GUIDES (PRD Section 6.4)
   ========================================================= */

export const GuidesIndexPage: React.FC = () => (
  <>
    <SeoHead
      title="Toronto Cleaning Guides | Frequency, Supplies & Prices"
      description="Practical GTA cleaning guides covering cleaning frequency, supplies brought by providers, and transparent flat-rate CAD pricing."
      path="/guides"
    />
    <section className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Cleaning Guides' }]} />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold text-[#E85D91] mb-2">Practical Planning Guides</p>
            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
              Toronto cleaning guides
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#77727A]">
              Clear, useful handbooks to help you decide how often to schedule, what supplies are
              brought, and how indicative CAD pricing works.
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <HomeCareEditorialIllustration className="w-full max-w-[320px] h-auto" />
          </div>
        </div>
      </div>
    </section>

    <section className="bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        {GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            to={`/guides/${guide.slug}`}
            className="group rounded-2xl border border-[#ECE6EA] bg-white p-7 hover:border-[#E85D91] transition-colors flex flex-col justify-between"
          >
            <div>
              <p className="text-xs text-[#77727A]">
                {guide.kicker} &middot; {guide.readTime}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#25232A] group-hover:text-[#D9364F]">
                {guide.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#77727A]">{guide.summary}</p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9364F]">
              <span>Read guide</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  </>
);

export const GuideDetailPage: React.FC<{ slug: string }> = ({ slug }) => {
  const guide = getGuideBySlug(slug);
  if (!guide) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#25232A]">Guide not found</h1>
        <Link
          to="/guides"
          className="mt-6 inline-flex rounded-lg bg-[#D9364F] px-6 py-3 text-sm font-semibold text-white"
        >
          View All Guides
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title={`${guide.title} | Toronto High Service Cleaners`}
        description={guide.summary}
        path={`/guides/${guide.slug}`}
      />
      <article className="bg-white">
        <header className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Guides', to: '/guides' },
                { label: guide.title },
              ]}
            />
            <p className="text-xs text-[#77727A]">
              <span className="font-semibold text-[#E85D91]">{guide.kicker}</span> &middot;{' '}
              {guide.readTime} &middot; Updated {guide.updatedAt}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
              {guide.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#77727A]">{guide.summary}</p>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
          {guide.sections.map((sec) => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#25232A]">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="text-base leading-relaxed text-[#25232A]/90">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="space-y-2.5 pt-1 text-[15px] text-[#77727A]">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[#E85D91] mt-1" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="rounded-2xl border border-[#F2D5E0] bg-[#FFF3F7] p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#25232A]">
                Ready to preview your CAD estimate?
              </h2>
              <p className="mt-1 text-sm text-[#77727A]">
                Configure your space in our Pricing Calculator or submit a cleaning request.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/pricing"
                className="rounded-lg bg-[#D9364F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#BD2840]"
              >
                Open Calculator
              </Link>
              <Link
                to={`/checklists/${guide.recommendedChecklistSlug}`}
                className="rounded-lg border border-[#ECE6EA] bg-white px-5 py-3 text-sm font-semibold text-[#25232A]"
              >
                View Checklist
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
};

/* =========================================================
   BLOG INDEX & 10+ INDIVIDUAL ARTICLES (PRD Section 6.5 & 12)
   ========================================================= */

export const BlogIndexPage: React.FC = () => {
  const { config } = useSite();
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const categories = ['All', 'Pricing', 'Home Care', 'Checklists', 'Moving', 'Short-Term Rentals'];

  const filtered = config.blogArticles.filter((art) => {
    const matchesCat = category === 'All' || art.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      art.title.toLowerCase().includes(q) ||
      art.excerpt.toLowerCase().includes(q) ||
      art.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <SeoHead
        title="Toronto Cleaning Blog | Costs, Checklists & Home Care Tips"
        description="Read practical articles written for Toronto and GTA homeowners, condo residents, tenants, and Airbnb hosts, covering CAD cleaning costs, checklists, and moving prep."
        path="/blog"
      />
      <section className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Blog' }]} />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#E85D91] mb-2">
                Toronto Cleaning Journal &middot; {config.blogArticles.length} In-Depth Articles
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
                Practical cleaning advice for GTA homes
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#77727A]">
                Comprehensive Toronto-focused guides on indicative CAD cleaning rates, deep vs.
                standard scopes, tenant move-out checklists, and short-term rental preparation.
              </p>
            </div>
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <JournalReadingIllustration className="w-full max-w-[270px] h-auto" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-10">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-semibold cursor-pointer ${
                    category === cat
                      ? 'border-[#E85D91] bg-[#FFF3F7] text-[#D9364F]'
                      : 'border-[#ECE6EA] text-[#77727A] hover:text-[#25232A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77727A]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="h-10 w-full rounded-lg border border-[#ECE6EA] pl-9 pr-3 text-sm"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-[#ECE6EA] p-12 text-center">
              <p className="font-display text-xl font-semibold text-[#25232A]">
                No matching articles found
              </p>
              <p className="mt-2 text-sm text-[#77727A]">
                Try clearing your search term or switching categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setQuery('');
                }}
                className="mt-4 rounded-lg border border-[#ECE6EA] px-4 py-2 text-xs font-semibold text-[#25232A] cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#ECE6EA] bg-white hover:border-[#E85D91] transition-colors"
                >
                  <Link to={`/blog/${article.slug}`} className="block h-48 overflow-hidden border-b border-[#ECE6EA]">
                    <SafeImage
                      src={article.featuredImage}
                      alt={article.featuredImageAlt}
                      fallbackTitle={article.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs text-[#77727A]">
                        <span className="font-semibold text-[#E85D91]">{article.category}</span>{' '}
                        &middot; {article.publishedAt} &middot; {article.readTime}
                      </p>
                      <h2 className="mt-2 font-display text-xl font-semibold text-[#25232A] group-hover:text-[#D9364F] leading-snug">
                        <Link to={`/blog/${article.slug}`}>{article.title}</Link>
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#77727A]">
                        {article.excerpt}
                      </p>
                    </div>
                    <Link
                      to={`/blog/${article.slug}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D9364F]"
                    >
                      <span>Read article</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export const BlogArticlePage: React.FC<{ slug: string }> = ({ slug }) => {
  const { config } = useSite();
  const article: BlogArticle | undefined = config.blogArticles.find((a) => a.slug === slug);

  useEffect(() => {
    if (article) {
      trackEvent('blog_article_view', { articleSlug: article.slug, category: article.category });
    }
  }, [article]);

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#25232A]">Article not found</h1>
        <Link
          to="/blog"
          className="mt-6 inline-flex rounded-lg bg-[#D9364F] px-6 py-3 text-sm font-semibold text-white"
        >
          Back to Blog Index
        </Link>
      </div>
    );
  }

  const relatedArticles = config.blogArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const articleJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.excerpt,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt || article.publishedAt,
      author: { '@type': 'Organization', name: article.author },
      publisher: { '@type': 'Organization', name: config.businessName },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: '/blog' },
        { '@type': 'ListItem', position: 3, name: article.title, item: `/blog/${article.slug}` },
      ],
    },
  ];

  return (
    <>
      <SeoHead
        title={article.title}
        description={article.excerpt}
        path={`/blog/${article.slug}`}
        canonicalUrl={article.canonicalUrl}
        ogType="article"
        jsonLd={articleJsonLd}
      />

      <article className="bg-white">
        <header className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Blog', to: '/blog' },
                { label: article.title },
              ]}
            />
            <p className="text-xs text-[#77727A]">
              <span className="font-semibold text-[#E85D91]">{article.category}</span> &middot;{' '}
              Published {article.publishedAt}
              {article.updatedAt ? ` · Updated ${article.updatedAt}` : ''} &middot;{' '}
              {article.readTime}
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight leading-tight">
              {article.title}
            </h1>
            <p className="mt-4 text-sm text-[#77727A]">By {article.author}</p>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
          <div className="overflow-hidden rounded-2xl border border-[#ECE6EA]">
            <SafeImage
              src={article.featuredImage}
              alt={article.featuredImageAlt}
              fallbackTitle={article.title}
              eager
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          {/* Article Table of Contents */}
          {article.sections.length > 2 && (
            <nav
              aria-label="Article table of contents"
              className="rounded-xl border border-[#ECE6EA] bg-[#FFF3F7]/45 p-5 sm:p-6"
            >
              <p className="text-xs font-semibold text-[#E85D91] mb-3">In this article</p>
              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#25232A]">
                {article.sections.map((sec, idx) => (
                  <li key={sec.heading}>
                    <a
                      href={`#section-${idx + 1}`}
                      className="inline-flex items-baseline gap-2 hover:text-[#D9364F] transition-colors"
                    >
                      <span className="text-xs font-semibold text-[#E85D91] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{sec.heading}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="space-y-10">
            {article.sections.map((sec, idx) => (
              <section
                key={sec.heading}
                id={`section-${idx + 1}`}
                className="scroll-mt-24 space-y-4"
              >
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#25232A]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p key={p} className="text-base leading-[1.8] text-[#25232A]/90">
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="space-y-2.5 text-[15px] leading-relaxed text-[#77727A]">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <Check
                          className="h-4 w-4 shrink-0 text-[#E85D91] mt-1"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.table && (
                  <div className="mt-4 overflow-x-auto rounded-xl border border-[#ECE6EA] bg-white">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-[#ECE6EA] bg-[#FFF3F7]/75 text-xs font-semibold text-[#25232A]">
                          {sec.table.headers.map((h) => (
                            <th key={h} className="px-4 py-3 whitespace-nowrap">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ECE6EA]">
                        {sec.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[#FFF3F7]/30">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 align-top ${
                                  cIdx === 0
                                    ? 'font-semibold text-[#25232A]'
                                    : 'text-[#77727A] tabular-nums'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                {sec.tip && (
                  <div className="mt-4 rounded-xl border border-[#F2D5E0] bg-[#FFF3F7]/70 p-5 flex items-start gap-3">
                    <Lightbulb className="h-5 w-5 shrink-0 text-[#D9364F] mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-[#25232A]">{sec.tip.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#77727A]">{sec.tip.body}</p>
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Relevant Internal Links + Service CTA */}
          <div className="rounded-2xl border border-[#F2D5E0] bg-[#FFF3F7] p-7 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#25232A]">
                  Need help with your Toronto home?
                </h2>
                <p className="mt-1 text-sm text-[#77727A]">
                  Preview an indicative CAD estimate or submit a no-obligation request.
                </p>
              </div>
              <Link
                to={`/services/${article.relatedServiceSlug}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#D9364F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#BD2840] whitespace-nowrap shrink-0"
              >
                <span>{article.relatedServiceLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="border-t border-[#F2D5E0] pt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              <span className="font-semibold text-[#25232A]">Helpful next pages:</span>
              {article.internalLinks.map((lnk) => (
                <Link
                  key={lnk.to}
                  to={lnk.to}
                  className="font-medium text-[#D9364F] hover:underline underline-offset-4"
                >
                  {lnk.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Related Articles */}
          <div className="border-t border-[#ECE6EA] pt-10">
            <h2 className="font-display text-2xl font-semibold text-[#25232A] mb-6">
              Related articles
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/blog/${rel.slug}`}
                  className="rounded-xl border border-[#ECE6EA] p-5 hover:border-[#E85D91] transition-colors"
                >
                  <p className="text-[11px] font-semibold text-[#E85D91]">{rel.category}</p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#25232A] leading-snug">
                    {rel.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
};

/* =========================================================
   4 LEGAL & POLICY PAGES (PRD Section 6.6 & 14)
   ========================================================= */

export const LegalPage: React.FC<{ slug: LegalDoc['slug'] }> = ({ slug }) => {
  const { config } = useSite();
  const docs = getLegalDocs({
    businessName: config.businessName,
    email: config.email,
    phone: config.phoneDisplay,
    guaranteeWording: config.satisfactionGuaranteeWording,
    cancellationWording: config.cancellationPolicyWording,
  });
  const doc = docs[slug];

  return (
    <>
      <SeoHead title={doc.title} description={doc.subtitle} path={`/${doc.slug}`} />
      <section className="bg-[#FFF3F7]/70 border-b border-[#ECE6EA] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: doc.title }]} />
          <p className="text-xs font-semibold text-[#E85D91] mb-2">
            Policy &amp; Legal Information &middot; {doc.lastUpdated}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#25232A] tracking-tight">
            {doc.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#77727A]">{doc.subtitle}</p>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-9">
          {doc.sections.map((sec) => (
            <div key={sec.heading} className="space-y-3">
              <h2 className="font-display text-2xl font-semibold text-[#25232A]">{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="text-[15px] leading-relaxed text-[#25232A]/90">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="space-y-2 pt-1 text-sm text-[#77727A] list-disc list-inside">
                  {sec.bullets.map((b) => (
                    <li key={b} className="leading-relaxed">
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <div className="border-t border-[#ECE6EA] pt-6 flex flex-wrap gap-4 text-xs font-medium text-[#77727A]">
            <Link to="/privacy-policy" className="hover:text-[#D9364F]">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-[#D9364F]">
              Terms &amp; Conditions
            </Link>
            <Link to="/cancellation-policy" className="hover:text-[#D9364F]">
              Cancellation Policy
            </Link>
            <Link to="/satisfaction-guarantee" className="hover:text-[#D9364F]">
              Satisfaction Guarantee
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
