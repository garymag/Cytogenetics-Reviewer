import { BookmarkCheck, BookMarked, CheckCircle2, Flame, Sparkles, XCircle } from 'lucide-react';
import type { Question } from '../types/quiz';
import { formatCanonicalAnswer } from '../utils/answerMatching';
import { RichText } from './RichText';

interface FeedbackPanelProps {
  question: Question;
  isCorrect: boolean;
  isMastered: boolean;
  currentStreak?: number;
  onToggleMastered: () => void;
}

export function FeedbackPanel({
  question,
  isCorrect,
  isMastered,
  currentStreak = 0,
  onToggleMastered,
}: FeedbackPanelProps) {
  return (
    <div
      className={`animate-fade-slide rounded-2xl border p-4 transition-colors duration-200 sm:p-5 ${
        isCorrect
          ? 'border-[#10B981]/70 bg-[#10B981]/10 dark:border-[#10B981]/60 dark:bg-[#10B981]/15'
          : 'border-[#EF4444]/70 bg-[#EF4444]/10 dark:border-[#EF4444]/60 dark:bg-[#EF4444]/15'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          {isCorrect ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]" />
          ) : (
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#EF4444]" />
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p
                className={`text-sm font-bold ${
                  isCorrect
                    ? 'text-emerald-900 dark:text-emerald-200'
                    : 'text-red-900 dark:text-red-200'
                }`}
              >
                {isCorrect ? 'Correct!' : 'Not quite right'}
              </p>

              {isCorrect && currentStreak > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#FACC15]/70 bg-[#FACC15]/25 px-2 py-0.5 text-xs font-semibold tracking-[0.04em] tabular-nums text-[#A16207] dark:border-[#FACC15]/50 dark:bg-[#FACC15]/15 dark:text-[#FACC15]">
                  <Flame className="h-3 w-3" />
                  <span>+1 Streak ({currentStreak})</span>
                </span>
              )}

              {!isCorrect && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#EC4899]/45 bg-[#EC4899]/12 px-2 py-0.5 text-xs font-semibold tracking-[0.04em] text-[#BE185D] dark:border-[#F472B6]/45 dark:bg-[#F472B6]/15 dark:text-[#F472B6]">
                  <Sparkles className="h-3 w-3" />
                  <span>Tagged: Needs Review</span>
                </span>
              )}
            </div>

            {!isCorrect && (
              <p className="mt-0.5 text-xs font-semibold tracking-[0.01em] text-red-800 dark:text-red-200">
                Correct answer:{' '}
                {question.type === 'identification' ? (
                  <code>{formatCanonicalAnswer(question)}</code>
                ) : (
                  <span className="underline decoration-[#EF4444]">
                    {formatCanonicalAnswer(question)}
                  </span>
                )}
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleMastered}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-[0.04em] transition-colors duration-200 ${
            isMastered
              ? 'border-[#10B981]/50 bg-[#FFFFFF] text-emerald-800 hover:bg-emerald-50 dark:border-[#10B981]/50 dark:bg-[#15151D] dark:text-emerald-300 dark:hover:bg-[#10B981]/10'
              : 'border-[#E7E0D4] bg-[#FFFFFF] text-[#121216] hover:bg-[#FAF7F2] dark:border-[#282836] dark:bg-[#15151D] dark:text-[#FAF7F2] dark:hover:bg-[#1E1E2B]'
          }`}
        >
          {isMastered ? (
            <>
              <BookmarkCheck className="h-3.5 w-3.5 text-[#10B981]" />
              <span>Mastered</span>
            </>
          ) : (
            <>
              <BookMarked className="h-3.5 w-3.5 text-[#52505B] dark:text-[#A09EAB]" />
              <span>Mark Mastered</span>
            </>
          )}
        </button>
      </div>

      <p className="mt-3 max-w-[65ch] text-[0.9375rem] font-normal leading-[1.65] tracking-[0.005em] text-[#52505B] dark:text-[#A09EAB]">
        <RichText text={question.explanation} />
      </p>

      <div className="mt-3 flex items-center gap-2 text-xs font-semibold tracking-[0.04em]">
        <span className="rounded border border-[#E7E0D4] bg-[#FFFFFF]/90 px-2 py-0.5 text-[#52505B] dark:border-[#282836] dark:bg-[#15151D]/90 dark:text-[#A09EAB]">
          Source: {question.reference}
        </span>
      </div>
    </div>
  );
}
