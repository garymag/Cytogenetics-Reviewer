import { Check, X } from 'lucide-react';
import type { McqQuestion } from '../types/quiz';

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
          'border-slate-200 bg-white hover:border-teal-400 hover:bg-slate-50/80 text-slate-800';
        let badgeClass = 'border-slate-300 bg-slate-100 text-slate-700';

        if (showValidation) {
          if (isCorrectOption) {
            containerClass = 'border-emerald-500 bg-emerald-50/70 text-emerald-950 ring-1 ring-emerald-500';
            badgeClass = 'border-emerald-600 bg-emerald-600 text-white';
          } else if (isSelected && !isCorrectOption) {
            containerClass = 'border-rose-400 bg-rose-50/80 text-rose-950 ring-1 ring-rose-400';
            badgeClass = 'border-rose-600 bg-rose-600 text-white';
          } else {
            containerClass = 'border-slate-200 bg-slate-50/50 text-slate-500';
            badgeClass = 'border-slate-200 bg-slate-100 text-slate-400';
          }
        } else if (isSelected) {
          containerClass = 'border-teal-700 bg-teal-50/70 text-teal-950 ring-1 ring-teal-700';
          badgeClass = 'border-teal-700 bg-teal-700 text-white';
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
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold transition-colors ${badgeClass}`}
            >
              {index + 1}
            </span>

            <div className="flex-1 text-sm font-medium leading-relaxed sm:text-[15px]">
              <span className="mr-1.5 font-bold opacity-60">{letter}.</span>
              <span>{option}</span>
            </div>

            {showValidation && isCorrectOption && (
              <Check className="mt-1 h-5 w-5 shrink-0 text-emerald-600" aria-label="Correct option" />
            )}
            {showValidation && isSelected && !isCorrectOption && (
              <X className="mt-1 h-5 w-5 shrink-0 text-rose-600" aria-label="Incorrect selection" />
            )}
          </button>
        );
      })}
    </div>
  );
}
