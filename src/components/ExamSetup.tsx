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
      <section className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7 lg:col-span-2">
        <div className="border-b border-slate-100 pb-4">
          <h2 className="text-xl font-bold text-slate-900">Configure Mock Exam</h2>
          <p className="mt-1 text-sm text-slate-600">
            Simulate exam conditions with mixed question formats. Answers are graded only upon
            submission.
          </p>
        </div>

        {/* 1. Topics */}
        <div>
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
              1. Topics Included
            </label>
            <button
              type="button"
              onClick={() => setSelectedTopics([])}
              className="text-xs font-semibold text-teal-700 hover:text-teal-900"
            >
              {selectedTopics.length === 0 ? 'All 6 Topics Selected' : 'Select All Topics'}
            </button>
          </div>
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {TOPICS.map((topic) => {
              const isAll = selectedTopics.length === 0;
              const active = isAll || selectedTopics.includes(topic.id);
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => toggleTopic(topic.id)}
                  className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                    selectedTopics.includes(topic.id)
                      ? 'border-teal-700 bg-teal-50 text-teal-900'
                      : isAll
                        ? 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300'
                        : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <span className="truncate">{topic.shortTitle}</span>
                  <span
                    className={`ml-2 text-xs ${
                      active ? 'text-teal-700' : 'text-slate-400'
                    }`}
                  >
                    {selectedTopics.includes(topic.id) ? 'Included' : isAll ? 'Auto' : 'Excluded'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Question Formats */}
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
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
                      ? 'border-teal-700 bg-teal-700 text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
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
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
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
                    className={`rounded-xl border px-3.5 py-2 text-sm font-semibold transition ${
                      active
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
              4. Weak Items Priority
            </label>
            <button
              type="button"
              onClick={() => setPrioritizeMissed((p) => !p)}
              className={`mt-2.5 flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-semibold transition ${
                prioritizeMissed
                  ? 'border-rose-500 bg-rose-50 text-rose-900'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <span className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-rose-600" />
                <span>Prioritize Missed Items ({weakCount})</span>
              </span>
              <span className="text-xs font-bold">{prioritizeMissed ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        </div>

        {/* 5. Timer Settings */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-teal-700" />
              <div>
                <p className="text-sm font-bold text-slate-900">Exam Timer</p>
                <p className="text-xs text-slate-500">
                  Timed exams auto-submit when the countdown reaches 00:00.
                </p>
              </div>
            </div>

            <div className="flex rounded-lg border border-slate-200 bg-white p-0.5">
              <button
                type="button"
                onClick={() => setTimed(true)}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                  timed ? 'bg-teal-700 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Timed
              </button>
              <button
                type="button"
                onClick={() => setTimed(false)}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                  !timed ? 'bg-teal-700 text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Untimed
              </button>
            </div>
          </div>

          {timed && (
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-3">
              <span className="mr-1 text-xs font-semibold text-slate-500">Duration:</span>
              {TIME_LIMIT_PRESETS.map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setTimeLimitMinutes(mins)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    timeLimitMinutes === mins
                      ? 'border-teal-700 bg-teal-50 text-teal-800'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {mins} min
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Launch CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <ShieldCheck className="h-4 w-4 text-teal-700" />
            <span>
              Ready: <strong className="text-slate-800">{effectiveCount}</strong> questions •{' '}
              {timed ? `${timeLimitMinutes} min limit` : 'No time limit'}
            </span>
          </div>

          <button
            type="button"
            disabled={effectiveCount === 0}
            onClick={handleStart}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Start Mock Exam</span>
          </button>
        </div>
      </section>

      {/* Right Column: Recent Exam History */}
      <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <History className="h-4 w-4 text-teal-700" />
          <h3 className="text-sm font-bold text-slate-900">Recent Mock Exams</h3>
        </div>

        {examHistory.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm font-medium text-slate-500">No completed mock exams yet.</p>
            <p className="mt-1 text-xs text-slate-400">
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
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-base font-bold ${
                        passed ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {entry.percentage}%
                    </span>
                    <span className="text-xs font-semibold text-slate-600">
                      {entry.correctCount}/{entry.totalQuestions} correct
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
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
