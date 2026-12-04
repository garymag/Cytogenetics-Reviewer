import { BookmarkCheck, BookMarked, CheckCircle2, XCircle } from 'lucide-react';
import type { Question } from '../types/quiz';
import { formatCanonicalAnswer } from '../utils/answerMatching';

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
          ? 'border-emerald-200 bg-emerald-50/70'
          : 'border-rose-200 bg-rose-50/70'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {isCorrect ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
          ) : (
            <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
          )}
          <div>
            <p
              className={`text-sm font-bold ${
                isCorrect ? 'text-emerald-900' : 'text-rose-900'
              }`}
            >
              {isCorrect ? 'Correct!' : 'Not quite right'}
            </p>
            {!isCorrect && (
              <p className="text-xs font-semibold text-rose-800">
                Correct answer: <span className="underline decoration-rose-400">{formatCanonicalAnswer(question)}</span>
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleMastered}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
            isMastered
              ? 'border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-50'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          {isMastered ? (
            <>
              <BookmarkCheck className="h-3.5 w-3.5 text-emerald-600" />
              <span>Mastered</span>
            </>
          ) : (
            <>
              <BookMarked className="h-3.5 w-3.5 text-slate-500" />
              <span>Mark Mastered</span>
            </>
          )}
        </button>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-slate-800">{question.explanation}</p>

      <div className="mt-3 flex items-center gap-2 text-xs font-medium text-slate-500">
        <span className="rounded bg-white/80 px-2 py-0.5 text-slate-600 ring-1 ring-slate-200/80">
          Source: {question.reference}
        </span>
      </div>
    </div>
  );
}
