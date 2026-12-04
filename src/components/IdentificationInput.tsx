import { useEffect, useRef, useState } from 'react';
import { HelpCircle } from 'lucide-react';
import type { IdentificationQuestion } from '../types/quiz';
import { checkAnswer } from '../utils/answerMatching';

interface IdentificationInputProps {
  question: IdentificationQuestion;
  text: string;
  onChange: (text: string) => void;
  showValidation: boolean;
  disabled: boolean;
  autoFocus?: boolean;
}

export function IdentificationInput({
  question,
  text,
  onChange,
  showValidation,
  disabled,
  autoFocus = true,
}: IdentificationInputProps) {
  const [showHint, setShowHint] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setShowHint(false);
    if (autoFocus && !disabled) {
      inputRef.current?.focus();
    }
  }, [question.id, autoFocus, disabled]);

  const isCorrect =
    showValidation && checkAnswer(question, { type: 'identification', text });

  let borderClass =
    'border-slate-300 bg-white text-slate-900 focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20';
  if (showValidation) {
    borderClass = isCorrect
      ? 'border-emerald-500 bg-emerald-50/50 text-emerald-950'
      : 'border-rose-400 bg-rose-50/50 text-rose-950';
  }

  return (
    <div className="space-y-3">
      <div>
        <label
          htmlFor={`id-input-${question.id}`}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500"
        >
          Your Answer (case-insensitive, whitespace trimmed)
        </label>
        <input
          ref={inputRef}
          id={`id-input-${question.id}`}
          type="text"
          value={text}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Type the exact term, symbol, or value..."
          autoComplete="off"
          spellCheck={false}
          className={`w-full rounded-xl border px-4 py-3 text-base font-medium outline-none transition ${borderClass} disabled:cursor-default`}
        />
      </div>

      {/* Hint toggle */}
      {question.hint && !showValidation && (
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-900"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
          </button>
          {showHint && (
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
              {question.hint}
            </span>
          )}
        </div>
      )}

      {/* Post-validation canonical answer & accepted aliases */}
      {showValidation && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Canonical Answer:
            </span>
            <span className="font-bold text-slate-900">{question.canonicalAnswer}</span>
          </div>
          {question.acceptedAnswers.length > 0 && (
            <p className="mt-1 text-xs text-slate-500">
              Also accepted: {question.acceptedAnswers.join(' • ')}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
