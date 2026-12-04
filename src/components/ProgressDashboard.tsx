import { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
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
  examHistory: ExamHistoryEntry[];
  onDrillTopic: (topicId: TopicId) => void;
  onDrillWeakItems: () => void;
  onResetProgress: () => void;
}

export function ProgressDashboard({
  stats,
  bestStreak,
  examHistory,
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
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs sm:p-5 dark:border-[#334155] dark:bg-[#1E293B]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.04em] text-[#475569] dark:text-[#94A3B8]">
              <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
              <span>Mastered</span>
            </div>
            <p className="mt-2 text-2xl font-extrabold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
              {stats.masteredCount}{' '}
              <span className="text-sm font-semibold tabular-nums text-[#475569] dark:text-[#94A3B8]">
                / {stats.totalQuestions}
              </span>
            </p>
            <p className="mt-0.5 text-xs font-medium tabular-nums text-[#475569] dark:text-[#94A3B8]">
              {masteryPct}% of question bank
            </p>
          </div>
          <MasteryRing
            percentage={masteryPct}
            size={56}
            strokeWidth={6}
            showLabel
            ariaLabel="Overall mastery"
          />
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs sm:p-5 dark:border-[#334155] dark:bg-[#1E293B]">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.04em] text-[#475569] dark:text-[#94A3B8]">
            <Target className="h-4 w-4 text-[#4F46E5] dark:text-indigo-400" />
            <span>Accuracy</span>
          </div>
          <p className="mt-2 text-2xl font-extrabold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
            {stats.overallAccuracy !== null ? `${stats.overallAccuracy}%` : '—'}
          </p>
          <p className="mt-0.5 text-xs font-medium tabular-nums text-[#475569] dark:text-[#94A3B8]">
            {stats.totalCorrect} / {stats.totalAttempts} attempts
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs sm:p-5 dark:border-[#334155] dark:bg-[#1E293B]">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.04em] text-[#475569] dark:text-[#94A3B8]">
            <AlertCircle className="h-4 w-4 text-[#F43F5E]" />
            <span>Weak / Missed</span>
          </div>
          <p className="mt-2 text-2xl font-extrabold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
            {stats.weakCount}
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
            Items flagged for review
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs sm:p-5 dark:border-[#334155] dark:bg-[#1E293B]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.04em] text-[#475569] dark:text-[#94A3B8]">
              <Flame className="h-4 w-4 text-[#F59E0B] dark:text-[#FBBF24]" />
              <span>Best Streak</span>
            </div>
            {bestStreak >= 5 && (
              <span className="rounded-full border border-[#F59E0B]/40 bg-amber-500/10 px-2 py-0.5 text-xs font-semibold tracking-[0.04em] text-amber-900 dark:border-[#FBBF24]/40 dark:bg-amber-400/15 dark:text-[#FBBF24]">
                Milestone
              </span>
            )}
          </div>
          <p className="mt-2 text-2xl font-extrabold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
            {bestStreak}
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
            Consecutive correct answers
          </p>
        </div>
      </section>

      {/* Topic Mastery Grid */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6 dark:border-[#334155] dark:bg-[#1E293B]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-[#334155]/70">
          <div>
            <h2 className="text-[1.25rem] font-bold leading-[1.25] tracking-[-0.02em] text-[#0F172A] sm:text-[1.5rem] dark:text-[#F8FAFC]">
              Mastery by Topic
            </h2>
            <p className="mt-0.5 max-w-[65ch] text-[0.9375rem] font-normal leading-[1.65] tracking-[0.005em] text-[#475569] dark:text-[#94A3B8]">
              Jump straight into Practice Mode for any topic you want to strengthen.
            </p>
          </div>
          {stats.weakCount > 0 && (
            <button
              type="button"
              onClick={onDrillWeakItems}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold tracking-[0.04em] tabular-nums text-white shadow-xs transition hover:bg-rose-700"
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
                className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#334155] dark:bg-[#0F172A]/50"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#F8FAFC]">
                      {topic.title}
                    </h3>
                    <span
                      className={`shrink-0 rounded-md border px-2 py-0.5 text-xs font-semibold tracking-[0.04em] tabular-nums ${topic.badgeClass}`}
                    >
                      {data.mastered}/{data.total}
                    </span>
                  </div>
                  <p className="mt-1 max-w-[65ch] text-[0.875rem] font-normal leading-[1.6] tracking-[0.005em] text-[#475569] dark:text-[#94A3B8]">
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
                  <button
                    type="button"
                    onClick={() => onDrillTopic(topic.id)}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#4F46E5] transition hover:text-[#4338CA] dark:text-indigo-300 dark:hover:text-indigo-200"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Practice {topic.shortTitle}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Format Breakdown + Weak Items */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6 dark:border-[#334155] dark:bg-[#1E293B]">
          <h3 className="border-b border-slate-100 pb-3 text-base font-bold text-[#0F172A] dark:border-[#334155]/70 dark:text-[#F8FAFC]">
            Performance by Question Type
          </h3>
          <div className="mt-4 space-y-3">
            {(['mcq', 'tf', 'identification'] as QuestionType[]).map((type) => {
              const d = stats.byType[type];
              const acc = d.attempts > 0 ? Math.round((d.correct / d.attempts) * 100) : null;
              return (
                <div
                  key={type}
                  className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 dark:border-[#334155] dark:bg-[#0F172A]/50"
                >
                  <div>
                    <p className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      {formatQuestionTypeLabel(type)}
                    </p>
                    <p className="text-xs font-medium tabular-nums text-[#475569] dark:text-[#94A3B8]">
                      {d.mastered}/{d.total} mastered • {d.weak} weak
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-extrabold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
                      {acc !== null ? `${acc}%` : '—'}
                    </p>
                    <p className="text-xs font-medium tabular-nums text-[#475569] dark:text-[#94A3B8]">
                      {d.attempts} attempts
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6 dark:border-[#334155] dark:bg-[#1E293B]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-[#334155]/70">
            <h3 className="text-base font-bold tracking-[-0.01em] tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
              Missed / Weak Questions ({stats.weakCount})
            </h3>
            {stats.weakCount > 0 && (
              <button
                type="button"
                onClick={onDrillWeakItems}
                className="text-xs font-semibold tracking-[0.04em] text-rose-700 hover:text-rose-800 dark:text-rose-300 dark:hover:text-rose-200"
              >
                Practice All Weak →
              </button>
            )}
          </div>

          {stats.weakQuestionIds.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                No missed or weak items recorded!
              </p>
              <p className="mx-auto mt-1 max-w-[65ch] text-xs font-medium leading-[1.6] text-[#475569] dark:text-[#94A3B8]">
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
                    className="rounded-xl border border-[#F43F5E]/50 bg-rose-500/10 p-3 text-xs dark:border-[#F43F5E]/40 dark:bg-rose-500/15"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded border px-1.5 py-0.5 text-xs font-semibold tracking-[0.04em] ${topic.badgeClass}`}
                      >
                        {topic.shortTitle}
                      </span>
                      <span className="text-xs font-semibold tracking-[0.04em] text-[#475569] dark:text-[#94A3B8]">
                        {formatQuestionTypeLabel(q.type)}
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 max-w-[65ch] text-[0.875rem] font-medium leading-[1.55] text-[#0F172A] dark:text-[#F8FAFC]">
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
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6 dark:border-[#334155] dark:bg-[#1E293B]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-[#334155]/70">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-[#4F46E5] dark:text-indigo-400" />
            <h3 className="text-base font-bold tracking-[-0.01em] text-[#0F172A] dark:text-[#F8FAFC]">
              Mock Exam History
            </h3>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-semibold tracking-[0.04em] text-[#475569] transition hover:border-[#F43F5E]/60 hover:bg-rose-500/10 hover:text-rose-700 dark:border-[#334155] dark:text-[#94A3B8] dark:hover:border-[#F43F5E]/60 dark:hover:bg-rose-500/15 dark:hover:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Reset Saved Progress</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                Clear all local data?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
              >
                Yes, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#475569] hover:bg-slate-50 dark:border-[#334155] dark:bg-[#0F172A]/60 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {examHistory.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#475569] dark:text-[#94A3B8]">
            Completed mock exams will appear here.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-xs font-semibold uppercase tracking-[0.04em] text-[#475569] dark:border-[#334155] dark:text-[#94A3B8]">
                  <th className="pb-2.5 pr-4">Date</th>
                  <th className="pb-2.5 pr-4">Score</th>
                  <th className="pb-2.5 pr-4">Items</th>
                  <th className="pb-2.5 pr-4">Mode</th>
                  <th className="pb-2.5">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-[#334155]/70">
                {examHistory.map((entry) => (
                  <tr key={entry.id} className="text-[#0F172A] dark:text-[#F8FAFC]">
                    <td className="py-2.5 pr-4 text-xs font-medium tabular-nums text-[#475569] dark:text-[#94A3B8]">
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
                            : 'text-amber-800 dark:text-[#FBBF24]'
                        }
                      >
                        {entry.percentage}%
                      </span>
                    </td>
                    <td className="py-2.5 pr-4 text-xs font-semibold tabular-nums">
                      {entry.correctCount}/{entry.totalQuestions}
                    </td>
                    <td className="py-2.5 pr-4 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                      {entry.timed ? 'Timed' : 'Untimed'}
                    </td>
                    <td className="py-2.5 font-mono text-xs tabular-nums text-[#475569] dark:text-[#94A3B8]">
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
