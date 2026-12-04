import { useMemo, useState } from 'react';
import {
  Award,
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
    <div className="space-y-6 animate-fade-slide">
      {/* Score Hero Card */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <div
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
                passed ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
              }`}
            >
              <Award className="h-7 w-7" />
            </div>
            <div>
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                  passed ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}
              >
                {passed ? 'Exam Ready (≥ 75%)' : 'Review Recommended (< 75%)'}
              </span>
              <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-slate-900">
                {entry.percentage}%{' '}
                <span className="text-lg font-semibold text-slate-500">
                  ({entry.correctCount} / {entry.totalQuestions} correct)
                </span>
              </h2>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-500">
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
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Study Missed in Practice</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onNewExam}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>New Mock Exam</span>
            </button>
          </div>
        </div>

        {/* Breakdowns */}
        <div className="mt-7 grid grid-cols-1 gap-6 border-t border-slate-100 pt-6 md:grid-cols-2">
          {/* By Topic */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Breakdown by Topic
            </h3>
            <div className="mt-3 space-y-2.5">
              {topicBreakdown.map(({ topic, total, correct }) => {
                const pct = Math.round((correct / total) * 100);
                return (
                  <div key={topic.id}>
                    <div className="flex justify-between text-xs font-semibold text-slate-700">
                      <span>{topic.shortTitle}</span>
                      <span>
                        {correct}/{total} ({pct}%)
                      </span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${
                          pct >= 75 ? 'bg-emerald-500' : 'bg-amber-500'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* By Format */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Breakdown by Question Type
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 md:grid-cols-1">
              {typeBreakdown.map(({ type, total, correct }) => {
                const pct = Math.round((correct / total) * 100);
                return (
                  <div
                    key={type}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5"
                  >
                    <span className="text-sm font-semibold text-slate-800">
                      {formatQuestionTypeLabel(type)}
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {correct}/{total}{' '}
                      <span className="text-xs font-medium text-slate-500">({pct}%)</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Item-by-Item Review */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <h3 className="text-base font-bold text-slate-900">Item-by-Item Review</h3>

          <div className="flex items-center gap-1.5 rounded-xl bg-slate-100 p-1">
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
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  reviewFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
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
                  ok ? 'border-slate-200 bg-white' : 'border-rose-200 bg-rose-50/40'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-slate-500">#{itemNum}</span>
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${topic.badgeClass}`}
                    >
                      {topic.shortTitle}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
                      {formatQuestionTypeLabel(q.type)}
                    </span>
                  </div>

                  {ok ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" /> Correct
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700">
                      <XCircle className="h-4 w-4" /> Missed
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-sm font-semibold text-slate-900">{q.prompt}</p>

                <div className="mt-2.5 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="font-bold text-slate-500">Your Answer: </span>
                    <span className={ok ? 'font-semibold text-emerald-800' : 'font-semibold text-rose-700'}>
                      {formatUserAnswer(q, answers[q.id])}
                    </span>
                  </div>
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 px-3 py-2">
                    <span className="font-bold text-emerald-800">Correct Answer: </span>
                    <span className="font-semibold text-emerald-950">
                      {formatCanonicalAnswer(q)}
                    </span>
                  </div>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                  {q.explanation}{' '}
                  <span className="font-medium text-slate-400">({q.reference})</span>
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
