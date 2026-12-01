import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Upload,
  X,
} from 'lucide-react';
import type { SiteConfig } from '../data/siteConfig';
import {
  downloadSeoCsvTemplate,
  parseSeoBulkCsv,
  type SeoCsvParsedRow,
  type SeoCsvParseResult,
} from './seoCsv';

interface SeoCsvImporterProps {
  config: SiteConfig;
  onApplyRows: (validRows: SeoCsvParsedRow[]) => void;
}

export const SeoCsvImporter: React.FC<SeoCsvImporterProps> = ({ config, onApplyRows }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState<string>('');
  const [parseResult, setParseResult] = useState<SeoCsvParseResult | null>(null);

  const processFile = (file: File | undefined) => {
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || '');
      const result = parseSeoBulkCsv(text, config);
      setParseResult(result);
    };
    reader.readAsText(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    processFile(e.target.files?.[0]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
    processFile(e.dataTransfer.files?.[0]);
  };

  const applicableRows = parseResult
    ? parseResult.rows.filter((r) => r.status !== 'error' && r.matchedPath)
    : [];

  const handleConfirmImport = () => {
    if (applicableRows.length === 0) return;
    onApplyRows(applicableRows);
    setParseResult(null);
    setFileName('');
  };

  const handleReset = () => {
    setParseResult(null);
    setFileName('');
  };

  return (
    <div className="space-y-4 border-t border-[#ECE6EA] pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-[#25232A]">
            <FileSpreadsheet className="h-4 w-4 text-[#E85D91]" aria-hidden="true" />
            <span>Bulk CSV Import (Blog &amp; Location Pages)</span>
          </div>
          <p className="mt-1 text-xs text-[#77727A]">
            Upload a CSV file to bulk update meta titles, meta descriptions, and canonical URLs for
            all existing blog articles and GTA location pages.
          </p>
        </div>

        <button
          type="button"
          onClick={() => downloadSeoCsvTemplate(config)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#ECE6EA] bg-white px-3 py-2 text-xs font-semibold text-[#25232A] hover:border-[#E85D91] hover:bg-[#FFF3F7] hover:text-[#D9364F] transition-colors cursor-pointer whitespace-nowrap"
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Download Pre-Filled CSV Template</span>
        </button>
      </div>

      {/* Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`rounded-xl border border-dashed p-5 text-center transition-colors ${
          dragging
            ? 'border-[#D9364F] bg-[#FFF3F7]'
            : 'border-[#E85D91]/50 bg-[#FAF8F9] hover:border-[#D9364F]'
        }`}
      >
        <input
          ref={fileInputRef}
          id="seo-csv-upload"
          type="file"
          accept=".csv,text/csv"
          onChange={handleFileChange}
          className="hidden"
        />
        <div className="flex flex-col items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-[#ECE6EA] text-[#D9364F]">
            <Upload className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="text-xs text-[#25232A]">
            <label
              htmlFor="seo-csv-upload"
              className="font-semibold text-[#D9364F] hover:underline cursor-pointer"
            >
              Choose a CSV file
            </label>{' '}
            <span className="text-[#77727A]">or drag and drop it here</span>
          </div>
          <p className="text-[11px] text-[#77727A]">
            Columns supported:{' '}
            <code className="rounded bg-white px-1 py-0.5 text-[10.5px] text-[#25232A] border border-[#ECE6EA]">
              path
            </code>{' '}
            (or{' '}
            <code className="rounded bg-white px-1 py-0.5 text-[10.5px] text-[#25232A] border border-[#ECE6EA]">
              type
            </code>{' '}
            +{' '}
            <code className="rounded bg-white px-1 py-0.5 text-[10.5px] text-[#25232A] border border-[#ECE6EA]">
              slug
            </code>
            ),{' '}
            <code className="rounded bg-white px-1 py-0.5 text-[10.5px] text-[#25232A] border border-[#ECE6EA]">
              meta_title
            </code>
            ,{' '}
            <code className="rounded bg-white px-1 py-0.5 text-[10.5px] text-[#25232A] border border-[#ECE6EA]">
              meta_description
            </code>
            ,{' '}
            <code className="rounded bg-white px-1 py-0.5 text-[10.5px] text-[#25232A] border border-[#ECE6EA]">
              canonical_url
            </code>
          </p>
        </div>
      </div>

      {/* Parsed Preview & Validation Summary */}
      {parseResult && (
        <div className="rounded-xl border border-[#ECE6EA] bg-white overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECE6EA] bg-[#FAF8F9] px-4 py-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#25232A] truncate">
                CSV Preview: <span className="font-mono text-[#D9364F]">{fileName}</span>
              </p>
              {!parseResult.fatalError && (
                <p className="mt-0.5 text-[11px] text-[#77727A] tabular-nums">
                  {parseResult.totalRows} rows parsed &middot;{' '}
                  <span className="font-semibold text-emerald-700">
                    {parseResult.readyCount} ready
                  </span>
                  {parseResult.warningCount > 0 && (
                    <>
                      {' '}
                      &middot;{' '}
                      <span className="font-semibold text-amber-700">
                        {parseResult.warningCount} with warnings
                      </span>
                    </>
                  )}
                  {parseResult.errorCount > 0 && (
                    <>
                      {' '}
                      &middot;{' '}
                      <span className="font-semibold text-[#D9364F]">
                        {parseResult.errorCount} skipped (errors)
                      </span>
                    </>
                  )}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Clear CSV preview"
              className="rounded-md p-1 text-[#77727A] hover:text-[#D9364F] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {parseResult.fatalError ? (
            <div className="p-4 flex items-start gap-2.5 text-xs text-[#D9364F] bg-[#FFF3F7]/70">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <p>{parseResult.fatalError}</p>
            </div>
          ) : (
            <>
              <div className="max-h-72 overflow-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead className="sticky top-0 bg-white border-b border-[#ECE6EA] text-[11px] font-semibold text-[#77727A]">
                    <tr>
                      <th className="px-3 py-2.5">Row</th>
                      <th className="px-3 py-2.5">Matched Page</th>
                      <th className="px-3 py-2.5">SEO Updates</th>
                      <th className="px-3 py-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#ECE6EA]">
                    {parseResult.rows.map((row) => (
                      <tr
                        key={row.rowNumber}
                        className={row.status === 'error' ? 'bg-[#FFF3F7]/40' : 'hover:bg-[#FAF8F9]'}
                      >
                        <td className="px-3 py-2.5 align-top font-mono text-[11px] text-[#77727A] tabular-nums">
                          #{row.rowNumber}
                        </td>
                        <td className="px-3 py-2.5 align-top max-w-[220px]">
                          <p className="font-medium text-[#25232A] truncate">{row.pageLabel}</p>
                          <p className="font-mono text-[10.5px] text-[#77727A] truncate">
                            {row.matchedPath || row.rawIdentifier}
                          </p>
                        </td>
                        <td className="px-3 py-2.5 align-top space-y-1 max-w-[280px]">
                          {row.hasMetaTitleColumn && (
                            <p className="text-[11px] text-[#25232A] truncate">
                              <span className="font-semibold text-[#77727A]">Title:</span>{' '}
                              {row.metaTitle || '(clear)'}
                            </p>
                          )}
                          {row.hasMetaDescriptionColumn && (
                            <p className="text-[11px] text-[#25232A] truncate">
                              <span className="font-semibold text-[#77727A]">Desc:</span>{' '}
                              {row.metaDescription || '(clear)'}
                            </p>
                          )}
                          {row.hasCanonicalColumn && (
                            <p className="text-[11px] text-[#25232A] truncate">
                              <span className="font-semibold text-[#77727A]">Canonical:</span>{' '}
                              {row.canonicalUrl || '(default)'}
                            </p>
                          )}
                          {row.messages.map((msg) => (
                            <p
                              key={msg}
                              className={`text-[10.5px] ${
                                row.status === 'error' ? 'text-[#D9364F]' : 'text-amber-700'
                              }`}
                            >
                              {msg}
                            </p>
                          ))}
                        </td>
                        <td className="px-3 py-2.5 align-top whitespace-nowrap">
                          {row.status === 'ready' ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Ready</span>
                            </span>
                          ) : row.status === 'warning' ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700">
                              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Warning</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D9364F]">
                              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Skipped</span>
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ECE6EA] bg-[#FAF8F9] px-4 py-3">
                <p className="text-[11px] text-[#77727A]">
                  {applicableRows.length > 0
                    ? `Ready to import SEO metadata for ${applicableRows.length} page${
                        applicableRows.length === 1 ? '' : 's'
                      }.`
                    : 'No valid blog or location rows available to import.'}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-lg border border-[#ECE6EA] bg-white px-3.5 py-2 text-xs font-semibold text-[#25232A] hover:bg-[#FAF8F9] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={applicableRows.length === 0}
                    onClick={handleConfirmImport}
                    className="rounded-lg bg-[#D9364F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#BD2840] disabled:opacity-45 cursor-pointer"
                  >
                    Apply {applicableRows.length} Update{applicableRows.length === 1 ? '' : 's'}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
