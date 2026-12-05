import { useMemo, useState } from 'react';
import { AlertCircle, Clock, History, Play, ShieldCheck } from 'lucide-react';
import { ALL_QUESTIONS, filterQuestions } from '../data/questions';
import { TOPICS } from '../data/topics';
import type {
  ExamConfig,
  ExamHistoryEntry,
  QuestionProgress,
  QuestionType,
  TopicId,
} from '../types/quiz';
import { formatDuration } from '../utils/answerMatching';

interface ExamSetupProps {
  progress: Record<string, QuestionProgress>;
  weakCount: number;
  examHistory: ExamHistoryEntry[];
  onStartExam: (config: ExamConfig) => void;
}

const QUESTION_COUNT_PRESETS = [10, 20, 30, 50, 90];
const TIME_LIMIT_PRESETS = [10, 15, 20, 30, 45, 60];

export function ExamSetup({
  progress,
  weakCount,
  examHistory,
  onStartExam,
}: ExamSetupProps) {
  const [selectedTopics, setSelectedTopics] = useState<TopicId[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<QuestionType[]>([
    'mcq',
    'tf',
    'identification',
  ]);
  const [requestedCount, setRequestedCount] = useState<number>(30);
  const [timed, setTimed] = useState<boolean>(true);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState<number>(20);
  const [prioritizeMissed, setPrioritizeMissed] = useState<boolean>(false);

  const availablePool = useMemo(() => {
    return filterQuestions(ALL_QUESTIONS, {
      topics: selectedTopics,
      types: selectedTypes,
      status: 'all',
      progress,
    });
  }, [selectedTopics, selectedTypes, progress]);

  const effectiveCount = Math.min(requestedCount, availablePool.length);

  const toggleTopic = (topicId: TopicId) => {
    setSelectedTopics((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId],
    );
  };

  const toggleType = (typeId: QuestionType) => {
    setSelectedTypes((prev) => {
      if (prev.includes(typeId)) {
        return prev.length > 1 ? prev.filter((t) => t !== typeId) : prev;
      }
      return [...prev, typeId];
    });
  };

  const handleStart = () => {
    if (effectiveCount === 0) return;
    onStartExam({
      topics: selectedTopics,
      types: selectedTypes,
      questionCount: effectiveCount,
      timed,
      timeLimitMinutes,
      prioritizeMissed,
    });
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Left 2 Columns: Exam Configurator */}
      <section className="space-y-6 rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-4 shadow-xs transition-colors duration-200 sm:p-7 lg:col-span-2 dark:border-[#282836] dark:bg-[#15151D]">
        <div className="border-b border-[#E7E0D4]/70 pb-4 dark:border-[#282836]">
          <h2 className="text-[1.25rem] font-bold leading-[1.25] tracking-[-0.02em] text-[#121216] sm:text-[1.5rem] dark:text-[#FAF7F2]">
            Configure Mock Exam
          </h2>
          <p className="mt-1.5 max-w-[65ch] text-[0.9375rem] font-normal leading-[1.65] tracking-[0.005em] text-[#52505B] dark:text-[#A09EAB]">
            Simulate exam conditions with mixed question formats. Answers are graded only upon
            submission.
          </p>
        </div>

        {/* 1. Topics */}
        <div>
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-[0.04em] text-[#52505B] dark:text-[#A09EAB]">
              1. Topics Included
            </label>
            <button
              type="button"
              onClick={() => setSelectedTopics([])}
              className="text-xs font-semibold tracking-[0.04em] text-[#7C3AED] transition-colors duration-200 hover:text-[#6D28D9] dark:text-[#C4B5FD] dark:hover:text-[#FAF7F2]"
            >
              {selectedTopics.length === 0 ? 'All 6 Topics Selected' : 'Select All Topics'}
            </button>
          </div>
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {TOPICS.map((topic) => {
              const isAll = selectedTopics.length === 0;
              const isSelected = selectedTopics.includes(topic.id);
              const active = isAll || isSelected;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => toggleTopic(topic.id)}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition-colors duration-200 ${
                    isSelected
                      ? 'border-[#7C3AED] bg-[rgba(124,58,237,0.10)] text-[#121216] ring-1 ring-[#7C3AED]/35 dark:border-[#8B5CF6] dark:bg-[#8B5CF6]/15 dark:text-[#FAF7F2]'
                      : isAll
                        ? 'border-[#E7E0D4] bg-[#FAF7F2] text-[#121216] hover:border-[#7C3AED]/45 hover:bg-[#F2ECE1] dark:border-[#282836] dark:bg-[#0B0B0F]/60 dark:text-[#FAF7F2] dark:hover:border-[#8B5CF6]/50 dark:hover:bg-[#1E1E2B]'
                        : 'border-[#E7E0D4] bg-[#FFFFFF] text-[#52505B] hover:bg-[#FAF7F2] dark:border-[#282836] dark:bg-[#0B0B0F]/25 dark:text-[#A09EAB] dark:hover:bg-[#1E1E2B] dark:hover:text-[#FAF7F2]'
                  }`}
                >
                  <span className="truncate">{topic.shortTitle}</span>
                  <span
                    className={`ml-2 text-xs font-semibold tracking-[0.04em] ${
                      active
                        ? 'text-[#7C3AED] dark:text-[#C4B5FD]'
                        : 'text-[#52505B] dark:text-[#A09EAB]'
                    }`}
                  >
                    {isSelected ? 'Included' : isAll ? 'Auto' : 'Excluded'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Question Formats */}
        <div>
          <label className="text-xs font-semibold uppercase tracking-[0.04em] text-[#52505B] dark:text-[#A09EAB]">
            2. Question Formats (at least 1)
          </label>
          <div className="mt-2.5 flex flex-wrap gap-2.5">
            {(
              [
                { id: 'mcq', label: 'Multiple Choice' },
                { id: 'tf', label: 'True or False' },
                { id: 'identification', label: 'Identification' },
              ] as const
            ).map((fmt) => {
              const active = selectedTypes.includes(fmt.id);
              return (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => toggleType(fmt.id)}
                  className={`rounded-xl border px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                    active
                      ? 'border-[#EC4899] bg-[#EC4899]/12 text-[#BE185D] shadow-xs dark:border-[#F472B6] dark:bg-[#F472B6]/15 dark:text-[#F472B6]'
                      : 'border-[#E7E0D4] bg-[#FFFFFF] text-[#52505B] hover:bg-[#FAF7F2] dark:border-[#282836] dark:bg-[#0B0B0F]/60 dark:text-[#A09EAB] dark:hover:bg-[#1E1E2B] dark:hover:text-[#FAF7F2]'
                  }`}
                >
                  {fmt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Question Count & Weak Priority */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.04em] tabular-nums text-[#52505B] dark:text-[#A09EAB]">
              3. Number of Items ({availablePool.length} available)
            </label>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {QUESTION_COUNT_PRESETS.map((preset) => {
                const disabled = preset > availablePool.length && preset !== 90;
                const label = preset === 90 ? `All (${availablePool.length})` : String(preset);
                const active =
                  preset === 90
                    ? requestedCount >= availablePool.length
                    : requestedCount === preset;

                return (
                  <button
                    key={preset}
                    type="button"
                    disabled={disabled}
                    onClick={() => setRequestedCount(preset === 90 ? availablePool.length : preset)}
                    className={`rounded-xl border px-3.5 py-2 text-sm font-semibold tabular-nums transition-colors duration-200 ${
                      active
                        ? 'border-[#7C3AED] bg-[#7C3AED] text-white dark:border-[#8B5CF6] dark:bg-[#8B5CF6]'
                        : 'border-[#E7E0D4] bg-[#FFFFFF] text-[#121216] hover:bg-[#FAF7F2] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#282836] dark:bg-[#0B0B0F]/60 dark:text-[#FAF7F2] dark:hover:bg-[#1E1E2B]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.04em] text-[#52505B] dark:text-[#A09EAB]">
              4. Weak Items Priority
            </label>
            <button
              type="button"
              onClick={() => setPrioritizeMissed((p) => !p)}
              className={`mt-2.5 flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-semibold tabular-nums transition-colors duration-200 ${
                prioritizeMissed
                  ? 'border-[#EC4899] bg-[#EC4899]/12 text-[#BE185D] dark:border-[#F472B6] dark:bg-[#F472B6]/15 dark:text-[#F472B6]'
                  : 'border-[#E7E0D4] bg-[#FFFFFF] text-[#121216] hover:bg-[#FAF7F2] dark:border-[#282836] dark:bg-[#0B0B0F]/60 dark:text-[#FAF7F2] dark:hover:bg-[#1E1E2B]'
              }`}
            >
              <span className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-[#EC4899] dark:text-[#F472B6]" />
                <span>Prioritize Missed Items ({weakCount})</span>
              </span>
              <span className="text-xs font-semibold tracking-[0.04em]">
                {prioritizeMissed ? 'ON' : 'OFF'}
              </span>
            </button>
          </div>
        </div>

        {/* 5. Timer Settings */}
        <div className="rounded-xl border border-[#E7E0D4] bg-[#FAF7F2] p-4 dark:border-[#282836] dark:bg-[#0B0B0F]/60">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-[#EA580C] dark:text-[#F97316]" />
              <div>
                <p className="text-sm font-bold text-[#121216] dark:text-[#FAF7F2]">Exam Timer</p>
                <p className="text-xs text-[#52505B] dark:text-[#A09EAB]">
                  Timed exams auto-submit when the countdown reaches 00:00.
                </p>
              </div>
            </div>

            <div className="flex rounded-lg border border-[#E7E0D4] bg-[#FFFFFF] p-0.5 dark:border-[#282836] dark:bg-[#15151D]">
              <button
                type="button"
                onClick={() => setTimed(true)}
                className={`rounded-md px-3 py-1 text-xs font-semibold tracking-[0.04em] transition-colors duration-200 ${
                  timed
                    ? 'bg-[#7C3AED] text-white dark:bg-[#8B5CF6]'
                    : 'text-[#52505B] hover:text-[#121216] dark:text-[#A09EAB] dark:hover:text-[#FAF7F2]'
                }`}
              >
                Timed
              </button>
              <button
                type="button"
                onClick={() => setTimed(false)}
                className={`rounded-md px-3 py-1 text-xs font-semibold tracking-[0.04em] transition-colors duration-200 ${
                  !timed
                    ? 'bg-[#7C3AED] text-white dark:bg-[#8B5CF6]'
                    : 'text-[#52505B] hover:text-[#121216] dark:text-[#A09EAB] dark:hover:text-[#FAF7F2]'
                }`}
              >
                Untimed
              </button>
            </div>
          </div>

          {timed && (
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#E7E0D4] pt-3 dark:border-[#282836]">
              <span className="mr-1 text-xs font-semibold text-[#52505B] dark:text-[#A09EAB]">
                Duration:
              </span>
              {TIME_LIMIT_PRESETS.map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setTimeLimitMinutes(mins)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-[0.04em] tabular-nums transition-colors duration-200 ${
                    timeLimitMinutes === mins
                      ? 'border-[#7C3AED] bg-[rgba(124,58,237,0.10)] text-[#6D28D9] dark:border-[#8B5CF6] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]'
                      : 'border-[#E7E0D4] bg-[#FFFFFF] text-[#52505B] hover:bg-[#F2ECE1] dark:border-[#282836] dark:bg-[#15151D] dark:text-[#A09EAB] dark:hover:bg-[#1E1E2B] dark:hover:text-[#FAF7F2]'
                  }`}
                >
                  {mins} min
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Launch CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E7E0D4]/70 pt-4 dark:border-[#282836]">
          <div className="flex items-center gap-2 text-xs font-medium tabular-nums text-[#52505B] dark:text-[#A09EAB]">
            <ShieldCheck className="h-4 w-4 text-[#7C3AED] dark:text-[#8B5CF6]" />
            <span>
              Ready:{' '}
              <strong className="text-[#121216] dark:text-[#FAF7F2]">{effectiveCount}</strong>{' '}
              questions • {timed ? `${timeLimitMinutes} min limit` : 'No time limit'}
            </span>
          </div>

          <button
            type="button"
            disabled={effectiveCount === 0}
            onClick={handleStart}
            className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-6 py-3 text-sm font-bold text-[#FFFFFF] shadow-sm transition-colors duration-200 hover:bg-[#C2410C] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#F97316] dark:text-[#0B0B0F] dark:hover:bg-[#FB923C]"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Start Mock Exam</span>
          </button>
        </div>
      </section>

      {/* Right Column: Recent Exam History */}
      <aside className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-5 shadow-xs transition-colors duration-200 sm:p-6 dark:border-[#282836] dark:bg-[#15151D]">
        <div className="flex items-center gap-2 border-b border-[#E7E0D4]/70 pb-3 dark:border-[#282836]">
          <History className="h-4 w-4 text-[#7C3AED] dark:text-[#8B5CF6]" />
          <h3 className="text-sm font-bold tracking-[-0.01em] text-[#121216] dark:text-[#FAF7F2]">
            Recent Mock Exams
          </h3>
        </div>

        {examHistory.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm font-medium text-[#52505B] dark:text-[#A09EAB]">
              No completed mock exams yet.
            </p>
            <p className="mt-1 text-xs text-[#52505B] dark:text-[#A09EAB]">
              Your exam scores and timing history will be saved automatically in this browser.
            </p>
          </div>
        ) : (
          <ul className="mt-3 space-y-2.5">
            {examHistory.slice(0, 6).map((entry) => {
              const passed = entry.percentage >= 75;
              const dateLabel = new Date(entry.timestamp).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              });

              return (
                <li
                  key={entry.id}
                  className="rounded-xl border border-[#E7E0D4] bg-[#FAF7F2] p-3 dark:border-[#282836] dark:bg-[#0B0B0F]/60"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-base font-bold tabular-nums ${
                        passed
                          ? 'text-emerald-700 dark:text-[#10B981]'
                          : 'text-[#A16207] dark:text-[#FACC15]'
                      }`}
                    >
                      {entry.percentage}%
                    </span>
                    <span className="text-xs font-semibold tracking-[0.04em] tabular-nums text-[#52505B] dark:text-[#A09EAB]">
                      {entry.correctCount}/{entry.totalQuestions} correct
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs font-medium tabular-nums text-[#52505B] dark:text-[#A09EAB]">
                    <span>{dateLabel}</span>
                    <span>
                      {entry.timed ? 'Timed' : 'Untimed'} • {formatDuration(entry.timeUsedSeconds)}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </aside>
    </div>
  );
}
