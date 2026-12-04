import { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  RotateCcw,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react';
import { TOPICS, TOPICS_BY_ID } from '../data/topics';
import type { CompletedExamResult, Question, QuestionType, TopicId } from '../types/quiz';
import {
  formatCanonicalAnswer,
  formatDuration,
  formatQuestionTypeLabel,
  formatUserAnswer,
} from '../utils/answerMatching';
import { MasteryRing } from './MomentumIndicators';
import { RichText } from './RichText';

interface ExamSummaryProps {
  result: CompletedExamResult;
  onRetryMissedAsExam: (missedQuestions: Question[]) => void;
  onPracticeMissed: () => void;
  onNewExam: () => void;
}

export function ExamSummary({
  result,
  onRetryMissedAsExam,
  onPracticeMissed,
  onNewExam,
}: ExamSummaryProps) {
  const [reviewFilter, setReviewFilter] = useState<'all' | 'missed' | 'correct'>('all');

  const { entry, questions, answers, perQuestionResults } = result;
  const passed = entry.percentage >= 75;

  const missedQuestions = useMemo(
    () => questions.filter((q) => !perQuestionResults[q.id]),
    [questions, perQuestionResults],
  );

  const topicBreakdown = useMemo(() => {
    const map: Partial<Record<TopicId, { total: number; correct: number }>> = {};
    for (const q of questions) {
      const bucket = map[q.topicId] ?? { total: 0, correct: 0 };
      bucket.total += 1;
      if (perQuestionResults[q.id]) bucket.correct += 1;
      map[q.topicId] = bucket;
    }
    return TOPICS.filter((t) => map[t.id]).map((t) => ({
      topic: t,
      ...map[t.id]!,
    }));
  }, [questions, perQuestionResults]);

  const typeBreakdown = useMemo(() => {
    const types: QuestionType[] = ['mcq', 'tf', 'identification'];
    return types
      .map((type) => {
        const subset = questions.filter((q) => q.type === type);
        const correct = subset.filter((q) => perQuestionResults[q.id]).length;
        return { type, total: subset.length, correct };
      })
      .filter((item) => item.total > 0);
  }, [questions, perQuestionResults]);

  const visibleItems = useMemo(() => {
    return questions.filter((q) => {
      const ok = Boolean(perQuestionResults[q.id]);
      if (reviewFilter === 'missed') return !ok;
      if (reviewFilter === 'correct') return ok;
      return true;
    });
  }, [questions, perQuestionResults, reviewFilter]);

  return (
    <div className="animate-fade-slide space-y-6">
      {/* Score Hero Card */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8 dark:border-[#334155] dark:bg-[#1E293B]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <MasteryRing
              percentage={entry.percentage}
              size={76}
              strokeWidth={7}
              showLabel
              variant={passed ? 'emerald' : 'momentum'}
              ariaLabel="Exam score"
            />
            <div>
              <span
                className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-[0.04em] ${
                  passed
                    ? 'border-[#10B981]/50 bg-emerald-500/10 text-emerald-800 dark:border-[#10B981]/50 dark:bg-emerald-500/15 dark:text-emerald-300'
                    : 'border-[#F59E0B]/50 bg-amber-500/10 text-amber-900 dark:border-[#FBBF24]/50 dark:bg-amber-400/15 dark:text-[#FBBF24]'
                }`}
              >
                {passed ? 'Exam Ready (≥ 75%)' : 'Review Recommended (< 75%)'}
              </span>
              <h2 className="mt-1.5 text-3xl font-extrabold tracking-[-0.02em] tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
                {entry.percentage}%{' '}
                <span className="text-lg font-semibold tabular-nums text-[#475569] dark:text-[#94A3B8]">
                  ({entry.correctCount} / {entry.totalQuestions} correct)
                </span>
              </h2>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold tracking-[0.04em] tabular-nums text-[#475569] dark:text-[#94A3B8]">
                <Clock className="h-3.5 w-3.5" />
                <span>
                  Time used: {formatDuration(entry.timeUsedSeconds)} •{' '}
                  {entry.timed ? 'Timed Exam' : 'Untimed Exam'}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {missedQuestions.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={() => onRetryMissedAsExam(missedQuestions)}
                  className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-rose-700"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Retry {missedQuestions.length} Missed</span>
                </button>
                <button
                  type="button"
                  onClick={onPracticeMissed}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition hover:bg-slate-50 dark:border-[#334155] dark:bg-[#0F172A]/60 dark:text-[#F8FAFC] dark:hover:bg-[#0F172A]"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Study Missed in Practice</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onNewExam}
              className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4338CA] dark:bg-[#6366F1] dark:hover:bg-[#4F46E5]"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>New Mock Exam</span>
            </button>
          </div>
        </div>

        {/* Breakdowns */}
        <div className="mt-7 grid grid-cols-1 gap-6 border-t border-slate-100 pt-6 md:grid-cols-2 dark:border-[#334155]/70">
          {/* By Topic */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.04em] text-[#475569] dark:text-[#94A3B8]">
              Breakdown by Topic
            </h3>
            <div className="mt-3 space-y-2.5">
              {topicBreakdown.map(({ topic, total, correct }) => {
                const pct = Math.round((correct / total) * 100);
                return (
                  <div key={topic.id}>
                    <div className="flex justify-between text-xs font-semibold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
                      <span>{topic.shortTitle}</span>
                      <span className="text-[#475569] dark:text-[#94A3B8]">
                        {correct}/{total} ({pct}%)
                      </span>
                    </div>
                    <div className="relative mt-1 h-2 overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-700/70">
                      <div
                        className={`h-full w-full rounded-full transition-[clip-path] duration-500 ease-out ${
                          pct >= 75
                            ? 'bg-gradient-to-r from-[#10B981] to-emerald-400'
                            : 'bg-gradient-to-r from-[#4F46E5] via-[#6366F1] to-[#F59E0B] dark:from-[#6366F1] dark:to-[#FBBF24]'
                        }`}
                        style={{ clipPath: `inset(0 ${100 - pct}% 0 0 round 9999px)` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* By Format */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.04em] text-[#475569] dark:text-[#94A3B8]">
              Breakdown by Question Type
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 md:grid-cols-1">
              {typeBreakdown.map(({ type, total, correct }) => {
                const pct = Math.round((correct / total) * 100);
                return (
                  <div
                    key={type}
                    className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 dark:border-[#334155] dark:bg-[#0F172A]/50"
                  >
                    <span className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {formatQuestionTypeLabel(type)}
                    </span>
                    <span className="text-sm font-bold tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
                      {correct}/{total}{' '}
                      <span className="text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                        ({pct}%)
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Item-by-Item Review */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs sm:p-6 dark:border-[#334155] dark:bg-[#1E293B]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-[#334155]/70">
          <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            Item-by-Item Review
          </h3>

          <div className="flex items-center gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-[#0F172A]/75">
            {(
              [
                { id: 'all', label: `All (${questions.length})` },
                { id: 'missed', label: `Missed (${missedQuestions.length})` },
                {
                  id: 'correct',
                  label: `Correct (${questions.length - missedQuestions.length})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setReviewFilter(tab.id)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold tracking-[0.04em] tabular-nums transition ${
                  reviewFilter === tab.id
                    ? 'bg-white text-[#4F46E5] shadow-xs dark:bg-[#1E293B] dark:text-indigo-300'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {visibleItems.map((q) => {
            const ok = Boolean(perQuestionResults[q.id]);
            const topic = TOPICS_BY_ID[q.topicId];
            const itemNum = questions.findIndex((item) => item.id === q.id) + 1;

            return (
              <article
                key={q.id}
                className={`rounded-xl border p-4 ${
                  ok
                    ? 'border-[#E2E8F0] bg-white dark:border-[#334155] dark:bg-[#0F172A]/40'
                    : 'border-[#F43F5E]/60 bg-rose-500/5 dark:border-[#F43F5E]/50 dark:bg-rose-500/10'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold tracking-[0.04em] tabular-nums text-[#475569] dark:text-[#94A3B8]">
                      #{itemNum}
                    </span>
                    <span
                      className={`rounded-md border px-2 py-0.5 text-xs font-semibold tracking-[0.04em] ${topic.badgeClass}`}
                    >
                      {topic.shortTitle}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold tracking-[0.04em] text-[#475569] dark:bg-[#1E293B] dark:text-[#94A3B8]">
                      {formatQuestionTypeLabel(q.type)}
                    </span>
                  </div>

                  {ok ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.04em] text-emerald-700 dark:text-[#10B981]">
                      <CheckCircle2 className="h-4 w-4 text-[#10B981]" /> Correct
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.04em] text-rose-700 dark:text-rose-300">
                      <XCircle className="h-4 w-4 text-[#F43F5E]" /> Missed
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-[1rem] font-semibold leading-[1.55] tracking-[-0.01em] text-[#0F172A] dark:text-[#F8FAFC]">
                  <RichText text={q.prompt} />
                </p>

                <div className="mt-2.5 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                  <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 dark:border-[#334155] dark:bg-[#1E293B]">
                    <span className="font-semibold tracking-[0.04em] text-[#475569] dark:text-[#94A3B8]">
                      Your Answer:{' '}
                    </span>
                    <span
                      className={`${q.type === 'identification' ? 'font-mono ' : ''}${
                        ok
                          ? 'font-semibold text-emerald-800 dark:text-emerald-300'
                          : 'font-semibold text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {formatUserAnswer(q, answers[q.id])}
                    </span>
                  </div>
                  <div className="rounded-lg border border-[#10B981]/40 bg-emerald-500/10 px-3 py-2 dark:border-[#10B981]/40 dark:bg-emerald-500/15">
                    <span className="font-semibold tracking-[0.04em] text-emerald-800 dark:text-emerald-300">
                      Correct Answer:{' '}
                    </span>
                    <span
                      className={`${
                        q.type === 'identification' ? 'font-mono ' : ''
                      }font-semibold text-emerald-950 dark:text-emerald-100`}
                    >
                      {formatCanonicalAnswer(q)}
                    </span>
                  </div>
                </div>

                <p className="mt-2.5 max-w-[65ch] text-[0.9375rem] font-normal leading-[1.65] tracking-[0.005em] text-[#475569] dark:text-[#94A3B8]">
                  <RichText text={q.explanation} />{' '}
                  <span className="text-xs font-semibold tracking-[0.04em] opacity-80">
                    ({q.reference})
                  </span>
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
