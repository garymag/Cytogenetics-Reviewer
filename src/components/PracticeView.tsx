import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Keyboard, RotateCcw, Sparkles } from 'lucide-react';
import { type LectureJumpPayload } from '../data/questionLectureMap';
import { ALL_QUESTIONS, filterQuestions, shuffleArray } from '../data/questions';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import type {
  PracticeFilter,
  QuestionProgress,
  TopicId,
  UserAnswer,
} from '../types/quiz';
import { checkAnswer, isAnswerProvided } from '../utils/answerMatching';
import { FeedbackPanel } from './FeedbackPanel';
import { FilterBar } from './FilterBar';
import { MomentumProgressBar } from './MomentumIndicators';
import { QuestionCard } from './QuestionCard';

interface PracticeViewProps {
  filter: PracticeFilter;
  onChangeFilter: (next: PracticeFilter) => void;
  progress: Record<string, QuestionProgress>;
  weakCount: number;
  masteredCount: number;
  currentStreak: number;
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
  onToggleMastered: (questionId: string) => void;
  onOpenLectureSection: (target: LectureJumpPayload) => void;
  isKeyboardActive: boolean;
}

export function PracticeView({
  filter,
  onChangeFilter,
  progress,
  weakCount,
  masteredCount,
  currentStreak,
  onRecordAnswer,
  onToggleMastered,
  onOpenLectureSection,
  isKeyboardActive,
}: PracticeViewProps) {
  const [sessionSeed, setSessionSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [draftAnswers, setDraftAnswers] = useState<Record<string, UserAnswer>>({});
  const [submittedIds, setSubmittedIds] = useState<Record<string, boolean>>({});

  // Snapshot progress for filtering so submitting an answer doesn't unexpectedly remove the current item mid-question
  const [filterSnapshot, setFilterSnapshot] = useState<Record<string, QuestionProgress>>(progress);

  useEffect(() => {
    setFilterSnapshot(progress);
    setCurrentIndex(0);
    setDraftAnswers({});
    setSubmittedIds({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter.topics, filter.types, filter.status, filter.shuffle, sessionSeed]);

  const topicCounts = useMemo(() => {
    const counts: Record<TopicId, number> = {
      transcription: 0,
      translation: 0,
      'genetic-disorders': 0,
      'recombinant-dna': 0,
      'dna-technology': 0,
      'gene-therapy': 0,
    };
    for (const q of ALL_QUESTIONS) {
      counts[q.topicId] += 1;
    }
    return counts;
  }, []);

  const deck = useMemo(() => {
    const filtered = filterQuestions(ALL_QUESTIONS, {
      topics: filter.topics,
      types: filter.types,
      status: filter.status,
      progress: filterSnapshot,
    });
    return filter.shuffle ? shuffleArray(filtered) : filtered;
  }, [filter.topics, filter.types, filter.status, filter.shuffle, filterSnapshot]);

  const safeIndex = Math.min(currentIndex, Math.max(0, deck.length - 1));
  const currentQuestion = deck[safeIndex];

  const currentAnswer = currentQuestion ? draftAnswers[currentQuestion.id] : undefined;
  const isSubmitted = currentQuestion ? Boolean(submittedIds[currentQuestion.id]) : false;
  const isCurrentCorrect =
    currentQuestion && isSubmitted ? checkAnswer(currentQuestion, currentAnswer) : false;

  const submitCurrentAnswer = useCallback(
    (overrideAnswer?: UserAnswer) => {
      if (!currentQuestion) return;
      const ans = overrideAnswer ?? draftAnswers[currentQuestion.id];
      if (!isAnswerProvided(ans) || submittedIds[currentQuestion.id]) return;

      const correct = checkAnswer(currentQuestion, ans);
      setSubmittedIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
      onRecordAnswer(currentQuestion.id, correct);
    },
    [currentQuestion, draftAnswers, submittedIds, onRecordAnswer],
  );

  const handleAnswerChange = useCallback(
    (ans: UserAnswer) => {
      if (!currentQuestion || submittedIds[currentQuestion.id]) return;
      setDraftAnswers((prev) => ({ ...prev, [currentQuestion.id]: ans }));

      // Immediate validation on click for MCQ and True/False in Practice Mode
      if (ans.type === 'mcq' || ans.type === 'tf') {
        const correct = checkAnswer(currentQuestion, ans);
        setSubmittedIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
        onRecordAnswer(currentQuestion.id, correct);
      }
    },
    [currentQuestion, submittedIds, onRecordAnswer],
  );

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(deck.length - 1, prev + 1));
  }, [deck.length]);

  const handleEnter = useCallback(() => {
    if (!currentQuestion) return;
    if (!submittedIds[currentQuestion.id]) {
      if (isAnswerProvided(draftAnswers[currentQuestion.id])) {
        submitCurrentAnswer();
      }
    } else if (safeIndex < deck.length - 1) {
      goNext();
    } else {
      setSessionSeed((s) => s + 1);
    }
  }, [currentQuestion, submittedIds, draftAnswers, submitCurrentAnswer, safeIndex, deck.length, goNext]);

  useKeyboardShortcuts({
    enabled: isKeyboardActive && Boolean(currentQuestion),
    onSelectMcq: (idx) => {
      if (currentQuestion?.type === 'mcq' && !isSubmitted) {
        handleAnswerChange({ type: 'mcq', selectedIndex: idx });
      }
    },
    onSelectTf: (value) => {
      if (currentQuestion?.type === 'tf' && !isSubmitted) {
        handleAnswerChange({ type: 'tf', value });
      }
    },
    onEnter: handleEnter,
    onPrev: goPrev,
    onNext: goNext,
  });

  const handleRestartDeck = () => {
    setFilterSnapshot(progress);
    setSessionSeed((s) => s + 1);
  };

  const answeredInSessionCount = deck.filter((q) => submittedIds[q.id]).length;
  const deckPct =
    deck.length > 0 ? Math.round(((safeIndex + 1) / deck.length) * 100) : 0;

  return (
    <div className="space-y-5">
      <FilterBar
        filter={filter}
        onChangeFilter={onChangeFilter}
        totalMatching={deck.length}
        weakCount={weakCount}
        masteredCount={masteredCount}
        topicCounts={topicCounts}
        onResetSession={handleRestartDeck}
      />

      {deck.length === 0 ? (
        <div className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-8 text-center shadow-xs transition-colors duration-200 sm:p-12 dark:border-[#282836] dark:bg-[#15151D]">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(124,58,237,0.10)] text-[#7C3AED] dark:bg-[#8B5CF6]/15 dark:text-[#C4B5FD]">
            <Sparkles className="h-6 w-6" />
          </div>
          <h3 className="mt-4 text-[1.25rem] font-bold leading-[1.25] tracking-[-0.02em] text-[#121216] sm:text-[1.5rem] dark:text-[#FAF7F2]">
            No items match your current filters
          </h3>
          <p className="mx-auto mt-1.5 max-w-[65ch] text-[0.9375rem] font-normal leading-[1.65] tracking-[0.005em] text-[#52505B] dark:text-[#A09EAB]">
            {filter.status === 'missed'
              ? 'You have no weak or missed items matching this selection right now. Great work!'
              : 'Try broadening your topic, format, or mastery focus filters to view questions.'}
          </p>
          <button
            type="button"
            onClick={() =>
              onChangeFilter({
                ...filter,
                topics: [],
                types: [],
                status: 'all',
              })
            }
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-4 py-2.5 text-sm font-bold text-[#FFFFFF] shadow-xs transition-colors duration-200 hover:bg-[#C2410C] dark:bg-[#F97316] dark:text-[#0B0B0F] dark:hover:bg-[#FB923C]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Show All 90 Questions</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Progress Strip */}
          <div className="rounded-xl border border-[#E7E0D4] bg-[#FFFFFF] px-4 py-3.5 shadow-xs transition-colors duration-200 dark:border-[#282836] dark:bg-[#15151D]">
            <MomentumProgressBar
              percentage={deckPct}
              label={`Question ${safeIndex + 1} of ${deck.length} (${deckPct}%)`}
              rightLabel={`Checked this session: ${answeredInSessionCount}/${deck.length}`}
              size="md"
              showMilestoneBadge
              ariaLabel="Practice deck progress"
            />
          </div>

          {/* Active Question Card */}
          <QuestionCard
            question={currentQuestion}
            index={safeIndex}
            total={deck.length}
            answer={currentAnswer}
            onAnswerChange={handleAnswerChange}
            showValidation={isSubmitted}
            disabled={isSubmitted}
            progress={progress[currentQuestion.id]}
            autoFocusInput={isKeyboardActive && !isSubmitted}
          />

          {/* Immediate Feedback Panel */}
          {isSubmitted && (
            <FeedbackPanel
              question={currentQuestion}
              isCorrect={isCurrentCorrect}
              isMastered={Boolean(progress[currentQuestion.id]?.mastered)}
              currentStreak={currentStreak}
              onToggleMastered={() => onToggleMastered(currentQuestion.id)}
              onOpenLectureSection={onOpenLectureSection}
            />
          )}

          {/* Action & Navigation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-3.5 shadow-xs transition-colors duration-200 sm:p-4 dark:border-[#282836] dark:bg-[#15151D]">
            <button
              type="button"
              onClick={goPrev}
              disabled={safeIndex === 0}
              className="inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl border border-[#E7E0D4] bg-[#FAF7F2] px-4 py-2.5 text-sm font-semibold text-[#121216] transition-colors duration-200 hover:bg-[#F2ECE1] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#FAF7F2] dark:hover:bg-[#1E1E2B]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <div className="flex flex-1 sm:flex-initial items-center gap-2.5">
              {currentQuestion.type === 'identification' && !isSubmitted && (
                <button
                  type="button"
                  onClick={() => submitCurrentAnswer()}
                  disabled={!isAnswerProvided(currentAnswer)}
                  className="inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-4 sm:px-5 py-2.5 text-sm font-bold text-[#FFFFFF] shadow-xs transition-colors duration-200 hover:bg-[#C2410C] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#F97316] dark:text-[#0B0B0F] dark:hover:bg-[#FB923C]"
                >
                  <Check className="h-4 w-4" />
                  <span>Check Answer</span>
                </button>
              )}

              {safeIndex < deck.length - 1 ? (
                <button
                  type="button"
                  onClick={goNext}
                  className={`inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl px-4 sm:px-5 py-2.5 text-sm font-bold transition-colors duration-200 ${
                    isSubmitted
                      ? 'bg-[#EA580C] text-[#FFFFFF] shadow-xs hover:bg-[#C2410C] dark:bg-[#F97316] dark:text-[#0B0B0F] dark:hover:bg-[#FB923C]'
                      : 'border border-[#E7E0D4] bg-[#FAF7F2] text-[#121216] hover:bg-[#F2ECE1] dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#FAF7F2] dark:hover:bg-[#1E1E2B]'
                  }`}
                >
                  <span>Next</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRestartDeck}
                  className="inline-flex min-h-[44px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl bg-[#EA580C] px-4 sm:px-5 py-2.5 text-sm font-bold text-[#FFFFFF] shadow-xs transition-colors duration-200 hover:bg-[#C2410C] dark:bg-[#F97316] dark:text-[#0B0B0F] dark:hover:bg-[#FB923C]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Restart Deck</span>
                </button>
              )}
            </div>
          </div>

          {/* Keyboard Shortcuts Bar (Desktop / Tablet Only) */}
          <div className="hidden md:flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-xl border border-[#E7E0D4] bg-[#F2ECE1]/75 px-4 py-2.5 text-xs font-semibold tracking-[0.04em] text-[#52505B] transition-colors duration-200 dark:border-[#282836] dark:bg-[#07070A] dark:text-[#A09EAB]">
            <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.04em] text-[#121216] dark:text-[#FAF7F2]">
              <Keyboard className="h-3.5 w-3.5 text-[#7C3AED] dark:text-[#8B5CF6]" />
              Shortcuts:
            </span>
            <span>
              <kbd className="rounded border border-[#E7E0D4] bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-xs font-semibold tracking-[0.04em] tabular-nums text-[#121216] dark:border-[#282836] dark:bg-[#15151D] dark:text-[#FAF7F2]">
                1–4
              </kbd>{' '}
              Multiple Choice
            </span>
            <span>
              <kbd className="rounded border border-[#E7E0D4] bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-xs font-semibold tracking-[0.04em] text-[#121216] dark:border-[#282836] dark:bg-[#15151D] dark:text-[#FAF7F2]">
                T
              </kbd>{' '}
              /{' '}
              <kbd className="rounded border border-[#E7E0D4] bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-xs font-semibold tracking-[0.04em] text-[#121216] dark:border-[#282836] dark:bg-[#15151D] dark:text-[#FAF7F2]">
                F
              </kbd>{' '}
              True / False
            </span>
            <span>
              <kbd className="rounded border border-[#E7E0D4] bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-xs font-semibold tracking-[0.04em] text-[#121216] dark:border-[#282836] dark:bg-[#15151D] dark:text-[#FAF7F2]">
                Enter
              </kbd>{' '}
              Check / Next
            </span>
            <span>
              <kbd className="rounded border border-[#E7E0D4] bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-xs font-semibold tracking-[0.04em] text-[#121216] dark:border-[#282836] dark:bg-[#15151D] dark:text-[#FAF7F2]">
                ←
              </kbd>{' '}
              <kbd className="rounded border border-[#E7E0D4] bg-[#FFFFFF] px-1.5 py-0.5 font-mono text-xs font-semibold tracking-[0.04em] text-[#121216] dark:border-[#282836] dark:bg-[#15151D] dark:text-[#FAF7F2]">
                →
              </kbd>{' '}
              Navigate
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
