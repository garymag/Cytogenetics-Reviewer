import { Check, X } from 'lucide-react';
import type { TrueFalseQuestion } from '../types/quiz';

interface TrueFalseInputProps {
  question: TrueFalseQuestion;
  selectedValue: boolean | undefined;
  onSelect: (value: boolean) => void;
  showValidation: boolean;
  disabled: boolean;
}

export function TrueFalseInput({
  question,
  selectedValue,
  onSelect,
  showValidation,
  disabled,
}: TrueFalseInputProps) {
  const choices: Array<{ value: boolean; label: string; shortcut: string }> = [
    { value: true, label: 'True', shortcut: 'T' },
    { value: false, label: 'False', shortcut: 'F' },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" aria-label="True or False">
      {choices.map((choice) => {
        const isSelected = selectedValue === choice.value;
        const isCorrectChoice = choice.value === question.correctAnswer;

        let containerClass =
          'border-[#E7E0D4] bg-[#FFFFFF] text-[#121216] hover:border-[#7C3AED]/60 hover:bg-[#7C3AED]/[0.05] dark:border-[#282836] dark:bg-[#0B0B0F]/50 dark:text-[#FAF7F2] dark:hover:border-[#8B5CF6]/70 dark:hover:bg-[#8B5CF6]/10';
        let badgeClass =
          'border-[#E7E0D4] bg-[#F2ECE1] text-[#52505B] group-hover:border-[#7C3AED]/40 group-hover:text-[#7C3AED] dark:border-[#282836] dark:bg-[#15151D] dark:text-[#A09EAB] dark:group-hover:border-[#8B5CF6]/50 dark:group-hover:text-[#C4B5FD]';

        if (showValidation) {
          if (isCorrectChoice) {
            containerClass =
              'border-[#10B981] bg-[#10B981]/10 text-emerald-950 ring-1 ring-[#10B981] dark:bg-[#10B981]/15 dark:text-emerald-100';
            badgeClass = 'border-[#10B981] bg-[#10B981] text-white';
          } else if (isSelected && !isCorrectChoice) {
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
            key={String(choice.value)}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={disabled}
            onClick={() => onSelect(choice.value)}
            className={`group flex items-center justify-between rounded-xl border px-4 py-4 text-left transition-all duration-200 ${containerClass} ${
              disabled ? 'cursor-default' : ''
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-lg border font-mono text-xs font-semibold tracking-[0.04em] transition-colors duration-200 ${badgeClass}`}
              >
                {choice.shortcut}
              </span>
              <span className="text-[0.9375rem] font-medium leading-[1.5] tracking-[0em]">
                {choice.label}
              </span>
            </div>

            {showValidation && isCorrectChoice && (
              <Check className="h-5 w-5 text-[#10B981]" aria-label="Correct answer" />
            )}
            {showValidation && isSelected && !isCorrectChoice && (
              <X className="h-5 w-5 text-[#EF4444]" aria-label="Incorrect selection" />
            )}
          </button>
        );
      })}
    </div>
  );
}
