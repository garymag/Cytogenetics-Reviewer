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
      ? 'border-slate-200 bg-slate-50 text-slate-700'
      : remainingSeconds <= 60
        ? 'border-rose-300 bg-rose-50 text-rose-800 animate-pulse'
        : remainingSeconds <= 300
          ? 'border-amber-300 bg-amber-50 text-amber-800'
          : 'border-teal-200 bg-teal-50 text-teal-900';

  const navigatorGrid = (
    <div className="grid grid-cols-5 gap-2 sm:grid-cols-6 lg:grid-cols-5">
      {exam.questions.map((q, idx) => {
        const isCurrent = idx === currentIndex;
        const isAnswered = isAnswerProvided(exam.answers[q.id]);
        const isFlagged = exam.flaggedIds.includes(q.id);

        let btnClass = 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50';
        if (isCurrent) {
          btnClass = 'border-slate-900 bg-slate-900 text-white ring-2 ring-slate-900/20';
        } else if (isAnswered) {
          btnClass = 'border-teal-300 bg-teal-50 text-teal-900';
        }

        return (
          <button
            key={q.id}
            type="button"
            onClick={() => {
              setCurrentIndex(idx);
              setShowMobileNav(false);
            }}
            className={`relative flex h-9 items-center justify-center rounded-lg border text-xs font-bold transition ${btnClass}`}
          >
            {idx + 1}
            {isFlagged && (
              <span
                aria-label="Flagged"
                className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-amber-500 ring-2 ring-white"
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
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 shadow-xs sm:px-6">
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-slate-900">
            Mock Exam • {answeredCount}/{exam.questions.length} answered
          </span>
          {exam.flaggedIds.length > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
              <Flag className="h-3 w-3 fill-amber-500 text-amber-600" />
              {exam.flaggedIds.length} flagged
            </span>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <div
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-sm font-bold ${timerTone}`}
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
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 lg:hidden"
          >
            <Grid className="h-4 w-4" />
            <span>Map</span>
          </button>

          <button
            type="button"
            onClick={handleRequestSubmit}
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white shadow-xs transition hover:bg-teal-800"
          >
            <Send className="h-4 w-4" />
            <span>Submit Exam</span>
          </button>
        </div>
      </div>

      {/* Mobile collapsible navigator */}
      {showMobileNav && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:hidden">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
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

          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <button
              type="button"
              onClick={goPrev}
              disabled={currentIndex === 0}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            {currentIndex < exam.questions.length - 1 ? (
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <span>Next</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRequestSubmit}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-800"
              >
                <Send className="h-4 w-4" />
                <span>Finish &amp; Grade</span>
              </button>
            )}
          </div>
        </div>

        {/* Desktop Navigator Sidebar */}
        <aside className="hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xs lg:block">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-slate-900">Question Map</h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Jump directly to any item before submitting.
            </p>
          </div>
          <div className="mt-3">{navigatorGrid}</div>
          <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded border border-teal-300 bg-teal-50" />
              <span>Answered ({answeredCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded border border-slate-200 bg-white" />
              <span>Unanswered ({unansweredCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
        >
          <div className="animate-fade-slide w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Submit Mock Exam?</h3>
                <p className="text-xs text-slate-500">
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
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Keep Reviewing
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowConfirmModal(false);
                  onSubmitExam(elapsedSeconds);
                }}
                className="rounded-xl bg-teal-700 px-4 py-2 text-sm font-bold text-white hover:bg-teal-800"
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
