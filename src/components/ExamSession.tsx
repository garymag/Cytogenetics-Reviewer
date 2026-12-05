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
      ? 'border-[#E7E0D4] bg-[#F2ECE1] text-[#121216] dark:border-[#282836] dark:bg-[#07070A] dark:text-[#FAF7F2]'
      : remainingSeconds <= 60
        ? 'border-[#EF4444] bg-[#EF4444]/10 text-red-800 animate-pulse dark:border-[#EF4444] dark:bg-[#EF4444]/15 dark:text-red-300'
        : 'border-[#EA580C]/45 bg-[#EA580C]/10 text-[#C2410C] dark:border-[#F97316]/50 dark:bg-[#F97316]/15 dark:text-[#F97316]';

  const navigatorGrid = (
    <div className="grid grid-cols-5 gap-2 sm:grid-cols-6 lg:grid-cols-5">
      {exam.questions.map((q, idx) => {
        const isCurrent = idx === currentIndex;
        const isAnswered = isAnswerProvided(exam.answers[q.id]);
        const isFlagged = exam.flaggedIds.includes(q.id);

        let btnClass =
          'border-[#E7E0D4] bg-[#FFFFFF] text-[#52505B] hover:bg-[#FAF7F2] dark:border-[#282836] dark:bg-[#0B0B0F]/60 dark:text-[#A09EAB] dark:hover:bg-[#1E1E2B] dark:hover:text-[#FAF7F2]';
        if (isCurrent) {
          btnClass =
            'border-[#7C3AED] bg-[#7C3AED] text-white ring-2 ring-[#7C3AED]/25 dark:border-[#8B5CF6] dark:bg-[#8B5CF6] dark:ring-[#8B5CF6]/30';
        } else if (isAnswered) {
          btnClass =
            'border-[#7C3AED]/40 bg-[rgba(124,58,237,0.10)] text-[#6D28D9] dark:border-[#8B5CF6]/50 dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD]';
        }

        return (
          <button
            key={q.id}
            type="button"
            onClick={() => {
              setCurrentIndex(idx);
              setShowMobileNav(false);
            }}
            className={`relative flex h-9 items-center justify-center rounded-lg border font-mono text-xs font-semibold tabular-nums transition-colors duration-200 ${btnClass}`}
          >
            {idx + 1}
            {isFlagged && (
              <span
                aria-label="Flagged"
                className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-[#FACC15] ring-2 ring-[#FFFFFF] dark:ring-[#15151D]"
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
      <div className="space-y-3 rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] px-4 py-3.5 shadow-xs transition-colors duration-200 sm:px-6 dark:border-[#282836] dark:bg-[#15151D]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold tracking-[-0.01em] tabular-nums text-[#121216] dark:text-[#FAF7F2]">
              Mock Exam • {answeredCount}/{exam.questions.length} answered ({completionPct}%)
            </span>
            {exam.flaggedIds.length > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#FACC15]/70 bg-[#FACC15]/20 px-2.5 py-0.5 text-xs font-semibold tracking-[0.04em] tabular-nums text-[#A16207] dark:border-[#FACC15]/50 dark:bg-[#FACC15]/15 dark:text-[#FACC15]">
                <Flag className="h-3 w-3 fill-[#FACC15]/40 text-[#A16207] dark:text-[#FACC15]" />
                {exam.flaggedIds.length} flagged
              </span>
            )}
          </div>

          <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-2">
            <div
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-sm font-bold tabular-nums transition-colors duration-200 ${timerTone}`}
            >
              <Clock className="h-4 w-4" />
              <span>
                {remainingSeconds !== null
                  ? formatDuration(remainingSeconds)
                  : formatDuration(elapsedSeconds)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowMobileNav((v) => !v)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#E7E0D4] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold tracking-[0.04em] text-[#121216] transition-colors duration-200 hover:bg-[#FAF7F2] lg:hidden dark:border-[#282836] dark:bg-[#0B0B0F]/60 dark:text-[#FAF7F2] dark:hover:bg-[#1E1E2B]"
              >
                <Grid className="h-4 w-4" />
                <span>Map</span>
              </button>

              <button
                type="button"
                onClick={handleRequestSubmit}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#EA580C] px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-bold text-[#FFFFFF] shadow-xs transition-colors duration-200 hover:bg-[#C2410C] dark:bg-[#F97316] dark:text-[#0B0B0F] dark:hover:bg-[#FB923C]"
              >
                <Send className="h-4 w-4" />
                <span>Submit Exam</span>
              </button>
            </div>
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
        <div className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-4 shadow-xs lg:hidden dark:border-[#282836] dark:bg-[#15151D]">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.04em] text-[#52505B] dark:text-[#A09EAB]">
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

          <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-3.5 shadow-xs transition-colors duration-200 sm:p-4 dark:border-[#282836] dark:bg-[#15151D]">
            <button
              type="button"
              onClick={goPrev}
              disabled={currentIndex === 0}
              className="inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl border border-[#E7E0D4] bg-[#FAF7F2] px-4 py-2.5 text-sm font-semibold text-[#121216] transition-colors duration-200 hover:bg-[#F2ECE1] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#FAF7F2] dark:hover:bg-[#1E1E2B]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            {currentIndex < exam.questions.length - 1 ? (
              <button
                type="button"
                onClick={goNext}
                className="inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-bold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#C2410C] dark:bg-[#F97316] dark:text-[#0B0B0F] dark:hover:bg-[#FB923C]"
              >
                <span>Next</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRequestSubmit}
                className="inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-bold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#C2410C] dark:bg-[#F97316] dark:text-[#0B0B0F] dark:hover:bg-[#FB923C]"
              >
                <Send className="h-4 w-4" />
                <span>Finish &amp; Grade</span>
              </button>
            )}
          </div>
        </div>

        {/* Desktop Navigator Sidebar */}
        <aside className="hidden rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-4 shadow-xs transition-colors duration-200 lg:block dark:border-[#282836] dark:bg-[#15151D]">
          <div className="border-b border-[#E7E0D4]/70 pb-3 dark:border-[#282836]">
            <h3 className="text-sm font-bold tracking-[-0.01em] text-[#121216] dark:text-[#FAF7F2]">
              Question Map
            </h3>
            <p className="mt-0.5 text-xs text-[#52505B] dark:text-[#A09EAB]">
              Jump directly to any item before submitting.
            </p>
          </div>
          <div className="mt-3">{navigatorGrid}</div>
          <div className="mt-4 space-y-1.5 border-t border-[#E7E0D4]/70 pt-3 text-xs font-semibold tracking-[0.04em] tabular-nums text-[#52505B] dark:border-[#282836] dark:text-[#A09EAB]">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded border border-[#7C3AED]/40 bg-[rgba(124,58,237,0.10)] dark:border-[#8B5CF6]/50 dark:bg-[#8B5CF6]/20" />
              <span>Answered ({answeredCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded border border-[#E7E0D4] bg-[#FFFFFF] dark:border-[#282836] dark:bg-[#0B0B0F]/60" />
              <span>Unanswered ({unansweredCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FACC15]" />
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0F]/65 p-4 backdrop-blur-xs"
        >
          <div className="animate-fade-slide w-full max-w-md rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-6 shadow-xl dark:border-[#282836] dark:bg-[#15151D]">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FACC15]/20 text-[#A16207] dark:bg-[#FACC15]/15 dark:text-[#FACC15]">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#121216] dark:text-[#FAF7F2]">
                  Submit Mock Exam?
                </h3>
                <p className="text-xs text-[#52505B] dark:text-[#A09EAB]">
                  {unansweredCount > 0
                    ? `You still have ${unansweredCount} unanswered ${
                        unansweredCount === 1 ? 'question' : 'questions'
                      }.`
                    : 'All questions have been answered.'}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="w-full sm:w-auto min-h-[42px] rounded-xl border border-[#E7E0D4] bg-[#FAF7F2] px-4 py-2 text-sm font-semibold text-[#121216] transition-colors duration-200 hover:bg-[#F2ECE1] dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#FAF7F2] dark:hover:bg-[#1E1E2B]"
              >
                Keep Reviewing
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowConfirmModal(false);
                  onSubmitExam(elapsedSeconds);
                }}
                className="w-full sm:w-auto min-h-[42px] rounded-xl bg-[#EA580C] px-4 py-2 text-sm font-bold text-[#FFFFFF] transition-colors duration-200 hover:bg-[#C2410C] dark:bg-[#F97316] dark:text-[#0B0B0F] dark:hover:bg-[#FB923C]"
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
