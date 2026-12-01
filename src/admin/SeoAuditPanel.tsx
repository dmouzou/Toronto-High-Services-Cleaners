import React, { useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Link2Off,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import type {
  SeoAuditCategory,
  SeoAuditReport,
  SeoPageScope,
} from './seoAudit';

interface SeoAuditPanelProps {
  report: SeoAuditReport;
  onFixPath: (path: string, scope: SeoPageScope) => void;
  onClearOrphanCanonical: (path: string) => void;
}

type AuditFilter = 'all' | SeoAuditCategory;

const CATEGORY_META: Record<
  SeoAuditCategory,
  { label: string; shortLabel: string; description: string }
> = {
  missing_description: {
    label: 'Missing / Short Descriptions',
    shortLabel: 'Missing Descriptions',
    description: 'Empty or under-length meta descriptions',
  },
  duplicate_title: {
    label: 'Duplicate / Missing Titles',
    shortLabel: 'Duplicate Titles',
    description: 'Identical or blank <title> tags',
  },
  broken_canonical: {
    label: 'Broken Canonical Links',
    shortLabel: 'Broken Canonicals',
    description: 'Malformed, dead, or colliding canonicals',
  },
};

export const SeoAuditPanel: React.FC<SeoAuditPanelProps> = ({
  report,
  onFixPath,
  onClearOrphanCanonical,
}) => {
  const [filter, setFilter] = useState<AuditFilter>('all');

  const visibleIssues =
    filter === 'all'
      ? report.issues
      : report.issues.filter((issue) => issue.category === filter);

  const scoreTone =
    report.score >= 90
      ? 'text-emerald-700 border-emerald-200 bg-emerald-50/70'
      : report.score >= 70
        ? 'text-amber-700 border-amber-200 bg-amber-50/70'
        : 'text-[#D9364F] border-[#F2D5E0] bg-[#FFF3F7]';

  return (
    <div className="space-y-5 border-t border-[#ECE6EA] pt-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-[#25232A]">
            <ShieldCheck className="h-4 w-4 text-[#E85D91]" aria-hidden="true" />
            <span>SEO Audit</span>
          </div>
          <p className="mt-1 text-xs text-[#77727A]">
            Automatically inspects all {report.totalPages} routes (core pages, services, GTA
            locations, blog articles, checklists, guides, and policies) for missing meta
            descriptions, duplicate titles, and broken canonical links.
          </p>
        </div>

        <div
          className={`flex items-center gap-3 rounded-xl border px-4 py-2.5 ${scoreTone}`}
        >
          <div className="text-right">
            <p className="text-[10.5px] font-semibold uppercase tracking-wider opacity-80">
              SEO Health Score
            </p>
            <p className="font-display text-2xl font-bold leading-none tabular-nums mt-0.5">
              {report.score}
              <span className="text-xs font-medium opacity-75">/100</span>
            </p>
          </div>
        </div>
      </div>

      {/* Category Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {(
          ['missing_description', 'duplicate_title', 'broken_canonical'] as SeoAuditCategory[]
        ).map((cat) => {
          const count = report.countsByCategory[cat];
          const isActive = filter === cat;
          const meta = CATEGORY_META[cat];
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(isActive ? 'all' : cat)}
              className={`rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                isActive
                  ? 'border-[#D9364F] bg-[#FFF3F7]'
                  : 'border-[#ECE6EA] bg-[#FAF8F9] hover:border-[#E85D91]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#25232A]">{meta.shortLabel}</span>
                <span
                  className={`font-display text-lg font-bold tabular-nums ${
                    count === 0 ? 'text-emerald-700' : 'text-[#D9364F]'
                  }`}
                >
                  {count}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-[#77727A]">{meta.description}</p>
            </button>
          );
        })}
      </div>

      {/* Filter Bar + Summary */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filter SEO audit issues"
          className="inline-flex flex-wrap rounded-lg border border-[#ECE6EA] bg-[#FAF8F9] p-0.5"
        >
          {(
            [
              { id: 'all', label: `All Issues (${report.issues.length})` },
              {
                id: 'missing_description',
                label: `Descriptions (${report.countsByCategory.missing_description})`,
              },
              {
                id: 'duplicate_title',
                label: `Titles (${report.countsByCategory.duplicate_title})`,
              },
              {
                id: 'broken_canonical',
                label: `Canonicals (${report.countsByCategory.broken_canonical})`,
              },
            ] as const
          ).map((tabOption) => (
            <button
              key={tabOption.id}
              type="button"
              onClick={() => setFilter(tabOption.id)}
              className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                filter === tabOption.id
                  ? 'bg-white text-[#D9364F] shadow-[0_1px_2px_rgba(0,0,0,0.04)]'
                  : 'text-[#77727A] hover:text-[#25232A]'
              }`}
            >
              {tabOption.label}
            </button>
          ))}
        </div>

        <p className="text-[11px] text-[#77727A] tabular-nums">
          <strong className="text-[#25232A]">{report.passedPages}</strong> / {report.totalPages}{' '}
          pages error-free &middot; {report.errorCount} critical, {report.warningCount} warning
          {report.warningCount === 1 ? '' : 's'}
        </p>
      </div>

      {/* Actionable Issues List or Clean Pass Banner */}
      {visibleIssues.length === 0 ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 flex items-start gap-3">
          <CheckCircle2
            className="h-5 w-5 shrink-0 text-emerald-700 mt-0.5"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-semibold text-emerald-900">
              {filter === 'all'
                ? `All ${report.totalPages} pages passed automated SEO checks`
                : `No issues found in ${CATEGORY_META[filter].label.toLowerCase()}`}
            </p>
            <p className="mt-1 text-xs text-emerald-800/85">
              {filter === 'all'
                ? 'Every active route has a unique meta title, a complete meta description, and a valid canonical link.'
                : 'Switch back to All Issues to review other SEO categories.'}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          {visibleIssues.map((issue) => {
            const isError = issue.severity === 'error';
            const isOrphan = issue.id.startsWith('orphan-canonical-key:');
            return (
              <div
                key={issue.id}
                className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 ${
                  isError
                    ? 'border-[#F2D5E0] bg-[#FFF3F7]/65'
                    : 'border-amber-200/80 bg-amber-50/40'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  {isError ? (
                    issue.category === 'broken_canonical' ? (
                      <Link2Off
                        className="h-4 w-4 shrink-0 text-[#D9364F] mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className="h-4 w-4 shrink-0 text-[#D9364F] mt-0.5"
                        aria-hidden="true"
                      />
                    )
                  ) : (
                    <AlertTriangle
                      className="h-4 w-4 shrink-0 text-amber-700 mt-0.5"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[10.5px] font-bold uppercase tracking-wider ${
                          isError ? 'text-[#D9364F]' : 'text-amber-700'
                        }`}
                      >
                        {isError ? 'Error' : 'Warning'}
                      </span>
                      <span className="text-xs font-semibold text-[#25232A]">
                        {issue.summary}
                      </span>
                    </div>
                    <p className="text-xs text-[#25232A]">
                      <span className="font-medium">{issue.pageLabel}</span>{' '}
                      <span className="font-mono text-[11px] text-[#77727A]">({issue.path})</span>
                    </p>
                    <p className="text-xs text-[#77727A] leading-relaxed">{issue.detail}</p>
                    <p className="text-[11px] font-medium text-[#25232A]/85">
                      Recommended fix: {issue.recommendation}
                    </p>
                  </div>
                </div>

                <div className="shrink-0">
                  {isOrphan ? (
                    <button
                      type="button"
                      onClick={() => onClearOrphanCanonical(issue.path)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#F2D5E0] bg-white px-3 py-1.5 text-xs font-semibold text-[#D9364F] hover:bg-[#FFF3F7] cursor-pointer whitespace-nowrap"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Remove Stale Override</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onFixPath(issue.path, issue.scope)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#ECE6EA] bg-white px-3 py-1.5 text-xs font-semibold text-[#25232A] hover:border-[#D9364F] hover:text-[#D9364F] cursor-pointer whitespace-nowrap"
                    >
                      <span>Fix Page</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
