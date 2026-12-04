import { Check, X } from 'lucide-react';
import type { McqQuestion } from '../types/quiz';
import { RichText } from './RichText';

interface MultipleChoiceInputProps {
  question: McqQuestion;
  selectedIndex: number | undefined;
  onSelect: (index: 0 | 1 | 2 | 3) => void;
  showValidation: boolean;
  disabled: boolean;
}

export function MultipleChoiceInput({
  question,
  selectedIndex,
  onSelect,
  showValidation,
  disabled,
}: MultipleChoiceInputProps) {
  return (
    <div className="space-y-2.5" role="radiogroup" aria-label="Multiple choice options">
      {question.options.map((option, idx) => {
        const index = idx as 0 | 1 | 2 | 3;
        const isSelected = selectedIndex === index;
        const isCorrectOption = index === question.correctIndex;
        const letter = String.fromCharCode(65 + index);

        let containerClass =
          'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#4F46E5]/60 hover:bg-indigo-50/40 dark:border-[#334155] dark:bg-[#0F172A]/40 dark:text-[#F8FAFC] dark:hover:border-[#6366F1]/70 dark:hover:bg-indigo-500/10';
        let badgeClass =
          'border-[#E2E8F0] bg-slate-100 text-[#475569] group-hover:border-[#4F46E5]/40 group-hover:text-[#4F46E5] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#94A3B8] dark:group-hover:border-[#6366F1]/50 dark:group-hover:text-indigo-300';

        if (showValidation) {
          if (isCorrectOption) {
            containerClass =
              'border-[#10B981] bg-emerald-500/10 text-emerald-950 ring-1 ring-[#10B981] dark:bg-emerald-500/15 dark:text-emerald-100';
            badgeClass = 'border-[#10B981] bg-[#10B981] text-white';
          } else if (isSelected && !isCorrectOption) {
            containerClass =
              'border-[#F43F5E] bg-rose-500/10 text-rose-950 ring-1 ring-[#F43F5E] dark:bg-rose-500/15 dark:text-rose-100';
            badgeClass = 'border-[#F43F5E] bg-[#F43F5E] text-white';
          } else {
            containerClass =
              'border-[#E2E8F0] bg-[#F8FAFC]/70 text-[#475569] dark:border-[#334155]/70 dark:bg-[#0F172A]/25 dark:text-[#94A3B8]';
            badgeClass =
              'border-[#E2E8F0] bg-slate-100 text-[#475569] dark:border-[#334155] dark:bg-[#1E293B] dark:text-[#94A3B8]';
          }
        } else if (isSelected) {
          containerClass =
            'border-[#4F46E5] bg-indigo-50/70 text-[#0F172A] ring-1 ring-[#4F46E5] dark:border-[#6366F1] dark:bg-indigo-500/15 dark:text-[#F8FAFC] dark:ring-[#6366F1]';
          badgeClass =
            'border-[#4F46E5] bg-[#4F46E5] text-white dark:border-[#6366F1] dark:bg-[#6366F1]';
        }

        return (
          <button
            key={index}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={disabled}
            onClick={() => onSelect(index)}
            className={`group flex w-full items-start gap-3.5 rounded-xl border p-3.5 text-left transition-all sm:p-4 ${containerClass} ${
              disabled ? 'cursor-default' : ''
            }`}
          >
            <span
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold tracking-[0.04em] tabular-nums transition-colors ${badgeClass}`}
            >
              {index + 1}
            </span>

            <div className="flex-1 text-[0.9375rem] font-medium leading-[1.5] tracking-[0em]">
              <span className="mr-1.5 font-semibold opacity-70">{letter}.</span>
              <span>
                <RichText text={option} />
              </span>
            </div>

            {showValidation && isCorrectOption && (
              <Check className="mt-1 h-5 w-5 shrink-0 text-[#10B981]" aria-label="Correct option" />
            )}
            {showValidation && isSelected && !isCorrectOption && (
              <X className="mt-1 h-5 w-5 shrink-0 text-[#F43F5E]" aria-label="Incorrect selection" />
            )}
          </button>
        );
      })}
    </div>
  );
}
