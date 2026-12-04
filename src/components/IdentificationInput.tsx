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
    'border-[#E7E0D4] bg-[#F2ECE1]/70 text-[#121216] caret-[#7C3AED] placeholder:text-[#52505B]/70 focus:border-[#7C3AED] focus:bg-[#FFFFFF] focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-[#282836] dark:bg-[#07070A] dark:text-[#FAF7F2] dark:caret-[#8B5CF6] dark:placeholder:text-[#A09EAB]/70 dark:focus:border-[#8B5CF6] dark:focus:bg-[#0B0B0F] dark:focus:ring-[#8B5CF6]/30';
  if (showValidation) {
    borderClass = isCorrect
      ? 'border-[#10B981] bg-[#10B981]/10 text-emerald-950 ring-1 ring-[#10B981] dark:bg-[#10B981]/15 dark:text-emerald-100'
      : 'border-[#EF4444] bg-[#EF4444]/10 text-red-950 ring-1 ring-[#EF4444] dark:bg-[#EF4444]/15 dark:text-red-100';
  }

  return (
    <div className="space-y-3">
      <div>
        <label
          htmlFor={`id-input-${question.id}`}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.04em] text-[#52505B] dark:text-[#A09EAB]"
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
            className={`w-full rounded-xl border px-4 py-3 pr-10 font-mono text-[0.875rem] font-medium leading-[1.6] tracking-[0em] outline-none transition-colors duration-200 sm:text-[0.9375rem] ${borderClass} disabled:cursor-default`}
          />
          {showValidation && (
            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
              {isCorrect ? (
                <Check className="h-5 w-5 text-[#10B981]" aria-label="Correct answer" />
              ) : (
                <X className="h-5 w-5 text-[#EF4444]" aria-label="Incorrect answer" />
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
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.04em] text-[#7C3AED] transition-colors duration-200 hover:text-[#6D28D9] dark:text-[#C4B5FD] dark:hover:text-[#FAF7F2]"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
          </button>
          {showHint && (
            <span className="rounded-lg border border-[#FACC15]/60 bg-[#FACC15]/20 px-2.5 py-1 text-xs font-medium text-[#A16207] dark:border-[#FACC15]/40 dark:bg-[#FACC15]/15 dark:text-[#FACC15]">
              {question.hint}
            </span>
          )}
        </div>
      )}

      {/* Post-validation canonical answer & accepted aliases */}
      {showValidation && (
        <div className="rounded-xl border border-[#E7E0D4] bg-[#F2ECE1] px-3.5 py-2.5 text-sm dark:border-[#282836] dark:bg-[#07070A]">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-xs font-semibold uppercase tracking-[0.04em] text-[#52505B] dark:text-[#A09EAB]">
              Canonical Answer:
            </span>
            <code className="font-semibold text-[#121216] dark:text-[#FAF7F2]">
              {question.canonicalAnswer}
            </code>
          </div>
          {question.acceptedAnswers.length > 0 && (
            <p className="mt-1 text-xs font-medium text-[#52505B] dark:text-[#A09EAB]">
              Also accepted: {question.acceptedAnswers.join(' • ')}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
