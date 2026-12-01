import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  FolderOpen,
  HelpCircle,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  DEFAULT_FAQ_CATEGORIES,
  DEFAULT_SITE_CONFIG,
  type GeneralFaq,
} from '../data/siteConfig';

interface FaqManagerTabProps {
  faqs: GeneralFaq[];
  onChangeFaqs: (nextFaqs: GeneralFaq[]) => void;
  onNotify: (message: string) => void;
}

const CUSTOM_CATEGORY_SENTINEL = '__custom__';

export const FaqManagerTab: React.FC<FaqManagerTabProps> = ({
  faqs,
  onChangeFaqs,
  onNotify,
}) => {
  // Create Form State
  const [newCategoryChoice, setNewCategoryChoice] = useState<string>(DEFAULT_FAQ_CATEGORIES[0]);
  const [newCustomCategory, setNewCustomCategory] = useState('');
  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');

  // Filter & Search State
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Inline Edit State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCategoryChoice, setEditCategoryChoice] = useState<string>(DEFAULT_FAQ_CATEGORIES[0]);
  const [editCustomCategory, setEditCustomCategory] = useState('');
  const [editQuestion, setEditQuestion] = useState('');
  const [editAnswer, setEditAnswer] = useState('');

  // Inline Delete Confirmation State
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Merge built-in default categories with any custom categories currently present on FAQs
  const allCategories = useMemo(() => {
    const ordered: string[] = [...DEFAULT_FAQ_CATEGORIES];
    for (const faq of faqs) {
      const clean = faq.category.trim();
      if (clean && !ordered.includes(clean)) {
        ordered.push(clean);
      }
    }
    return ordered;
  }, [faqs]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const faq of faqs) {
      const cat = faq.category.trim() || 'General';
      counts[cat] = (counts[cat] || 0) + 1;
    }
    return counts;
  }, [faqs]);

  const activeFilter =
    filterCategory === 'All' || allCategories.includes(filterCategory)
      ? filterCategory
      : 'All';

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return faqs.filter((item) => {
      const matchesCat =
        activeFilter === 'All' || item.category.trim() === activeFilter;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [faqs, activeFilter, searchQuery]);

  // Group filtered FAQs by category for organized viewing
  const groupedFaqs = useMemo(() => {
    const map = new Map<string, GeneralFaq[]>();
    for (const item of filteredFaqs) {
      const cat = item.category.trim() || 'General';
      const list = map.get(cat) || [];
      list.push(item);
      map.set(cat, list);
    }
    return Array.from(map.entries());
  }, [filteredFaqs]);

  const handleCreateFaq = (e: React.FormEvent) => {
    e.preventDefault();
    const resolvedCategory =
      newCategoryChoice === CUSTOM_CATEGORY_SENTINEL
        ? newCustomCategory.trim()
        : newCategoryChoice.trim();

    if (!resolvedCategory || !newQuestion.trim() || !newAnswer.trim()) return;

    const created: GeneralFaq = {
      id: `faq-${Date.now()}`,
      category: resolvedCategory,
      question: newQuestion.trim(),
      answer: newAnswer.trim(),
    };

    onChangeFaqs([...faqs, created]);
    setNewQuestion('');
    setNewAnswer('');
    if (newCategoryChoice === CUSTOM_CATEGORY_SENTINEL) {
      setNewCategoryChoice(resolvedCategory);
      setNewCustomCategory('');
    }
    onNotify(`Added FAQ under "${resolvedCategory}".`);
  };

  const startEditing = (faq: GeneralFaq) => {
    setConfirmDeleteId(null);
    setEditingId(faq.id);
    if (allCategories.includes(faq.category)) {
      setEditCategoryChoice(faq.category);
      setEditCustomCategory('');
    } else {
      setEditCategoryChoice(CUSTOM_CATEGORY_SENTINEL);
      setEditCustomCategory(faq.category);
    }
    setEditQuestion(faq.question);
    setEditAnswer(faq.answer);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditQuestion('');
    setEditAnswer('');
    setEditCustomCategory('');
  };

  const handleSaveEdit = (id: string) => {
    const resolvedCategory =
      editCategoryChoice === CUSTOM_CATEGORY_SENTINEL
        ? editCustomCategory.trim()
        : editCategoryChoice.trim();

    if (!resolvedCategory || !editQuestion.trim() || !editAnswer.trim()) return;

    const next = faqs.map((item) =>
      item.id === id
        ? {
            ...item,
            category: resolvedCategory,
            question: editQuestion.trim(),
            answer: editAnswer.trim(),
          }
        : item
    );
    onChangeFaqs(next);
    cancelEditing();
    onNotify('Updated FAQ item.');
  };

  const handleDeleteFaq = (id: string) => {
    onChangeFaqs(faqs.filter((item) => item.id !== id));
    setConfirmDeleteId(null);
    if (editingId === id) {
      cancelEditing();
    }
    onNotify('Deleted FAQ item.');
  };

  const handleMoveFaq = (id: string, direction: 'up' | 'down') => {
    const idx = faqs.findIndex((item) => item.id === id);
    if (idx === -1) return;
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= faqs.length) return;
    const next = [...faqs];
    const [moved] = next.splice(idx, 1);
    next.splice(targetIdx, 0, moved);
    onChangeFaqs(next);
  };

  const handleResetDefaults = () => {
    onChangeFaqs(DEFAULT_SITE_CONFIG.faqs);
    setEditingId(null);
    setConfirmDeleteId(null);
    setFilterCategory('All');
    setSearchQuery('');
    onNotify('Restored default FAQs.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#ECE6EA] pb-4">
        <div>
          <div className="flex items-center gap-2">
            <HelpCircle className="h-4 w-4 text-[#E85D91]" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-[#25232A]">
              Frequently Asked Questions
            </h2>
          </div>
          <p className="mt-1 text-xs text-[#77727A]">
            Create, edit, reorder, categorize, or remove FAQs displayed on the public FAQ page and
            structured FAQ schema.
          </p>
        </div>
        <button
          type="button"
          onClick={handleResetDefaults}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#ECE6EA] bg-white px-3 py-1.5 text-xs font-medium text-[#25232A] hover:bg-[#FFF3F7] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Default FAQs</span>
        </button>
      </div>

      {/* Create New FAQ Form */}
      <form
        onSubmit={handleCreateFaq}
        className="rounded-xl border border-[#ECE6EA] bg-[#FFF3F7]/50 p-5 space-y-3.5"
      >
        <h3 className="text-sm font-semibold text-[#25232A]">Add New FAQ</h3>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
          <div className="sm:col-span-4">
            <label
              htmlFor="faq-new-category"
              className="block text-[11px] font-semibold text-[#77727A] mb-1"
            >
              Category Group
            </label>
            <select
              id="faq-new-category"
              value={newCategoryChoice}
              onChange={(e) => setNewCategoryChoice(e.target.value)}
              className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
            >
              {allCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
              <option value={CUSTOM_CATEGORY_SENTINEL}>+ Custom Category...</option>
            </select>
          </div>

          {newCategoryChoice === CUSTOM_CATEGORY_SENTINEL ? (
            <div className="sm:col-span-8">
              <label
                htmlFor="faq-new-custom-category"
                className="block text-[11px] font-semibold text-[#77727A] mb-1"
              >
                New Category Name
              </label>
              <input
                id="faq-new-custom-category"
                type="text"
                required
                placeholder="e.g. Move-Out & Condo Rules"
                value={newCustomCategory}
                onChange={(e) => setNewCustomCategory(e.target.value)}
                className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
              />
            </div>
          ) : (
            <div className="sm:col-span-8">
              <label
                htmlFor="faq-new-question"
                className="block text-[11px] font-semibold text-[#77727A] mb-1"
              >
                Question
              </label>
              <input
                id="faq-new-question"
                type="text"
                required
                placeholder="e.g. Can I request eco-friendly or unscented cleaning products?"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
              />
            </div>
          )}
        </div>

        {newCategoryChoice === CUSTOM_CATEGORY_SENTINEL && (
          <div>
            <label
              htmlFor="faq-new-question-custom"
              className="block text-[11px] font-semibold text-[#77727A] mb-1"
            >
              Question
            </label>
            <input
              id="faq-new-question-custom"
              type="text"
              required
              placeholder="e.g. Do I need to book a condo service elevator before move-out cleaning?"
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
            />
          </div>
        )}

        <div>
          <label
            htmlFor="faq-new-answer"
            className="block text-[11px] font-semibold text-[#77727A] mb-1"
          >
            Answer
          </label>
          <textarea
            id="faq-new-answer"
            required
            rows={3}
            placeholder="Write a clear, straightforward answer for Toronto and GTA customers..."
            value={newAnswer}
            onChange={(e) => setNewAnswer(e.target.value)}
            className="w-full rounded-lg border border-[#ECE6EA] bg-white p-3 text-sm"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#D9364F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#BD2840] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add FAQ</span>
          </button>
        </div>
      </form>

      {/* Filter by Category + Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setFilterCategory('All')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              activeFilter === 'All'
                ? 'border-[#D9364F] bg-[#FFF3F7] text-[#D9364F]'
                : 'border-[#ECE6EA] bg-white text-[#77727A] hover:text-[#25232A]'
            }`}
          >
            All ({faqs.length})
          </button>
          {allCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCategory(cat)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                activeFilter === cat
                  ? 'border-[#D9364F] bg-[#FFF3F7] text-[#D9364F]'
                  : 'border-[#ECE6EA] bg-white text-[#77727A] hover:text-[#25232A]'
              }`}
            >
              {cat} ({categoryCounts[cat] || 0})
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#77727A]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions or answers..."
            aria-label="Search FAQs"
            className="h-9 w-full rounded-lg border border-[#ECE6EA] bg-white pl-8 pr-3 text-xs"
          />
        </div>
      </div>

      {/* Grouped FAQ List */}
      {groupedFaqs.length === 0 ? (
        <div className="rounded-xl border border-[#ECE6EA] bg-[#FAF8F9] p-10 text-center">
          <p className="font-display text-base font-semibold text-[#25232A]">
            No FAQs match the current filter
          </p>
          <p className="mt-1 text-xs text-[#77727A]">
            {faqs.length === 0
              ? 'Add your first FAQ using the form above or restore defaults.'
              : 'Clear your search query or select All categories.'}
          </p>
          {(activeFilter !== 'All' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setFilterCategory('All');
                setSearchQuery('');
              }}
              className="mt-3 rounded-lg border border-[#ECE6EA] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#25232A] hover:border-[#E85D91] cursor-pointer"
            >
              Clear Filters
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {groupedFaqs.map(([categoryName, items]) => (
            <div key={categoryName} className="space-y-2.5">
              <div className="flex items-center justify-between border-b border-[#ECE6EA] pb-2">
                <div className="flex items-center gap-2">
                  <FolderOpen className="h-3.5 w-3.5 text-[#E85D91]" aria-hidden="true" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#25232A]">
                    {categoryName}
                  </h3>
                </div>
                <span className="text-[11px] font-medium text-[#77727A] tabular-nums">
                  {items.length} {items.length === 1 ? 'question' : 'questions'}
                </span>
              </div>

              <div className="space-y-2.5">
                {items.map((faq) => {
                  const globalIdx = faqs.findIndex((f) => f.id === faq.id);
                  const isEditing = editingId === faq.id;
                  const isConfirmingDelete = confirmDeleteId === faq.id;

                  if (isEditing) {
                    return (
                      <div
                        key={faq.id}
                        className="rounded-xl border border-[#E85D91] bg-[#FFF3F7]/40 p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-[#D9364F]">Editing FAQ</span>
                          <button
                            type="button"
                            onClick={cancelEditing}
                            aria-label="Cancel editing FAQ"
                            className="p-1 text-[#77727A] hover:text-[#25232A] cursor-pointer"
                          >
                            <X className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                          <div className="sm:col-span-4">
                            <label
                              htmlFor={`edit-cat-${faq.id}`}
                              className="block text-[11px] font-semibold text-[#77727A] mb-1"
                            >
                              Category Group
                            </label>
                            <select
                              id={`edit-cat-${faq.id}`}
                              value={editCategoryChoice}
                              onChange={(e) => setEditCategoryChoice(e.target.value)}
                              className="h-9 w-full rounded-lg border border-[#ECE6EA] bg-white px-2.5 text-xs"
                            >
                              {allCategories.map((cat) => (
                                <option key={cat} value={cat}>
                                  {cat}
                                </option>
                              ))}
                              <option value={CUSTOM_CATEGORY_SENTINEL}>
                                + Custom Category...
                              </option>
                            </select>
                          </div>

                          {editCategoryChoice === CUSTOM_CATEGORY_SENTINEL && (
                            <div className="sm:col-span-8">
                              <label
                                htmlFor={`edit-custom-cat-${faq.id}`}
                                className="block text-[11px] font-semibold text-[#77727A] mb-1"
                              >
                                Custom Category Name
                              </label>
                              <input
                                id={`edit-custom-cat-${faq.id}`}
                                type="text"
                                required
                                value={editCustomCategory}
                                onChange={(e) => setEditCustomCategory(e.target.value)}
                                className="h-9 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-xs"
                              />
                            </div>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor={`edit-q-${faq.id}`}
                            className="block text-[11px] font-semibold text-[#77727A] mb-1"
                          >
                            Question
                          </label>
                          <input
                            id={`edit-q-${faq.id}`}
                            type="text"
                            required
                            value={editQuestion}
                            onChange={(e) => setEditQuestion(e.target.value)}
                            className="h-10 w-full rounded-lg border border-[#ECE6EA] bg-white px-3 text-sm"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor={`edit-a-${faq.id}`}
                            className="block text-[11px] font-semibold text-[#77727A] mb-1"
                          >
                            Answer
                          </label>
                          <textarea
                            id={`edit-a-${faq.id}`}
                            rows={3}
                            required
                            value={editAnswer}
                            onChange={(e) => setEditAnswer(e.target.value)}
                            className="w-full rounded-lg border border-[#ECE6EA] bg-white p-3 text-sm"
                          />
                        </div>

                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={cancelEditing}
                            className="rounded-lg border border-[#ECE6EA] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#25232A] hover:bg-[#FAF8F9] cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSaveEdit(faq.id)}
                            disabled={
                              !editQuestion.trim() ||
                              !editAnswer.trim() ||
                              (editCategoryChoice === CUSTOM_CATEGORY_SENTINEL &&
                                !editCustomCategory.trim())
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#D9364F] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#BD2840] disabled:opacity-45 cursor-pointer"
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Save Changes</span>
                          </button>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={faq.id}
                      className="rounded-lg border border-[#ECE6EA] bg-white p-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 hover:border-[#F2D5E0] transition-colors"
                    >
                      <div className="min-w-0 space-y-1.5">
                        <p className="text-sm font-semibold text-[#25232A] leading-snug">
                          {faq.question}
                        </p>
                        <p className="text-xs leading-relaxed text-[#77727A]">{faq.answer}</p>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleMoveFaq(faq.id, 'up')}
                          disabled={globalIdx <= 0}
                          aria-label={`Move "${faq.question}" up`}
                          title="Move up"
                          className="rounded-md p-1.5 text-[#77727A] hover:bg-[#FAF8F9] hover:text-[#25232A] disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveFaq(faq.id, 'down')}
                          disabled={globalIdx === faqs.length - 1}
                          aria-label={`Move "${faq.question}" down`}
                          title="Move down"
                          className="rounded-md p-1.5 text-[#77727A] hover:bg-[#FAF8F9] hover:text-[#25232A] disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => startEditing(faq)}
                          aria-label={`Edit "${faq.question}"`}
                          className="inline-flex items-center gap-1 rounded-md border border-[#ECE6EA] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#25232A] hover:border-[#E85D91] hover:text-[#D9364F] cursor-pointer"
                        >
                          <Pencil className="h-3 w-3" aria-hidden="true" />
                          <span>Edit</span>
                        </button>

                        {isConfirmingDelete ? (
                          <div className="inline-flex items-center gap-1 ml-1">
                            <button
                              type="button"
                              onClick={() => handleDeleteFaq(faq.id)}
                              className="rounded-md bg-[#D9364F] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#BD2840] cursor-pointer"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded-md border border-[#ECE6EA] bg-white px-2 py-1 text-[11px] font-medium text-[#77727A] hover:text-[#25232A] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(faq.id)}
                            aria-label={`Delete "${faq.question}"`}
                            className="rounded-md p-1.5 text-[#77727A] hover:bg-[#FFF3F7] hover:text-[#D9364F] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
