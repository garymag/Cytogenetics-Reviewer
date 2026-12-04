import { useEffect, useRef, useState } from 'react';
import { Check, HelpCircle, X } from 'lucide-react';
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
    'border-[#E2E8F0] bg-white text-[#0F172A] placeholder:text-[#475569]/60 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 dark:border-[#334155] dark:bg-[#0F172A]/60 dark:text-[#F8FAFC] dark:placeholder:text-[#94A3B8]/70 dark:focus:border-[#6366F1] dark:focus:ring-[#6366F1]/25';
  if (showValidation) {
    borderClass = isCorrect
      ? 'border-[#10B981] bg-emerald-500/10 text-emerald-950 ring-1 ring-[#10B981] dark:bg-emerald-500/15 dark:text-emerald-100'
      : 'border-[#F43F5E] bg-rose-500/10 text-rose-950 ring-1 ring-[#F43F5E] dark:bg-rose-500/15 dark:text-rose-100';
  }

  return (
    <div className="space-y-3">
      <div>
        <label
          htmlFor={`id-input-${question.id}`}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.04em] text-[#475569] dark:text-[#94A3B8]"
        >
          Your Answer (case-insensitive, whitespace trimmed)
        </label>
        <div className="relative">
          <input
            ref={inputRef}
            id={`id-input-${question.id}`}
            type="text"
            value={text}
            disabled={disabled}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Type the exact term, symbol, or value..."
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className={`w-full rounded-xl border px-4 py-3 pr-10 font-mono text-[0.875rem] font-medium leading-[1.6] tracking-[0em] outline-none transition sm:text-[0.9375rem] ${borderClass} disabled:cursor-default`}
          />
          {showValidation && (
            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
              {isCorrect ? (
                <Check className="h-5 w-5 text-[#10B981]" aria-label="Correct answer" />
              ) : (
                <X className="h-5 w-5 text-[#F43F5E]" aria-label="Incorrect answer" />
              )}
            </span>
          )}
        </div>
      </div>

      {/* Hint toggle */}
      {question.hint && !showValidation && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] transition hover:text-[#4338CA] dark:text-indigo-300 dark:hover:text-indigo-200"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
          </button>
          {showHint && (
            <span className="rounded-lg border border-[#F59E0B]/35 bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-900 dark:border-[#FBBF24]/35 dark:bg-amber-400/15 dark:text-amber-200">
              {question.hint}
            </span>
          )}
        </div>
      )}

      {/* Post-validation canonical answer & accepted aliases */}
      {showValidation && (
        <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm dark:border-[#334155] dark:bg-[#0F172A]/60">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-xs font-semibold uppercase tracking-[0.04em] text-[#475569] dark:text-[#94A3B8]">
              Canonical Answer:
            </span>
            <code className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              {question.canonicalAnswer}
            </code>
          </div>
          {question.acceptedAnswers.length > 0 && (
            <p className="mt-1 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
              Also accepted: {question.acceptedAnswers.join(' • ')}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
