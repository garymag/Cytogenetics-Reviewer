import { AlertCircle, CheckCircle2, Flag } from 'lucide-react';
import { TOPICS_BY_ID } from '../data/topics';
import type { Question, QuestionProgress, UserAnswer } from '../types/quiz';
import { formatQuestionTypeLabel, isQuestionWeak } from '../utils/answerMatching';
import { IdentificationInput } from './IdentificationInput';
import { MultipleChoiceInput } from './MultipleChoiceInput';
import { RichText } from './RichText';
import { TrueFalseInput } from './TrueFalseInput';

interface QuestionCardProps {
  question: Question;
  index: number;
  total: number;
  answer: UserAnswer | undefined;
  onAnswerChange: (answer: UserAnswer) => void;
  showValidation: boolean;
  disabled: boolean;
  progress?: QuestionProgress;
  isFlagged?: boolean;
  onToggleFlag?: () => void;
  autoFocusInput?: boolean;
}

export function QuestionCard({
  question,
  index,
  total,
  answer,
  onAnswerChange,
  showValidation,
  disabled,
  progress,
  isFlagged,
  onToggleFlag,
  autoFocusInput = true,
}: QuestionCardProps) {
  const topic = TOPICS_BY_ID[question.topicId];
  const weak = isQuestionWeak(progress);

  return (
    <article className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-4 shadow-xs transition-colors duration-200 sm:p-7 dark:border-[#282836] dark:bg-[#15151D]">
      {/* Meta header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7E0D4]/70 pb-3 sm:pb-4 dark:border-[#282836]">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="rounded-lg bg-[#F2ECE1] px-2.5 py-1 text-xs font-semibold tracking-[0.04em] tabular-nums text-[#121216] dark:bg-[#07070A] dark:text-[#FAF7F2]">
            {index + 1} / {total}
          </span>
          <span
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-[0.04em] ${topic.badgeClass}`}
          >
            {topic.shortTitle}
          </span>
          <span className="rounded-lg border border-[#EC4899]/30 bg-[#EC4899]/10 px-2.5 py-1 text-xs font-semibold tracking-[0.04em] text-[#BE185D] dark:border-[#F472B6]/35 dark:bg-[#F472B6]/15 dark:text-[#F472B6]">
            {formatQuestionTypeLabel(question.type)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {progress?.mastered && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/50 bg-[#10B981]/10 px-2.5 py-1 text-xs font-semibold tracking-[0.04em] text-emerald-800 dark:border-[#10B981]/50 dark:bg-[#10B981]/15 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
              <span>Mastered</span>
            </span>
          )}
          {weak && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#EC4899]/50 bg-[#EC4899]/12 px-2.5 py-1 text-xs font-semibold tracking-[0.04em] text-[#BE185D] dark:border-[#F472B6]/50 dark:bg-[#F472B6]/15 dark:text-[#F472B6]">
              <AlertCircle className="h-3.5 w-3.5 text-[#EC4899] dark:text-[#F472B6]" />
              <span>Needs Review</span>
            </span>
          )}
          {onToggleFlag && (
            <button
              type="button"
              onClick={onToggleFlag}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-[0.04em] transition-colors duration-200 ${
                isFlagged
                  ? 'border-[#FACC15] bg-[#FACC15]/20 text-[#A16207] dark:border-[#FACC15]/60 dark:bg-[#FACC15]/15 dark:text-[#FACC15]'
                  : 'border-[#E7E0D4] bg-[#FFFFFF] text-[#52505B] hover:bg-[#FAF7F2] dark:border-[#282836] dark:bg-[#0B0B0F]/60 dark:text-[#A09EAB] dark:hover:bg-[#1E1E2B] dark:hover:text-[#FAF7F2]'
              }`}
            >
              <Flag
                className={`h-3.5 w-3.5 ${
                  isFlagged ? 'fill-[#FACC15]/40 text-[#A16207] dark:text-[#FACC15]' : ''
                }`}
              />
              <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Prompt */}
      <h3 className="mt-5 text-[1rem] font-semibold leading-[1.55] tracking-[-0.01em] text-[#121216] sm:text-[1.125rem] dark:text-[#FAF7F2]">
        <RichText text={question.prompt} />
      </h3>

      {/* Interactive input by question type */}
      <div className="mt-5">
        {question.type === 'mcq' && (
          <MultipleChoiceInput
            question={question}
            selectedIndex={answer?.type === 'mcq' ? answer.selectedIndex : undefined}
            onSelect={(selectedIndex) => onAnswerChange({ type: 'mcq', selectedIndex })}
            showValidation={showValidation}
            disabled={disabled}
          />
        )}

        {question.type === 'tf' && (
          <TrueFalseInput
            question={question}
            selectedValue={answer?.type === 'tf' ? answer.value : undefined}
            onSelect={(value) => onAnswerChange({ type: 'tf', value })}
            showValidation={showValidation}
            disabled={disabled}
          />
        )}

        {question.type === 'identification' && (
          <IdentificationInput
            question={question}
            text={answer?.type === 'identification' ? answer.text : ''}
            onChange={(text) => onAnswerChange({ type: 'identification', text })}
            showValidation={showValidation}
            disabled={disabled}
            autoFocus={autoFocusInput}
          />
        )}
      </div>
    </article>
  );
}
