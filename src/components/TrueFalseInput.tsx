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
          'border-slate-200 bg-white hover:border-teal-400 hover:bg-slate-50/80 text-slate-800';
        let badgeClass = 'border-slate-300 bg-slate-100 text-slate-700';

        if (showValidation) {
          if (isCorrectChoice) {
            containerClass = 'border-emerald-500 bg-emerald-50/70 text-emerald-950 ring-1 ring-emerald-500';
            badgeClass = 'border-emerald-600 bg-emerald-600 text-white';
          } else if (isSelected && !isCorrectChoice) {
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
            key={String(choice.value)}
            type="button"
            role="radio"
            aria-checked={isSelected}
            disabled={disabled}
            onClick={() => onSelect(choice.value)}
            className={`flex items-center justify-between rounded-xl border px-4 py-4 text-left transition-all ${containerClass} ${
              disabled ? 'cursor-default' : ''
            }`}
          >
            <div className="flex items-center gap-3">
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-bold transition-colors ${badgeClass}`}
              >
                {choice.shortcut}
              </span>
              <span className="text-base font-bold">{choice.label}</span>
            </div>

            {showValidation && isCorrectChoice && (
              <Check className="h-5 w-5 text-emerald-600" aria-label="Correct answer" />
            )}
            {showValidation && isSelected && !isCorrectChoice && (
              <X className="h-5 w-5 text-rose-600" aria-label="Incorrect selection" />
            )}
          </button>
        );
      })}
    </div>
  );
}
