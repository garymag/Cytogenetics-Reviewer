import { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  FileText,
  Flame,
  History,
  Target,
  Trash2,
} from 'lucide-react';
import { QUESTIONS_BY_ID } from '../data/questions';
import { TOPICS, TOPICS_BY_ID } from '../data/topics';
import type { ExamHistoryEntry, QuestionType, TopicId } from '../types/quiz';
import { formatDuration, formatQuestionTypeLabel } from '../utils/answerMatching';
import { MasteryRing, MomentumProgressBar } from './MomentumIndicators';
import { RichText } from './RichText';

interface ProgressDashboardProps {
  stats: {
    totalQuestions: number;
    masteredCount: number;
    weakQuestionIds: string[];
    weakCount: number;
    totalAttempts: number;
    totalCorrect: number;
    overallAccuracy: number | null;
    byTopic: Record<
      TopicId,
      { total: number; mastered: number; weak: number; attempts: number; correct: number }
    >;
    byType: Record<
      QuestionType,
      { total: number; mastered: number; weak: number; attempts: number; correct: number }
    >;
  };
  bestStreak: number;
  reviewedTopics: TopicId[];
  examHistory: ExamHistoryEntry[];
  onReadTopic: (topicId: TopicId) => void;
  onDrillTopic: (topicId: TopicId) => void;
  onDrillWeakItems: () => void;
  onResetProgress: () => void;
}

export function ProgressDashboard({
  stats,
  bestStreak,
  reviewedTopics,
  examHistory,
  onReadTopic,
  onDrillTopic,
  onDrillWeakItems,
  onResetProgress,
}: ProgressDashboardProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const masteryPct =
    stats.totalQuestions > 0
      ? Math.round((stats.masteredCount / stats.totalQuestions) * 100)
      : 0;

  return (
    <div className="space-y-6">
      {/* Top KPI Cards */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="flex flex-col-reverse items-start justify-between gap-2.5 rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-3.5 shadow-xs transition-colors duration-200 sm:flex-row sm:items-center sm:gap-3 sm:p-5 dark:border-[#282836] dark:bg-[#15151D]">
          <div>
            <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-semibold uppercase tracking-[0.04em] text-[#52505B] dark:text-[#A09EAB]">
              <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
              <span>Mastered</span>
            </div>
            <p className="mt-1.5 sm:mt-2 text-xl sm:text-2xl font-extrabold tabular-nums text-[#121216] dark:text-[#FAF7F2]">
              {stats.masteredCount}{' '}
              <span className="text-sm font-semibold tabular-nums text-[#52505B] dark:text-[#A09EAB]">
                / {stats.totalQuestions}
              </span>
            </p>
            <p className="mt-0.5 text-xs font-semibold tabular-nums text-[#A16207] dark:text-[#FACC15]">
              {masteryPct}% of bank
            </p>
          </div>
          <MasteryRing
            percentage={masteryPct}
            size={48}
            strokeWidth={5.5}
            showLabel
            ariaLabel="Overall mastery"
          />
        </div>

        <div className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-3.5 shadow-xs transition-colors duration-200 sm:p-5 dark:border-[#282836] dark:bg-[#15151D]">
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-semibold uppercase tracking-[0.04em] text-[#52505B] dark:text-[#A09EAB]">
            <Target className="h-4 w-4 text-[#7C3AED] dark:text-[#8B5CF6]" />
            <span>Accuracy</span>
          </div>
          <p className="mt-2 text-xl sm:text-2xl font-extrabold tabular-nums text-[#121216] dark:text-[#FAF7F2]">
            {stats.overallAccuracy !== null ? `${stats.overallAccuracy}%` : '—'}
          </p>
          <p className="mt-0.5 text-xs font-medium tabular-nums text-[#52505B] dark:text-[#A09EAB]">
            {stats.totalCorrect} / {stats.totalAttempts} attempts
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-3.5 shadow-xs transition-colors duration-200 sm:p-5 dark:border-[#282836] dark:bg-[#15151D]">
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-semibold uppercase tracking-[0.04em] text-[#52505B] dark:text-[#A09EAB]">
            <AlertCircle className="h-4 w-4 text-[#EC4899] dark:text-[#F472B6]" />
            <span>Weak / Missed</span>
          </div>
          <p className="mt-2 text-xl sm:text-2xl font-extrabold tabular-nums text-[#121216] dark:text-[#FAF7F2]">
            {stats.weakCount}
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#52505B] dark:text-[#A09EAB]">
            Items flagged for review
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-3.5 shadow-xs transition-colors duration-200 sm:p-5 dark:border-[#282836] dark:bg-[#15151D]">
          <div className="flex items-center justify-between gap-1.5">
            <div className="flex items-center gap-1.5 sm:gap-2 text-xs font-semibold uppercase tracking-[0.04em] text-[#52505B] dark:text-[#A09EAB]">
              <Flame className="h-4 w-4 text-[#A16207] dark:text-[#FACC15]" />
              <span>Best Streak</span>
            </div>
            {bestStreak >= 5 && (
              <span className="hidden sm:inline-flex rounded-full border border-[#FACC15] bg-[#FACC15] px-2 py-0.5 text-xs font-semibold tracking-[0.04em] text-[#121216] dark:text-[#0B0B0F]">
                Milestone
              </span>
            )}
          </div>
          <p className="mt-2 text-xl sm:text-2xl font-extrabold tabular-nums text-[#A16207] dark:text-[#FACC15]">
            {bestStreak}
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#52505B] dark:text-[#A09EAB]">
            Consecutive correct
          </p>
        </div>
      </section>

      {/* Topic Mastery Grid */}
      <section className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-4 shadow-xs transition-colors duration-200 sm:p-6 dark:border-[#282836] dark:bg-[#15151D]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E0D4]/70 pb-4 dark:border-[#282836]">
          <div>
            <h2 className="text-[1.25rem] font-bold leading-[1.25] tracking-[-0.02em] text-[#121216] sm:text-[1.5rem] dark:text-[#FAF7F2]">
              Mastery by Topic
            </h2>
            <p className="mt-0.5 max-w-[65ch] text-[0.875rem] sm:text-[0.9375rem] font-normal leading-[1.65] tracking-[0.005em] tabular-nums text-[#52505B] dark:text-[#A09EAB]">
              {reviewedTopics.length}/{TOPICS.length} lectures reviewed • Jump straight into Lecture
              or Practice Mode for any topic.
            </p>
          </div>
          {stats.weakCount > 0 && (
            <button
              type="button"
              onClick={onDrillWeakItems}
              className="inline-flex min-h-[42px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-xl bg-[#BE185D] px-3.5 py-2 text-xs font-semibold tracking-[0.04em] tabular-nums text-[#FFFFFF] shadow-xs transition-colors duration-200 hover:bg-[#9D174D] dark:bg-[#F472B6] dark:text-[#0B0B0F] dark:hover:bg-[#F9A8D4]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Drill {stats.weakCount} Missed Items</span>
            </button>
          )}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {TOPICS.map((topic) => {
            const data = stats.byTopic[topic.id];
            const pct = Math.round((data.mastered / data.total) * 100);
            const acc =
              data.attempts > 0 ? Math.round((data.correct / data.attempts) * 100) : null;

            return (
              <div
                key={topic.id}
                className="flex flex-col justify-between rounded-xl border border-[#E7E0D4] bg-[#FAF7F2] p-4 dark:border-[#282836] dark:bg-[#0B0B0F]/60"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold tracking-[-0.01em] text-[#121216] dark:text-[#FAF7F2]">
                        {topic.title}
                      </h3>
                      {reviewedTopics.includes(topic.id) && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#FACC15]/70 bg-[#FACC15]/25 px-2 py-0.5 text-xs font-semibold tracking-[0.04em] text-[#A16207] dark:border-[#FACC15]/50 dark:bg-[#FACC15]/15 dark:text-[#FACC15]">
                          <Check className="h-3 w-3" />
                          <span>Reviewed</span>
                        </span>
                      )}
                    </div>
                    <span
                      className={`shrink-0 rounded-md border px-2 py-0.5 text-xs font-semibold tracking-[0.04em] tabular-nums ${topic.badgeClass}`}
                    >
                      {data.mastered}/{data.total}
                    </span>
                  </div>
                  <p className="mt-1 max-w-[65ch] text-[0.875rem] font-normal leading-[1.6] tracking-[0.005em] text-[#52505B] dark:text-[#A09EAB]">
                    {topic.description}
                  </p>
                </div>

                <div className="mt-4">
                  <MomentumProgressBar
                    percentage={pct}
                    label={`Mastery: ${pct}%`}
                    rightLabel={`${acc !== null ? `Accuracy: ${acc}%` : 'Not attempted yet'}${
                      data.weak > 0 ? ` • ${data.weak} weak` : ''
                    }`}
                    size="sm"
                    ariaLabel={`${topic.shortTitle} mastery`}
                  />
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
                    <button
                      type="button"
                      onClick={() => onReadTopic(topic.id)}
                      className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-[#E7E0D4] bg-[#FFFFFF] px-2.5 py-1.5 text-xs font-semibold tracking-[0.04em] text-[#121216] transition-colors duration-200 hover:bg-[#F2ECE1] dark:border-[#282836] dark:bg-[#15151D] dark:text-[#FAF7F2] dark:hover:bg-[#1E1E2B]"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Read Lecture</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDrillTopic(topic.id)}
                      className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg border border-[#7C3AED]/30 bg-[#7C3AED]/[0.08] px-2.5 py-1.5 text-xs font-semibold tracking-[0.04em] text-[#6D28D9] transition-colors duration-200 hover:bg-[#7C3AED]/15 dark:border-[#8B5CF6]/35 dark:bg-[#8B5CF6]/15 dark:text-[#DDD6FE] dark:hover:bg-[#8B5CF6]/25"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span className="truncate">Practice {topic.shortTitle}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Format Breakdown + Weak Items */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-5 shadow-xs transition-colors duration-200 sm:p-6 dark:border-[#282836] dark:bg-[#15151D]">
          <h3 className="border-b border-[#E7E0D4]/70 pb-3 text-base font-bold tracking-[-0.01em] text-[#121216] dark:border-[#282836] dark:text-[#FAF7F2]">
            Performance by Question Type
          </h3>
          <div className="mt-4 space-y-3">
            {(['mcq', 'tf', 'identification'] as QuestionType[]).map((type) => {
              const d = stats.byType[type];
              const acc = d.attempts > 0 ? Math.round((d.correct / d.attempts) * 100) : null;
              return (
                <div
                  key={type}
                  className="flex items-center justify-between rounded-xl border border-[#E7E0D4] bg-[#FAF7F2] px-4 py-3 dark:border-[#282836] dark:bg-[#0B0B0F]/60"
                >
                  <div>
                    <p className="text-sm font-bold text-[#121216] dark:text-[#FAF7F2]">
                      {formatQuestionTypeLabel(type)}
                    </p>
                    <p className="text-xs font-medium tabular-nums text-[#52505B] dark:text-[#A09EAB]">
                      {d.mastered}/{d.total} mastered • {d.weak} weak
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-extrabold tabular-nums text-[#121216] dark:text-[#FAF7F2]">
                      {acc !== null ? `${acc}%` : '—'}
                    </p>
                    <p className="text-xs font-medium tabular-nums text-[#52505B] dark:text-[#A09EAB]">
                      {d.attempts} attempts
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-5 shadow-xs transition-colors duration-200 sm:p-6 dark:border-[#282836] dark:bg-[#15151D]">
          <div className="flex items-center justify-between border-b border-[#E7E0D4]/70 pb-3 dark:border-[#282836]">
            <h3 className="text-base font-bold tracking-[-0.01em] tabular-nums text-[#121216] dark:text-[#FAF7F2]">
              Missed / Weak Questions ({stats.weakCount})
            </h3>
            {stats.weakCount > 0 && (
              <button
                type="button"
                onClick={onDrillWeakItems}
                className="text-xs font-semibold tracking-[0.04em] text-[#BE185D] transition-colors duration-200 hover:text-[#9D174D] dark:text-[#F472B6] dark:hover:text-[#F9A8D4]"
              >
                Practice All Weak →
              </button>
            )}
          </div>

          {stats.weakQuestionIds.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-medium text-[#121216] dark:text-[#FAF7F2]">
                No missed or weak items recorded!
              </p>
              <p className="mx-auto mt-1 max-w-[65ch] text-xs font-medium leading-[1.6] text-[#52505B] dark:text-[#A09EAB]">
                Any question you miss in Practice or Mock Exam appears here until you answer it
                correctly.
              </p>
            </div>
          ) : (
            <ul className="mt-3 max-h-72 space-y-2 overflow-y-auto pr-1">
              {stats.weakQuestionIds.map((id) => {
                const q = QUESTIONS_BY_ID[id];
                if (!q) return null;
                const topic = TOPICS_BY_ID[q.topicId];
                return (
                  <li
                    key={id}
                    className="rounded-xl border border-[#EC4899]/40 bg-[#EC4899]/8 p-3 text-xs dark:border-[#F472B6]/35 dark:bg-[#F472B6]/10"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded border px-1.5 py-0.5 text-xs font-semibold tracking-[0.04em] ${topic.badgeClass}`}
                      >
                        {topic.shortTitle}
                      </span>
                      <span className="rounded bg-[#EC4899]/12 px-1.5 py-0.5 text-xs font-semibold tracking-[0.04em] text-[#BE185D] dark:bg-[#F472B6]/15 dark:text-[#F472B6]">
                        {formatQuestionTypeLabel(q.type)}
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 max-w-[65ch] text-[0.875rem] font-medium leading-[1.55] text-[#121216] dark:text-[#FAF7F2]">
                      <RichText text={q.prompt} />
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      {/* Exam History & Reset */}
      <section className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-5 shadow-xs transition-colors duration-200 sm:p-6 dark:border-[#282836] dark:bg-[#15151D]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E0D4]/70 pb-4 dark:border-[#282836]">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-[#7C3AED] dark:text-[#8B5CF6]" />
            <h3 className="text-base font-bold tracking-[-0.01em] text-[#121216] dark:text-[#FAF7F2]">
              Mock Exam History
            </h3>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7E0D4] px-3 py-1.5 text-xs font-semibold tracking-[0.04em] text-[#52505B] transition-colors duration-200 hover:border-[#EF4444]/60 hover:bg-[#EF4444]/10 hover:text-red-700 dark:border-[#282836] dark:text-[#A09EAB] dark:hover:border-[#EF4444]/60 dark:hover:bg-[#EF4444]/15 dark:hover:text-red-300"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Reset Saved Progress</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-red-700 dark:text-red-300">
                Clear all local data?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-bold text-white transition-colors duration-200 hover:bg-red-700"
              >
                Yes, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-[#E7E0D4] bg-[#FAF7F2] px-3 py-1.5 text-xs font-semibold text-[#52505B] transition-colors duration-200 hover:bg-[#F2ECE1] dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#A09EAB] dark:hover:bg-[#1E1E2B] dark:hover:text-[#FAF7F2]"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {examHistory.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#52505B] dark:text-[#A09EAB]">
            Completed mock exams will appear here.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E7E0D4] text-xs font-semibold uppercase tracking-[0.04em] text-[#52505B] dark:border-[#282836] dark:text-[#A09EAB]">
                  <th className="pb-2.5 pr-4">Date</th>
                  <th className="pb-2.5 pr-4">Score</th>
                  <th className="pb-2.5 pr-4">Items</th>
                  <th className="pb-2.5 pr-4">Mode</th>
                  <th className="pb-2.5">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E0D4]/60 dark:divide-[#282836]">
                {examHistory.map((entry) => (
                  <tr key={entry.id} className="text-[#121216] dark:text-[#FAF7F2]">
                    <td className="py-2.5 pr-4 text-xs font-medium tabular-nums text-[#52505B] dark:text-[#A09EAB]">
                      {new Date(entry.timestamp).toLocaleString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-2.5 pr-4 font-bold tabular-nums">
                      <span
                        className={
                          entry.percentage >= 75
                            ? 'text-emerald-700 dark:text-[#10B981]'
                            : 'text-[#A16207] dark:text-[#FACC15]'
                        }
                      >
                        {entry.percentage}%
                      </span>
                    </td>
                    <td className="py-2.5 pr-4 text-xs font-semibold tabular-nums">
                      {entry.correctCount}/{entry.totalQuestions}
                    </td>
                    <td className="py-2.5 pr-4 text-xs font-medium text-[#52505B] dark:text-[#A09EAB]">
                      {entry.timed ? 'Timed' : 'Untimed'}
                    </td>
                    <td className="py-2.5 font-mono text-xs tabular-nums text-[#52505B] dark:text-[#A09EAB]">
                      {formatDuration(entry.timeUsedSeconds)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
