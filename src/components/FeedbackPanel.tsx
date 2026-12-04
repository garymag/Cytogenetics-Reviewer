import { BookmarkCheck, BookMarked, CheckCircle2, XCircle } from 'lucide-react';
import type { Question } from '../types/quiz';
import { formatCanonicalAnswer } from '../utils/answerMatching';
import { RichText } from './RichText';

interface FeedbackPanelProps {
  question: Question;
  isCorrect: boolean;
  isMastered: boolean;
  onToggleMastered: () => void;
}

export function FeedbackPanel({
  question,
  isCorrect,
  isMastered,
  onToggleMastered,
}: FeedbackPanelProps) {
  return (
    <div
      className={`animate-fade-slide rounded-2xl border p-4 sm:p-5 ${
        isCorrect
          ? 'border-[#10B981]/70 bg-emerald-500/10 dark:border-[#10B981]/60 dark:bg-emerald-500/15'
          : 'border-[#F43F5E]/70 bg-rose-500/10 dark:border-[#F43F5E]/60 dark:bg-rose-500/15'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {isCorrect ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#10B981]" />
          ) : (
            <XCircle className="h-5 w-5 shrink-0 text-[#F43F5E]" />
          )}
          <div>
            <p
              className={`text-sm font-bold ${
                isCorrect
                  ? 'text-emerald-900 dark:text-emerald-200'
                  : 'text-rose-900 dark:text-rose-200'
              }`}
            >
              {isCorrect ? 'Correct!' : 'Not quite right'}
            </p>
            {!isCorrect && (
              <p className="text-xs font-semibold tracking-[0.01em] text-rose-800 dark:text-rose-200">
                Correct answer:{' '}
                {question.type === 'identification' ? (
                  <code>{formatCanonicalAnswer(question)}</code>
                ) : (
                  <span className="underline decoration-[#F43F5E]">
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
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-[0.04em] transition ${
            isMastered
              ? 'border-[#10B981]/50 bg-white text-emerald-800 hover:bg-emerald-50 dark:border-[#10B981]/50 dark:bg-[#1E293B] dark:text-emerald-300 dark:hover:bg-emerald-500/10'
              : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-slate-50 dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#F8FAFC] dark:hover:bg-[#0F172A]'
          }`}
        >
          {isMastered ? (
            <>
              <BookmarkCheck className="h-3.5 w-3.5 text-[#10B981]" />
              <span>Mastered</span>
            </>
          ) : (
            <>
              <BookMarked className="h-3.5 w-3.5 text-[#475569] dark:text-[#94A3B8]" />
              <span>Mark Mastered</span>
            </>
          )}
        </button>
      </div>

      <p className="mt-3 max-w-[65ch] text-[0.9375rem] font-normal leading-[1.65] tracking-[0.005em] text-[#0F172A] dark:text-[#F8FAFC]">
        <RichText text={question.explanation} />
      </p>

      <div className="mt-3 flex items-center gap-2 text-xs font-semibold tracking-[0.04em]">
        <span className="rounded border border-[#E2E8F0] bg-white/90 px-2 py-0.5 text-[#475569] dark:border-[#334155] dark:bg-[#1E293B]/90 dark:text-[#94A3B8]">
          Source: {question.reference}
        </span>
      </div>
    </div>
  );
}
