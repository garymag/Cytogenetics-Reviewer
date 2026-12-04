import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Clock,
  Flag,
  Grid,
  Send,
} from 'lucide-react';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import type { ActiveExamData, UserAnswer } from '../types/quiz';
import { formatDuration, isAnswerProvided } from '../utils/answerMatching';
import { MomentumProgressBar } from './MomentumIndicators';
import { QuestionCard } from './QuestionCard';

interface ExamSessionProps {
  exam: ActiveExamData;
  onUpdateAnswer: (questionId: string, answer: UserAnswer) => void;
  onToggleFlag: (questionId: string) => void;
  onSubmitExam: (timeUsedSeconds: number) => void;
  isKeyboardActive: boolean;
}

export function ExamSession({
  exam,
  onUpdateAnswer,
  onToggleFlag,
  onSubmitExam,
  isKeyboardActive,
}: ExamSessionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);
  const autoSubmittedRef = useRef(false);

  const timeLimitSeconds = exam.config.timed ? exam.config.timeLimitMinutes * 60 : null;
  const remainingSeconds =
    timeLimitSeconds !== null ? Math.max(0, timeLimitSeconds - elapsedSeconds) : null;

  useEffect(() => {
    const interval = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - exam.startedAt) / 1000);
      setElapsedSeconds(elapsed);
    }, 500);
    return () => window.clearInterval(interval);
  }, [exam.startedAt]);

  useEffect(() => {
    if (
      timeLimitSeconds !== null &&
      remainingSeconds === 0 &&
      !autoSubmittedRef.current
    ) {
      autoSubmittedRef.current = true;
      onSubmitExam(timeLimitSeconds);
    }
  }, [timeLimitSeconds, remainingSeconds, onSubmitExam]);

  const currentQuestion = exam.questions[currentIndex];
  const answeredCount = exam.questions.filter((q) =>
    isAnswerProvided(exam.answers[q.id]),
  ).length;
  const unansweredCount = exam.questions.length - answeredCount;
  const completionPct =
    exam.questions.length > 0 ? Math.round((answeredCount / exam.questions.length) * 100) : 0;

  const goPrev = useCallback(() => {
    setCurrentIndex((i) => Math.max(0, i - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((i) => Math.min(exam.questions.length - 1, i + 1));
  }, [exam.questions.length]);

  const handleEnter = useCallback(() => {
    if (showConfirmModal) return;
    if (currentIndex < exam.questions.length - 1) {
      goNext();
    } else {
      setShowConfirmModal(true);
    }
  }, [showConfirmModal, currentIndex, exam.questions.length, goNext]);

  useKeyboardShortcuts({
    enabled: isKeyboardActive && !showConfirmModal && Boolean(currentQuestion),
    onSelectMcq: (idx) => {
      if (currentQuestion?.type === 'mcq') {
        onUpdateAnswer(currentQuestion.id, { type: 'mcq', selectedIndex: idx });
      }
    },
    onSelectTf: (value) => {
      if (currentQuestion?.type === 'tf') {
        onUpdateAnswer(currentQuestion.id, { type: 'tf', value });
      }
    },
    onEnter: handleEnter,
    onPrev: goPrev,
    onNext: goNext,
  });

  const handleRequestSubmit = () => {
    if (unansweredCount > 0) {
      setShowConfirmModal(true);
    } else {
      onSubmitExam(elapsedSeconds);
    }
  };

  const timerTone =
    remainingSeconds === null
      ? 'border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A]/60 dark:text-[#F8FAFC]'
      : remainingSeconds <= 60
        ? 'border-[#F43F5E] bg-rose-500/10 text-rose-800 animate-pulse dark:border-[#F43F5E] dark:bg-rose-500/15 dark:text-rose-200'
        : remainingSeconds <= 300
          ? 'border-[#F59E0B] bg-amber-500/10 text-amber-900 dark:border-[#FBBF24] dark:bg-amber-400/15 dark:text-[#FBBF24]'
          : 'border-[#4F46E5]/30 bg-indigo-50 text-[#4338CA] dark:border-[#6366F1]/40 dark:bg-indigo-500/15 dark:text-indigo-200';

  const navigatorGrid = (
    <div className="grid grid-cols-5 gap-2 sm:grid-cols-6 lg:grid-cols-5">
      {exam.questions.map((q, idx) => {
        const isCurrent = idx === currentIndex;
        const isAnswered = isAnswerProvided(exam.answers[q.id]);
        const isFlagged = exam.flaggedIds.includes(q.id);

        let btnClass =
          'border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50 dark:border-[#334155] dark:bg-[#0F172A]/50 dark:text-[#94A3B8] dark:hover:bg-[#0F172A]';
        if (isCurrent) {
          btnClass =
            'border-[#4F46E5] bg-[#4F46E5] text-white ring-2 ring-[#4F46E5]/25 dark:border-[#6366F1] dark:bg-[#6366F1] dark:ring-[#6366F1]/30';
        } else if (isAnswered) {
          btnClass =
            'border-indigo-300 bg-indigo-50 text-[#4338CA] dark:border-indigo-500/50 dark:bg-indigo-500/20 dark:text-indigo-200';
        }

        return (
          <button
            key={q.id}
            type="button"
            onClick={() => {
              setCurrentIndex(idx);
              setShowMobileNav(false);
            }}
            className={`relative flex h-9 items-center justify-center rounded-lg border font-mono text-xs font-semibold tabular-nums transition ${btnClass}`}
          >
            {idx + 1}
            {isFlagged && (
              <span
                aria-label="Flagged"
                className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#F59E0B] ring-2 ring-white dark:bg-[#FBBF24] dark:ring-[#1E293B]"
              />
            )}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Exam Top Bar */}
      <div className="space-y-3 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3.5 shadow-xs sm:px-6 dark:border-[#334155] dark:bg-[#1E293B]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold tracking-[-0.01em] tabular-nums text-[#0F172A] dark:text-[#F8FAFC]">
              Mock Exam • {answeredCount}/{exam.questions.length} answered ({completionPct}%)
            </span>
            {exam.flaggedIds.length > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#F59E0B]/40 bg-amber-500/10 px-2.5 py-0.5 text-xs font-semibold tracking-[0.04em] tabular-nums text-amber-900 dark:border-[#FBBF24]/40 dark:bg-amber-400/15 dark:text-[#FBBF24]">
                <Flag className="h-3 w-3 fill-[#F59E0B]/30 text-[#F59E0B] dark:fill-[#FBBF24]/30 dark:text-[#FBBF24]" />
                {exam.flaggedIds.length} flagged
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-sm font-bold tabular-nums ${timerTone}`}
            >
              <Clock className="h-4 w-4" />
              <span>
                {remainingSeconds !== null
                  ? formatDuration(remainingSeconds)
                  : formatDuration(elapsedSeconds)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowMobileNav((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] lg:hidden dark:border-[#334155] dark:bg-[#0F172A]/60 dark:text-[#F8FAFC]"
            >
              <Grid className="h-4 w-4" />
              <span>Map</span>
            </button>

            <button
              type="button"
              onClick={handleRequestSubmit}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#4F46E5] px-4 py-2 text-sm font-bold text-white shadow-xs transition hover:bg-[#4338CA] dark:bg-[#6366F1] dark:hover:bg-[#4F46E5]"
            >
              <Send className="h-4 w-4" />
              <span>Submit Exam</span>
            </button>
          </div>
        </div>

        <MomentumProgressBar
          percentage={completionPct}
          size="sm"
          ariaLabel="Exam completion progress"
        />
      </div>

      {/* Mobile collapsible navigator */}
      {showMobileNav && (
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs lg:hidden dark:border-[#334155] dark:bg-[#1E293B]">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.04em] text-[#475569] dark:text-[#94A3B8]">
            Question Navigator
          </p>
          {navigatorGrid}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-4">
        {/* Main Question Area */}
        <div className="space-y-4 lg:col-span-3">
          <QuestionCard
            question={currentQuestion}
            index={currentIndex}
            total={exam.questions.length}
            answer={exam.answers[currentQuestion.id]}
            onAnswerChange={(ans) => onUpdateAnswer(currentQuestion.id, ans)}
            showValidation={false}
            disabled={false}
            isFlagged={exam.flaggedIds.includes(currentQuestion.id)}
            onToggleFlag={() => onToggleFlag(currentQuestion.id)}
            autoFocusInput={true}
          />

          <div className="flex items-center justify-between rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs dark:border-[#334155] dark:bg-[#1E293B]">
            <button
              type="button"
              onClick={goPrev}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#334155] dark:bg-[#0F172A]/60 dark:text-[#F8FAFC] dark:hover:bg-[#0F172A]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            {currentIndex < exam.questions.length - 1 ? (
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4338CA] dark:bg-[#6366F1] dark:hover:bg-[#4F46E5]"
              >
                <span>Next</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRequestSubmit}
                className="inline-flex items-center gap-2 rounded-xl bg-[#4F46E5] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#4338CA] dark:bg-[#6366F1] dark:hover:bg-[#4F46E5]"
              >
                <Send className="h-4 w-4" />
                <span>Finish &amp; Grade</span>
              </button>
            )}
          </div>
        </div>

        {/* Desktop Navigator Sidebar */}
        <aside className="hidden rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs lg:block dark:border-[#334155] dark:bg-[#1E293B]">
          <div className="border-b border-slate-100 pb-3 dark:border-[#334155]/70">
            <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">Question Map</h3>
            <p className="mt-0.5 text-xs text-[#475569] dark:text-[#94A3B8]">
              Jump directly to any item before submitting.
            </p>
          </div>
          <div className="mt-3">{navigatorGrid}</div>
          <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs font-semibold tracking-[0.04em] tabular-nums text-[#475569] dark:border-[#334155]/70 dark:text-[#94A3B8]">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded border border-indigo-300 bg-indigo-50 dark:border-indigo-500/50 dark:bg-indigo-500/20" />
              <span>Answered ({answeredCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded border border-[#E2E8F0] bg-white dark:border-[#334155] dark:bg-[#0F172A]/50" />
              <span>Unanswered ({unansweredCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B] dark:bg-[#FBBF24]" />
              <span>Flagged ({exam.flaggedIds.length})</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-xs"
        >
          <div className="animate-fade-slide w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xl dark:border-[#334155] dark:bg-[#1E293B]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-800 dark:bg-amber-400/15 dark:text-[#FBBF24]">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  Submit Mock Exam?
                </h3>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                  {unansweredCount > 0
                    ? `You still have ${unansweredCount} unanswered ${
                        unansweredCount === 1 ? 'question' : 'questions'
                      }.`
                    : 'All questions have been answered.'}
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] hover:bg-slate-50 dark:border-[#334155] dark:bg-[#0F172A]/60 dark:text-[#F8FAFC] dark:hover:bg-[#0F172A]"
              >
                Keep Reviewing
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowConfirmModal(false);
                  onSubmitExam(elapsedSeconds);
                }}
                className="rounded-xl bg-[#4F46E5] px-4 py-2 text-sm font-bold text-white hover:bg-[#4338CA] dark:bg-[#6366F1] dark:hover:bg-[#4F46E5]"
              >
                Submit &amp; Grade
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
