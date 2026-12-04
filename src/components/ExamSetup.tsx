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
      <section className="space-y-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-7 lg:col-span-2 dark:border-[#334155] dark:bg-[#1E293B]">
        <div className="border-b border-slate-100 pb-4 dark:border-[#334155]/70">
          <h2 className="text-[1.25rem] font-bold leading-[1.25] tracking-[-0.02em] text-[#0F172A] sm:text-[1.5rem] dark:text-[#F8FAFC]">
            Configure Mock Exam
          </h2>
          <p className="mt-1.5 max-w-[65ch] text-[0.9375rem] font-normal leading-[1.65] tracking-[0.005em] text-[#475569] dark:text-[#94A3B8]">
            Simulate exam conditions with mixed question formats. Answers are graded only upon
            submission.
          </p>
        </div>

        {/* 1. Topics */}
        <div>
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-[0.04em] text-[#475569] dark:text-[#94A3B8]">
              1. Topics Included
            </label>
            <button
              type="button"
              onClick={() => setSelectedTopics([])}
              className="text-xs font-semibold text-[#4F46E5] transition hover:text-[#4338CA] dark:text-indigo-300 dark:hover:text-indigo-200"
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
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                    isSelected
                      ? 'border-[#4F46E5] bg-indigo-50/80 text-[#0F172A] ring-1 ring-[#4F46E5]/30 dark:border-[#6366F1] dark:bg-indigo-500/15 dark:text-[#F8FAFC]'
                      : isAll
                        ? 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#4F46E5]/40 dark:border-[#334155] dark:bg-[#0F172A]/50 dark:text-[#F8FAFC] dark:hover:border-[#6366F1]/50'
                        : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50 dark:border-[#334155] dark:bg-[#0F172A]/25 dark:text-[#94A3B8] dark:hover:bg-[#0F172A]/50'
                  }`}
                >
                  <span className="truncate">{topic.shortTitle}</span>
                  <span
                    className={`ml-2 text-xs ${
                      active
                        ? 'text-[#4F46E5] dark:text-indigo-300'
                        : 'text-[#475569] dark:text-[#94A3B8]'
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
          <label className="text-xs font-semibold uppercase tracking-[0.04em] text-[#475569] dark:text-[#94A3B8]">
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
                  className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                    active
                      ? 'border-[#4F46E5] bg-[#4F46E5] text-white shadow-xs dark:border-[#6366F1] dark:bg-[#6366F1]'
                      : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50 dark:border-[#334155] dark:bg-[#0F172A]/50 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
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
            <label className="text-xs font-semibold uppercase tracking-[0.04em] tabular-nums text-[#475569] dark:text-[#94A3B8]">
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
                    className={`rounded-xl border px-3.5 py-2 text-sm font-semibold tabular-nums transition ${
                      active
                        ? 'border-[#4F46E5] bg-[#4F46E5] text-white dark:border-[#6366F1] dark:bg-[#6366F1]'
                        : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#334155] dark:bg-[#0F172A]/50 dark:text-[#F8FAFC] dark:hover:bg-[#0F172A]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.04em] text-[#475569] dark:text-[#94A3B8]">
              4. Weak Items Priority
            </label>
            <button
              type="button"
              onClick={() => setPrioritizeMissed((p) => !p)}
              className={`mt-2.5 flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-semibold tabular-nums transition ${
                prioritizeMissed
                  ? 'border-[#F43F5E] bg-rose-500/10 text-rose-900 dark:border-[#F43F5E] dark:bg-rose-500/15 dark:text-rose-200'
                  : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-slate-50 dark:border-[#334155] dark:bg-[#0F172A]/50 dark:text-[#F8FAFC] dark:hover:bg-[#0F172A]'
              }`}
            >
              <span className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-[#F43F5E]" />
                <span>Prioritize Missed Items ({weakCount})</span>
              </span>
              <span className="text-xs font-semibold tracking-[0.04em]">
                {prioritizeMissed ? 'ON' : 'OFF'}
              </span>
            </button>
          </div>
        </div>

        {/* 5. Timer Settings */}
        <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#334155] dark:bg-[#0F172A]/50">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-[#4F46E5] dark:text-indigo-400" />
              <div>
                <p className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">Exam Timer</p>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                  Timed exams auto-submit when the countdown reaches 00:00.
                </p>
              </div>
            </div>

            <div className="flex rounded-lg border border-[#E2E8F0] bg-white p-0.5 dark:border-[#334155] dark:bg-[#1E293B]">
              <button
                type="button"
                onClick={() => setTimed(true)}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                  timed
                    ? 'bg-[#4F46E5] text-white dark:bg-[#6366F1]'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                }`}
              >
                Timed
              </button>
              <button
                type="button"
                onClick={() => setTimed(false)}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                  !timed
                    ? 'bg-[#4F46E5] text-white dark:bg-[#6366F1]'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                }`}
              >
                Untimed
              </button>
            </div>
          </div>

          {timed && (
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#E2E8F0] pt-3 dark:border-[#334155]">
              <span className="mr-1 text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                Duration:
              </span>
              {TIME_LIMIT_PRESETS.map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setTimeLimitMinutes(mins)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-[0.04em] tabular-nums transition ${
                      timeLimitMinutes === mins
                        ? 'border-[#4F46E5] bg-indigo-50 text-[#4338CA] dark:border-[#6366F1] dark:bg-indigo-500/20 dark:text-indigo-200'
                        : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-100 dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                    }`}
                  >
                    {mins} min
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Launch CTA */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4 dark:border-[#334155]/70">
            <div className="flex items-center gap-2 text-xs font-medium tabular-nums text-[#475569] dark:text-[#94A3B8]">
            <ShieldCheck className="h-4 w-4 text-[#4F46E5] dark:text-indigo-400" />
            <span>
              Ready:{' '}
              <strong className="text-[#0F172A] dark:text-[#F8FAFC]">{effectiveCount}</strong>{' '}
              questions • {timed ? `${timeLimitMinutes} min limit` : 'No time limit'}
            </span>
          </div>

          <button
            type="button"
            disabled={effectiveCount === 0}
            onClick={handleStart}
            className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#6366F1] dark:hover:bg-[#4F46E5]"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Start Mock Exam</span>
          </button>
        </div>
      </section>

      {/* Right Column: Recent Exam History */}
      <aside className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6 dark:border-[#334155] dark:bg-[#1E293B]">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 dark:border-[#334155]/70">
          <History className="h-4 w-4 text-[#4F46E5] dark:text-indigo-400" />
          <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            Recent Mock Exams
          </h3>
        </div>

        {examHistory.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm font-medium text-[#475569] dark:text-[#94A3B8]">
              No completed mock exams yet.
            </p>
            <p className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8]">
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
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 dark:border-[#334155] dark:bg-[#0F172A]/50"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-base font-bold tabular-nums ${
                        passed
                          ? 'text-emerald-700 dark:text-[#10B981]'
                          : 'text-amber-800 dark:text-[#FBBF24]'
                      }`}
                    >
                      {entry.percentage}%
                    </span>
                    <span className="text-xs font-semibold tracking-[0.04em] tabular-nums text-[#475569] dark:text-[#94A3B8]">
                      {entry.correctCount}/{entry.totalQuestions} correct
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs font-medium tabular-nums text-[#475569] dark:text-[#94A3B8]">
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
