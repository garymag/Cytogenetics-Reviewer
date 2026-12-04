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
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-teal-700" />
          <h2 className="text-sm font-bold text-slate-900">Filter Study Deck</h2>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
            {totalMatching} {totalMatching === 1 ? 'item' : 'items'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onChangeFilter({ ...filter, shuffle: !filter.shuffle })}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              filter.shuffle
                ? 'border-teal-600 bg-teal-50 text-teal-800'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>{filter.shuffle ? 'Shuffled' : 'Ordered'}</span>
          </button>

          <button
            type="button"
            onClick={onResetSession}
            title="Restart current deck from item 1"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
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
              className="rounded-lg px-2 py-1.5 text-xs font-semibold text-teal-700 hover:bg-teal-50"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      <div className="mt-3.5 space-y-3">
        {/* Topics */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Topic:
          </span>
          <button
            type="button"
            onClick={() => onChangeFilter({ ...filter, topics: [] })}
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
              filter.topics.length === 0
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-slate-100'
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
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {topic.shortTitle}{' '}
                <span className={active ? 'text-teal-100' : 'text-slate-400'}>
                  ({topicCounts[topic.id] ?? 0})
                </span>
              </button>
            );
          })}
        </div>

        {/* Question Type & Mastery Status */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Format:
            </span>
            <button
              type="button"
              onClick={() => onChangeFilter({ ...filter, types: [] })}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                filter.types.length === 0
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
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
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    active
                      ? 'border-teal-700 bg-teal-50 text-teal-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {qt.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-slate-400">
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

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeFilter({ ...filter, status: opt.id })}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    active
                      ? opt.id === 'missed'
                        ? 'border-rose-600 bg-rose-50 text-rose-800'
                        : 'border-teal-700 bg-teal-50 text-teal-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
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
