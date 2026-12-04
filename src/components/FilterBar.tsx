import { Filter, RotateCcw, Shuffle } from 'lucide-react';
import { TOPICS } from '../data/topics';
import type { PracticeFilter, QuestionType, StatusFilter, TopicId } from '../types/quiz';

interface FilterBarProps {
  filter: PracticeFilter;
  onChangeFilter: (next: PracticeFilter) => void;
  totalMatching: number;
  weakCount: number;
  masteredCount: number;
  topicCounts: Record<TopicId, number>;
  onResetSession: () => void;
}

const QUESTION_TYPES: Array<{ id: QuestionType; label: string }> = [
  { id: 'mcq', label: 'Multiple Choice' },
  { id: 'tf', label: 'True / False' },
  { id: 'identification', label: 'Identification' },
];

const STATUS_OPTIONS: Array<{ id: StatusFilter; label: string }> = [
  { id: 'all', label: 'All Items' },
  { id: 'missed', label: 'Missed / Weak' },
  { id: 'unmastered', label: 'Unmastered' },
  { id: 'mastered', label: 'Mastered' },
];

export function FilterBar({
  filter,
  onChangeFilter,
  totalMatching,
  weakCount,
  masteredCount,
  topicCounts,
  onResetSession,
}: FilterBarProps) {
  const toggleTopic = (topicId: TopicId) => {
    const exists = filter.topics.includes(topicId);
    const nextTopics = exists
      ? filter.topics.filter((t) => t !== topicId)
      : [...filter.topics, topicId];
    onChangeFilter({ ...filter, topics: nextTopics });
  };

  const toggleType = (typeId: QuestionType) => {
    const exists = filter.types.includes(typeId);
    const nextTypes = exists
      ? filter.types.filter((t) => t !== typeId)
      : [...filter.types, typeId];
    onChangeFilter({ ...filter, types: nextTypes });
  };

  const hasActiveFilters =
    filter.topics.length > 0 || filter.types.length > 0 || filter.status !== 'all';

  return (
    <section
      aria-label="Practice filters"
      className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs transition-colors sm:p-5 dark:border-[#334155] dark:bg-[#1E293B]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 dark:border-[#334155]/70">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-[#4F46E5] dark:text-indigo-400" />
          <h2 className="text-sm font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#F8FAFC]">
            Filter Study Deck
          </h2>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold tracking-[0.04em] tabular-nums text-[#475569] dark:bg-[#0F172A]/70 dark:text-[#94A3B8]">
            {totalMatching} {totalMatching === 1 ? 'item' : 'items'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onChangeFilter({ ...filter, shuffle: !filter.shuffle })}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              filter.shuffle
                ? 'border-[#4F46E5] bg-indigo-50 text-[#4338CA] dark:border-[#6366F1] dark:bg-indigo-500/15 dark:text-indigo-200'
                : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50 dark:border-[#334155] dark:bg-[#0F172A]/50 dark:text-[#94A3B8] dark:hover:bg-[#0F172A]/80 dark:hover:text-[#F8FAFC]'
            }`}
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>{filter.shuffle ? 'Shuffled' : 'Ordered'}</span>
          </button>

          <button
            type="button"
            onClick={onResetSession}
            title="Restart current deck from item 1"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#475569] transition hover:bg-slate-50 hover:text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A]/50 dark:text-[#94A3B8] dark:hover:bg-[#0F172A]/80 dark:hover:text-[#F8FAFC]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Restart Deck</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={() =>
                onChangeFilter({
                  ...filter,
                  topics: [],
                  types: [],
                  status: 'all',
                })
              }
              className="rounded-lg px-2 py-1.5 text-xs font-semibold text-[#4F46E5] transition hover:bg-indigo-50 dark:text-indigo-300 dark:hover:bg-indigo-500/15"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      <div className="mt-3.5 space-y-3">
        {/* Topics */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold uppercase tracking-[0.04em] text-[#475569] dark:text-[#94A3B8]">
            Topic:
          </span>
          <button
            type="button"
            onClick={() => onChangeFilter({ ...filter, topics: [] })}
            className={`rounded-full border px-3 py-1 text-xs font-semibold tracking-[0.04em] transition ${
              filter.topics.length === 0
                ? 'border-[#4F46E5] bg-[#4F46E5] text-white shadow-xs dark:border-[#6366F1] dark:bg-[#6366F1]'
                : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-slate-300 hover:bg-slate-100 dark:border-[#334155] dark:bg-[#0F172A]/50 dark:text-[#94A3B8] dark:hover:border-slate-500 dark:hover:text-[#F8FAFC]'
            }`}
          >
            All Topics
          </button>
          {TOPICS.map((topic) => {
            const active = filter.topics.includes(topic.id);
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => toggleTopic(topic.id)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold tracking-[0.04em] transition ${
                  active
                    ? 'border-[#4F46E5] bg-[#4F46E5] text-white shadow-xs dark:border-[#6366F1] dark:bg-[#6366F1]'
                    : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#4F46E5]/40 hover:bg-slate-50 dark:border-[#334155] dark:bg-[#0F172A]/50 dark:text-[#F8FAFC] dark:hover:border-[#6366F1]/50 dark:hover:bg-[#0F172A]/80'
                }`}
              >
                {topic.shortTitle}{' '}
                <span
                  className={`tabular-nums ${
                    active ? 'text-indigo-100' : 'text-[#475569] dark:text-[#94A3B8]'
                  }`}
                >
                  ({topicCounts[topic.id] ?? 0})
                </span>
              </button>
            );
          })}
        </div>

        {/* Question Type & Mastery Status */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold uppercase tracking-[0.04em] text-[#475569] dark:text-[#94A3B8]">
              Format:
            </span>
            <button
              type="button"
              onClick={() => onChangeFilter({ ...filter, types: [] })}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-[0.04em] transition ${
                filter.types.length === 0
                  ? 'border-[#4F46E5] bg-[#4F46E5] text-white dark:border-[#6366F1] dark:bg-[#6366F1]'
                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:bg-slate-100 dark:border-[#334155] dark:bg-[#0F172A]/50 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
              }`}
            >
              All Formats
            </button>
            {QUESTION_TYPES.map((qt) => {
              const active = filter.types.includes(qt.id);
              return (
                <button
                  key={qt.id}
                  type="button"
                  onClick={() => toggleType(qt.id)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-[0.04em] transition ${
                    active
                      ? 'border-[#4F46E5] bg-indigo-50 text-[#4338CA] dark:border-[#6366F1] dark:bg-indigo-500/20 dark:text-indigo-200'
                      : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50 dark:border-[#334155] dark:bg-[#0F172A]/50 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {qt.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold uppercase tracking-[0.04em] text-[#475569] dark:text-[#94A3B8]">
              Focus:
            </span>
            {STATUS_OPTIONS.map((opt) => {
              const active = filter.status === opt.id;
              const extraCount =
                opt.id === 'missed'
                  ? ` (${weakCount})`
                  : opt.id === 'mastered'
                    ? ` (${masteredCount})`
                    : '';

              let activeClass =
                'border-[#4F46E5] bg-indigo-50 text-[#4338CA] dark:border-[#6366F1] dark:bg-indigo-500/20 dark:text-indigo-200';
              if (opt.id === 'missed') {
                activeClass =
                  'border-[#F43F5E] bg-rose-500/10 text-rose-800 dark:border-[#F43F5E] dark:bg-rose-500/15 dark:text-rose-200';
              } else if (opt.id === 'mastered') {
                activeClass =
                  'border-[#10B981] bg-emerald-500/10 text-emerald-800 dark:border-[#10B981] dark:bg-emerald-500/15 dark:text-emerald-200';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeFilter({ ...filter, status: opt.id })}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-[0.04em] tabular-nums transition ${
                    active
                      ? activeClass
                      : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50 dark:border-[#334155] dark:bg-[#0F172A]/50 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {opt.label}
                  {extraCount}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
