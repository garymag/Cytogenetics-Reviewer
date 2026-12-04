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
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>Mastered</span>
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {stats.masteredCount}{' '}
            <span className="text-sm font-semibold text-slate-400">
              / {stats.totalQuestions}
            </span>
          </p>
          <p className="mt-0.5 text-xs text-slate-500">{masteryPct}% of question bank</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            <Target className="h-4 w-4 text-teal-600" />
            <span>Accuracy</span>
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {stats.overallAccuracy !== null ? `${stats.overallAccuracy}%` : '—'}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            {stats.totalCorrect} / {stats.totalAttempts} attempts
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            <AlertCircle className="h-4 w-4 text-rose-600" />
            <span>Weak / Missed</span>
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">{stats.weakCount}</p>
          <p className="mt-0.5 text-xs text-slate-500">Items flagged for review</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:p-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            <Flame className="h-4 w-4 text-amber-500" />
            <span>Best Streak</span>
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">{bestStreak}</p>
          <p className="mt-0.5 text-xs text-slate-500">Consecutive correct answers</p>
        </div>
      </section>

      {/* Topic Mastery Grid */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Mastery by Topic</h2>
            <p className="text-xs text-slate-500">
              Jump straight into Practice Mode for any topic you want to strengthen.
            </p>
          </div>
          {stats.weakCount > 0 && (
            <button
              type="button"
              onClick={onDrillWeakItems}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-rose-700"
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
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-900">{topic.title}</h3>
                    <span
                      className={`shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-semibold ${topic.badgeClass}`}
                    >
                      {data.mastered}/{data.total}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{topic.description}</p>
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
                    <span>Mastery: {pct}%</span>
                    <span>
                      {acc !== null ? `Accuracy: ${acc}%` : 'Not attempted yet'}
                      {data.weak > 0 ? ` • ${data.weak} weak` : ''}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-teal-600 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => onDrillTopic(topic.id)}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:text-teal-900"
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
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <h3 className="border-b border-slate-100 pb-3 text-base font-bold text-slate-900">
            Performance by Question Type
          </h3>
          <div className="mt-4 space-y-3">
            {(['mcq', 'tf', 'identification'] as QuestionType[]).map((type) => {
              const d = stats.byType[type];
              const acc = d.attempts > 0 ? Math.round((d.correct / d.attempts) * 100) : null;
              return (
                <div
                  key={type}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {formatQuestionTypeLabel(type)}
                    </p>
                    <p className="text-xs text-slate-500">
                      {d.mastered}/{d.total} mastered • {d.weak} weak
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-extrabold text-slate-900">
                      {acc !== null ? `${acc}%` : '—'}
                    </p>
                    <p className="text-[11px] text-slate-500">{d.attempts} attempts</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900">
              Missed / Weak Questions ({stats.weakCount})
            </h3>
            {stats.weakCount > 0 && (
              <button
                type="button"
                onClick={onDrillWeakItems}
                className="text-xs font-bold text-rose-700 hover:text-rose-900"
              >
                Practice All Weak →
              </button>
            )}
          </div>

          {stats.weakQuestionIds.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm font-medium text-slate-600">
                No missed or weak items recorded!
              </p>
              <p className="mt-1 text-xs text-slate-400">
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
                    className="rounded-xl border border-rose-200/80 bg-rose-50/40 p-3 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded border px-1.5 py-0.5 text-[10px] font-bold ${topic.badgeClass}`}
                      >
                        {topic.shortTitle}
                      </span>
                      <span className="font-semibold text-slate-500">
                        {formatQuestionTypeLabel(q.type)}
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 font-medium text-slate-800">{q.prompt}</p>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      {/* Exam History & Reset */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-teal-700" />
            <h3 className="text-base font-bold text-slate-900">Mock Exam History</h3>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>Reset Saved Progress</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-rose-700">Clear all local data?</span>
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
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {examHistory.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500">
            Completed mock exams will appear here.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="pb-2.5 pr-4">Date</th>
                  <th className="pb-2.5 pr-4">Score</th>
                  <th className="pb-2.5 pr-4">Items</th>
                  <th className="pb-2.5 pr-4">Mode</th>
                  <th className="pb-2.5">Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {examHistory.map((entry) => (
                  <tr key={entry.id} className="text-slate-700">
                    <td className="py-2.5 pr-4 text-xs">
                      {new Date(entry.timestamp).toLocaleString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-2.5 pr-4 font-bold">
                      <span
                        className={
                          entry.percentage >= 75 ? 'text-emerald-700' : 'text-amber-700'
                        }
                      >
                        {entry.percentage}%
                      </span>
                    </td>
                    <td className="py-2.5 pr-4 text-xs font-semibold">
                      {entry.correctCount}/{entry.totalQuestions}
                    </td>
                    <td className="py-2.5 pr-4 text-xs">
                      {entry.timed ? 'Timed' : 'Untimed'}
                    </td>
                    <td className="py-2.5 text-xs font-mono">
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
