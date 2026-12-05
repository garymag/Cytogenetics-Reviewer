import { useState } from 'react';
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
  const [mobileExpanded, setMobileExpanded] = useState(false);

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

  const activeFilterCount =
    filter.topics.length + filter.types.length + (filter.status !== 'all' ? 1 : 0);
  const hasActiveFilters = activeFilterCount > 0;

  return (
    <section
      aria-label="Practice filters"
      className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-3.5 shadow-xs transition-colors duration-200 sm:p-5 dark:border-[#282836] dark:bg-[#15151D]"
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-2.5 ${
          mobileExpanded
            ? 'border-b border-[#E7E0D4]/70 pb-3 dark:border-[#282836]'
            : 'md:border-b md:border-[#E7E0D4]/70 md:pb-3 md:dark:border-[#282836]'
        }`}
      >
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-[#7C3AED] dark:text-[#8B5CF6]" />
          <h2 className="text-sm font-bold tracking-[-0.01em] text-[#121216] dark:text-[#FAF7F2]">
            Filter Study Deck
          </h2>
          <span className="rounded-full bg-[#F2ECE1] px-2.5 py-0.5 text-xs font-semibold tracking-[0.04em] tabular-nums text-[#52505B] dark:bg-[#07070A] dark:text-[#A09EAB]">
            {totalMatching} {totalMatching === 1 ? 'item' : 'items'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => onChangeFilter({ ...filter, shuffle: !filter.shuffle })}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold tracking-[0.04em] transition-colors duration-200 ${
              filter.shuffle
                ? 'border-[#7C3AED] bg-[rgba(124,58,237,0.10)] text-[#6D28D9] dark:border-[#8B5CF6] dark:bg-[#8B5CF6]/15 dark:text-[#C4B5FD]'
                : 'border-[#E7E0D4] bg-[#FFFFFF] text-[#52505B] hover:bg-[#FAF7F2] dark:border-[#282836] dark:bg-[#0B0B0F]/60 dark:text-[#A09EAB] dark:hover:bg-[#1E1E2B] dark:hover:text-[#FAF7F2]'
            }`}
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>{filter.shuffle ? 'Shuffled' : 'Ordered'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileExpanded((prev) => !prev)}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E7E0D4] bg-[#FAF7F2] px-2.5 py-1.5 text-xs font-semibold tracking-[0.04em] text-[#121216] transition-colors duration-200 hover:bg-[#F2ECE1] md:hidden dark:border-[#282836] dark:bg-[#0B0B0F]/80 dark:text-[#FAF7F2] dark:hover:bg-[#1E1E2B]"
          >
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="inline-flex items-center justify-center rounded-full bg-[#7C3AED] px-1.5 py-0.5 text-[0.625rem] font-bold leading-none text-white dark:bg-[#8B5CF6]">
                {activeFilterCount}
              </span>
            )}
            <span>{mobileExpanded ? '▲' : '▼'}</span>
          </button>

          <button
            type="button"
            onClick={onResetSession}
            title="Restart current deck from item 1"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#E7E0D4] bg-[#FFFFFF] px-2.5 py-1.5 text-xs font-semibold tracking-[0.04em] text-[#52505B] transition-colors duration-200 hover:bg-[#FAF7F2] hover:text-[#121216] dark:border-[#282836] dark:bg-[#0B0B0F]/60 dark:text-[#A09EAB] dark:hover:bg-[#1E1E2B] dark:hover:text-[#FAF7F2]"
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
              className="rounded-lg px-2 py-1.5 text-xs font-semibold tracking-[0.04em] text-[#7C3AED] transition-colors duration-200 hover:bg-[rgba(124,58,237,0.10)] dark:text-[#C4B5FD] dark:hover:bg-[#8B5CF6]/15"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      <div className={`${mobileExpanded ? 'block' : 'hidden'} md:block mt-3.5 space-y-3`}>
        {/* Topics */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold uppercase tracking-[0.04em] text-[#52505B] dark:text-[#A09EAB]">
            Topic:
          </span>
          <button
            type="button"
            onClick={() => onChangeFilter({ ...filter, topics: [] })}
            className={`rounded-full border px-3 py-1 text-xs font-semibold tracking-[0.04em] transition-colors duration-200 ${
              filter.topics.length === 0
                ? 'border-[#7C3AED] bg-[#7C3AED] text-white shadow-xs dark:border-[#8B5CF6] dark:bg-[#8B5CF6]'
                : 'border-[#E7E0D4] bg-[#FAF7F2] text-[#52505B] hover:border-[#7C3AED]/40 hover:bg-[#F2ECE1] dark:border-[#282836] dark:bg-[#0B0B0F]/60 dark:text-[#A09EAB] dark:hover:border-[#8B5CF6]/50 dark:hover:bg-[#1E1E2B] dark:hover:text-[#FAF7F2]'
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
                className={`rounded-full border px-3 py-1 text-xs font-semibold tracking-[0.04em] transition-colors duration-200 ${
                  active
                    ? 'border-[#7C3AED] bg-[#7C3AED] text-white shadow-xs dark:border-[#8B5CF6] dark:bg-[#8B5CF6]'
                    : 'border-[#E7E0D4] bg-[#FFFFFF] text-[#121216] hover:border-[#7C3AED]/45 hover:bg-[#FAF7F2] dark:border-[#282836] dark:bg-[#0B0B0F]/60 dark:text-[#FAF7F2] dark:hover:border-[#8B5CF6]/50 dark:hover:bg-[#1E1E2B]'
                }`}
              >
                {topic.shortTitle}{' '}
                <span
                  className={`tabular-nums ${
                    active ? 'text-purple-100' : 'text-[#52505B] dark:text-[#A09EAB]'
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
            <span className="mr-1 text-xs font-semibold uppercase tracking-[0.04em] text-[#52505B] dark:text-[#A09EAB]">
              Format:
            </span>
            <button
              type="button"
              onClick={() => onChangeFilter({ ...filter, types: [] })}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-[0.04em] transition-colors duration-200 ${
                filter.types.length === 0
                  ? 'border-[#EC4899] bg-[#EC4899] text-white dark:border-[#F472B6] dark:bg-[#F472B6] dark:text-[#0B0B0F]'
                  : 'border-[#E7E0D4] bg-[#FAF7F2] text-[#52505B] hover:bg-[#F2ECE1] dark:border-[#282836] dark:bg-[#0B0B0F]/60 dark:text-[#A09EAB] dark:hover:bg-[#1E1E2B] dark:hover:text-[#FAF7F2]'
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
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-[0.04em] transition-colors duration-200 ${
                    active
                      ? 'border-[#EC4899] bg-[#EC4899]/10 text-[#BE185D] dark:border-[#F472B6] dark:bg-[#F472B6]/15 dark:text-[#F472B6]'
                      : 'border-[#E7E0D4] bg-[#FFFFFF] text-[#52505B] hover:border-[#EC4899]/40 hover:bg-[#FAF7F2] dark:border-[#282836] dark:bg-[#0B0B0F]/60 dark:text-[#A09EAB] dark:hover:border-[#F472B6]/40 dark:hover:bg-[#1E1E2B] dark:hover:text-[#FAF7F2]'
                  }`}
                >
                  {qt.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold uppercase tracking-[0.04em] text-[#52505B] dark:text-[#A09EAB]">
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
                'border-[#7C3AED] bg-[rgba(124,58,237,0.10)] text-[#6D28D9] dark:border-[#8B5CF6] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]';
              if (opt.id === 'missed') {
                activeClass =
                  'border-[#EC4899] bg-[#EC4899]/12 text-[#BE185D] dark:border-[#F472B6] dark:bg-[#F472B6]/15 dark:text-[#F472B6]';
              } else if (opt.id === 'mastered') {
                activeClass =
                  'border-[#10B981] bg-[#10B981]/10 text-emerald-800 dark:border-[#10B981] dark:bg-[#10B981]/15 dark:text-emerald-300';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeFilter({ ...filter, status: opt.id })}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-[0.04em] tabular-nums transition-colors duration-200 ${
                    active
                      ? activeClass
                      : 'border-[#E7E0D4] bg-[#FFFFFF] text-[#52505B] hover:bg-[#FAF7F2] dark:border-[#282836] dark:bg-[#0B0B0F]/60 dark:text-[#A09EAB] dark:hover:bg-[#1E1E2B] dark:hover:text-[#FAF7F2]'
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
