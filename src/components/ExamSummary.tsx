import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  RotateCcw,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react';
import { getLectureConnection, type LectureJumpPayload } from '../data/questionLectureMap';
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
  onOpenLectureSection: (target: LectureJumpPayload) => void;
}

export function ExamSummary({
  result,
  onRetryMissedAsExam,
  onPracticeMissed,
  onNewExam,
  onOpenLectureSection,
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
      <section className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-6 shadow-xs transition-colors duration-200 sm:p-8 dark:border-[#282836] dark:bg-[#15151D]">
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
                    ? 'border-[#10B981]/50 bg-[#10B981]/10 text-emerald-800 dark:border-[#10B981]/50 dark:bg-[#10B981]/15 dark:text-emerald-300'
                    : 'border-[#FACC15]/70 bg-[#FACC15]/20 text-[#A16207] dark:border-[#FACC15]/50 dark:bg-[#FACC15]/15 dark:text-[#FACC15]'
                }`}
              >
                {passed ? 'Exam Ready (≥ 75%)' : 'Review Recommended (< 75%)'}
              </span>
              <h2 className="mt-1.5 text-3xl font-extrabold tracking-[-0.02em] tabular-nums text-[#121216] dark:text-[#FAF7F2]">
                {entry.percentage}%{' '}
                <span className="text-lg font-semibold tabular-nums text-[#52505B] dark:text-[#A09EAB]">
                  ({entry.correctCount} / {entry.totalQuestions} correct)
                </span>
              </h2>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold tracking-[0.04em] tabular-nums text-[#52505B] dark:text-[#A09EAB]">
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
                  className="inline-flex items-center gap-2 rounded-xl bg-[#BE185D] px-4 py-2.5 text-sm font-bold text-[#FFFFFF] shadow-xs transition-colors duration-200 hover:bg-[#9D174D] dark:bg-[#F472B6] dark:text-[#0B0B0F] dark:hover:bg-[#F9A8D4]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Retry {missedQuestions.length} Missed</span>
                </button>
                <button
                  type="button"
                  onClick={onPracticeMissed}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E7E0D4] bg-[#FAF7F2] px-4 py-2.5 text-sm font-semibold text-[#121216] transition-colors duration-200 hover:border-[#7C3AED]/50 hover:bg-[#F2ECE1] dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#FAF7F2] dark:hover:border-[#8B5CF6]/50 dark:hover:bg-[#1E1E2B]"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Study Missed in Practice</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onNewExam}
              className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-4 py-2.5 text-sm font-bold text-[#FFFFFF] shadow-xs transition-colors duration-200 hover:bg-[#C2410C] dark:bg-[#F97316] dark:text-[#0B0B0F] dark:hover:bg-[#FB923C]"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>New Mock Exam</span>
            </button>
          </div>
        </div>

        {/* Breakdowns */}
        <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[#E7E0D4]/70 pt-6 md:grid-cols-2 dark:border-[#282836]">
          {/* By Topic */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.04em] text-[#52505B] dark:text-[#A09EAB]">
              Breakdown by Topic
            </h3>
            <div className="mt-3 space-y-2.5">
              {topicBreakdown.map(({ topic, total, correct }) => {
                const pct = Math.round((correct / total) * 100);
                return (
                  <div key={topic.id}>
                    <div className="flex justify-between text-xs font-semibold tabular-nums text-[#121216] dark:text-[#FAF7F2]">
                      <span>{topic.shortTitle}</span>
                      <span className="text-[#52505B] dark:text-[#A09EAB]">
                        {correct}/{total} ({pct}%)
                      </span>
                    </div>
                    <div className="relative mt-1 h-2 overflow-hidden rounded-full bg-[#E7E0D4]/85 dark:bg-[#282836]">
                      <div
                        className={`h-full rounded-full transition-[width,background-color] duration-200 ease-out ${
                          pct >= 75 ? 'bg-[#10B981]' : 'bg-[#FACC15]'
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
            <h3 className="text-xs font-semibold uppercase tracking-[0.04em] text-[#52505B] dark:text-[#A09EAB]">
              Breakdown by Question Type
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3 md:grid-cols-1">
              {typeBreakdown.map(({ type, total, correct }) => {
                const pct = Math.round((correct / total) * 100);
                return (
                  <div
                    key={type}
                    className="flex items-center justify-between rounded-xl border border-[#E7E0D4] bg-[#FAF7F2] px-3.5 py-2.5 dark:border-[#282836] dark:bg-[#0B0B0F]/60"
                  >
                    <span className="text-sm font-semibold text-[#121216] dark:text-[#FAF7F2]">
                      {formatQuestionTypeLabel(type)}
                    </span>
                    <span className="text-sm font-bold tabular-nums text-[#121216] dark:text-[#FAF7F2]">
                      {correct}/{total}{' '}
                      <span className="text-xs font-medium text-[#52505B] dark:text-[#A09EAB]">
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
      <section className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-5 shadow-xs transition-colors duration-200 sm:p-6 dark:border-[#282836] dark:bg-[#15151D]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E0D4]/70 pb-4 dark:border-[#282836]">
          <h3 className="text-base font-bold tracking-[-0.01em] text-[#121216] dark:text-[#FAF7F2]">
            Item-by-Item Review
          </h3>

          <div className="flex items-center gap-1.5 rounded-xl bg-[#F2ECE1] p-1 dark:bg-[#07070A]">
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
                className={`rounded-lg px-3 py-1 text-xs font-semibold tracking-[0.04em] tabular-nums transition-colors duration-200 ${
                  reviewFilter === tab.id
                    ? 'bg-[#FFFFFF] text-[#7C3AED] shadow-xs dark:bg-[#15151D] dark:text-[#C4B5FD]'
                    : 'text-[#52505B] hover:text-[#121216] dark:text-[#A09EAB] dark:hover:text-[#FAF7F2]'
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
            const connection = getLectureConnection(q);

            return (
              <article
                key={q.id}
                className={`rounded-xl border p-3.5 sm:p-4 transition-colors duration-200 ${
                  ok
                    ? 'border-[#E7E0D4] bg-[#FFFFFF] dark:border-[#282836] dark:bg-[#0B0B0F]/40'
                    : 'border-[#EF4444]/65 bg-[#EF4444]/8 dark:border-[#EF4444]/55 dark:bg-[#EF4444]/12'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold tracking-[0.04em] tabular-nums text-[#52505B] dark:text-[#A09EAB]">
                      #{itemNum}
                    </span>
                    <span
                      className={`rounded-md border px-2 py-0.5 text-xs font-semibold tracking-[0.04em] ${topic.badgeClass}`}
                    >
                      {topic.shortTitle}
                    </span>
                    <span className="rounded-md border border-[#EC4899]/30 bg-[#EC4899]/10 px-2 py-0.5 text-xs font-semibold tracking-[0.04em] text-[#BE185D] dark:border-[#F472B6]/35 dark:bg-[#F472B6]/15 dark:text-[#F472B6]">
                      {formatQuestionTypeLabel(q.type)}
                    </span>
                  </div>

                  {ok ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.04em] text-emerald-700 dark:text-[#10B981]">
                      <CheckCircle2 className="h-4 w-4 text-[#10B981]" /> Correct
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold tracking-[0.04em] text-red-700 dark:text-red-300">
                      <XCircle className="h-4 w-4 text-[#EF4444]" /> Missed
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-[1rem] font-semibold leading-[1.55] tracking-[-0.01em] text-[#121216] dark:text-[#FAF7F2]">
                  <RichText text={q.prompt} />
                </p>

                <div className="mt-2.5 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                  <div className="rounded-lg border border-[#E7E0D4] bg-[#FAF7F2] px-3 py-2 dark:border-[#282836] dark:bg-[#15151D]">
                    <span className="font-semibold tracking-[0.04em] text-[#52505B] dark:text-[#A09EAB]">
                      Your Answer:{' '}
                    </span>
                    <span
                      className={`${q.type === 'identification' ? 'font-mono ' : ''}${
                        ok
                          ? 'font-semibold text-emerald-800 dark:text-emerald-300'
                          : 'font-semibold text-red-700 dark:text-red-300'
                      }`}
                    >
                      {formatUserAnswer(q, answers[q.id])}
                    </span>
                  </div>
                  <div className="rounded-lg border border-[#10B981]/45 bg-[#10B981]/10 px-3 py-2 dark:border-[#10B981]/45 dark:bg-[#10B981]/15">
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

                {/* Structured Explanation + Lecture Section Connection */}
                <div className="mt-3 space-y-2.5">
                  <div className="rounded-lg border border-[#E7E0D4] bg-[#FAF7F2]/75 p-3.5 space-y-1 dark:border-[#282836] dark:bg-[#101017]">
                    <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#52505B] dark:text-[#A09EAB]">
                      Explanation
                    </p>
                    <p className="max-w-[65ch] text-[0.9375rem] font-normal leading-[1.68] text-[#1F1F26] dark:text-[#EFECE6]">
                      <RichText text={q.explanation} mode="highlighter" />
                    </p>
                  </div>

                  <div className="rounded-lg border border-[#7C3AED]/25 bg-[#7C3AED]/[0.05] px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 dark:border-[#8B5CF6]/30 dark:bg-[#8B5CF6]/[0.10]">
                    <div className="min-w-0 space-y-1">
                      <p className="text-[0.8125rem] font-semibold text-[#121216] dark:text-[#FAF7F2]">
                        {connection.topicTitle}{' '}
                        <span className="text-[#7C3AED] dark:text-[#A78BFA]" aria-hidden="true">
                          ›
                        </span>{' '}
                        Section {connection.sectionNumber}: {connection.sectionTitle}
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#52505B] dark:text-[#A09EAB]">
                        <span className="inline-flex items-center rounded bg-[#FACC15]/30 px-1.5 py-0.5 text-[0.6875rem] font-bold uppercase tracking-wider text-[#854D0E] dark:bg-[#FACC15]/20 dark:text-[#FACC15]">
                          {connection.partKindLabel}
                        </span>
                        <span className="font-medium text-[#121216] dark:text-[#FAF7F2]">
                          {connection.partLabel}
                        </span>
                        <span>· Source: {q.reference}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenLectureSection({
                          topicId: connection.topicId,
                          sectionId: connection.sectionId,
                          elementId: connection.elementId,
                          partKindLabel: connection.partKindLabel,
                          partLabel: connection.partLabel,
                          focusHint: connection.focusHint,
                        })
                      }
                      className="w-full sm:w-auto min-h-[40px] sm:min-h-0 shrink-0 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#7C3AED] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED]"
                    >
                      <span>Jump to {connection.partKindLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
