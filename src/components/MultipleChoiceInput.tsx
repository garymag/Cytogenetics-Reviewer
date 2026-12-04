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
          'border-[#E7E0D4] bg-[#FFFFFF] text-[#121216] hover:border-[#7C3AED]/60 hover:bg-[#7C3AED]/[0.05] dark:border-[#282836] dark:bg-[#0B0B0F]/50 dark:text-[#FAF7F2] dark:hover:border-[#8B5CF6]/70 dark:hover:bg-[#8B5CF6]/10';
        let badgeClass =
          'border-[#E7E0D4] bg-[#F2ECE1] text-[#52505B] group-hover:border-[#7C3AED]/40 group-hover:text-[#7C3AED] dark:border-[#282836] dark:bg-[#15151D] dark:text-[#A09EAB] dark:group-hover:border-[#8B5CF6]/50 dark:group-hover:text-[#C4B5FD]';

        if (showValidation) {
          if (isCorrectOption) {
            containerClass =
              'border-[#10B981] bg-[#10B981]/10 text-emerald-950 ring-1 ring-[#10B981] dark:bg-[#10B981]/15 dark:text-emerald-100';
            badgeClass = 'border-[#10B981] bg-[#10B981] text-white';
          } else if (isSelected && !isCorrectOption) {
            containerClass =
              'border-[#EF4444] bg-[#EF4444]/10 text-red-950 ring-1 ring-[#EF4444] dark:bg-[#EF4444]/15 dark:text-red-100';
            badgeClass = 'border-[#EF4444] bg-[#EF4444] text-white';
          } else {
            containerClass =
              'border-[#E7E0D4] bg-[#FAF7F2]/70 text-[#52505B] dark:border-[#282836]/70 dark:bg-[#0B0B0F]/25 dark:text-[#A09EAB]';
            badgeClass =
              'border-[#E7E0D4] bg-[#F2ECE1] text-[#52505B] dark:border-[#282836] dark:bg-[#15151D] dark:text-[#A09EAB]';
          }
        } else if (isSelected) {
          containerClass =
            'border-[#7C3AED] bg-[rgba(124,58,237,0.10)] text-[#121216] ring-1 ring-[#7C3AED] dark:border-[#8B5CF6] dark:bg-[#8B5CF6]/15 dark:text-[#FAF7F2] dark:ring-[#8B5CF6]';
          badgeClass =
            'border-[#7C3AED] bg-[#7C3AED] text-white dark:border-[#8B5CF6] dark:bg-[#8B5CF6]';
        }

        return (
          <button
            key={index}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={disabled}
            onClick={() => onSelect(index)}
            className={`group flex w-full items-start gap-3.5 rounded-xl border p-3.5 text-left transition-all duration-200 sm:p-4 ${containerClass} ${
              disabled ? 'cursor-default' : ''
            }`}
          >
            <span
              className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold tracking-[0.04em] tabular-nums transition-colors duration-200 ${badgeClass}`}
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
              <X className="mt-1 h-5 w-5 shrink-0 text-[#EF4444]" aria-label="Incorrect selection" />
            )}
          </button>
        );
      })}
    </div>
  );
}
