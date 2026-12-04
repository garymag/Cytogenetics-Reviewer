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
    <article className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs transition-colors sm:p-7 dark:border-[#334155] dark:bg-[#1E293B]">
      {/* Meta header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-[#334155]/70">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold tracking-[0.04em] tabular-nums text-[#0F172A] dark:bg-[#0F172A]/80 dark:text-[#F8FAFC]">
            {index + 1} / {total}
          </span>
          <span
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-[0.04em] ${topic.badgeClass}`}
          >
            {topic.shortTitle}
          </span>
          <span className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold tracking-[0.04em] text-[#475569] dark:border-[#334155] dark:bg-[#0F172A]/50 dark:text-[#94A3B8]">
            {formatQuestionTypeLabel(question.type)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {progress?.mastered && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/50 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold tracking-[0.04em] text-emerald-800 dark:border-[#10B981]/50 dark:bg-emerald-500/15 dark:text-emerald-300">
              <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" />
              <span>Mastered</span>
            </span>
          )}
          {weak && (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#F43F5E]/50 bg-rose-500/10 px-2.5 py-1 text-xs font-semibold tracking-[0.04em] text-rose-800 dark:border-[#F43F5E]/50 dark:bg-rose-500/15 dark:text-rose-300">
              <AlertCircle className="h-3.5 w-3.5 text-[#F43F5E]" />
              <span>Needs Review</span>
            </span>
          )}
          {onToggleFlag && (
            <button
              type="button"
              onClick={onToggleFlag}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-[0.04em] transition ${
                isFlagged
                  ? 'border-[#F59E0B] bg-amber-500/10 text-amber-900 dark:border-[#FBBF24] dark:bg-amber-400/15 dark:text-[#FBBF24]'
                  : 'border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50 dark:border-[#334155] dark:bg-[#0F172A]/50 dark:text-[#94A3B8] dark:hover:bg-[#0F172A] dark:hover:text-[#F8FAFC]'
              }`}
            >
              <Flag
                className={`h-3.5 w-3.5 ${
                  isFlagged ? 'fill-[#F59E0B]/30 text-[#F59E0B] dark:fill-[#FBBF24]/30 dark:text-[#FBBF24]' : ''
                }`}
              />
              <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Prompt */}
      <h3 className="mt-5 text-[1rem] font-semibold leading-[1.55] tracking-[-0.01em] text-[#0F172A] sm:text-[1.125rem] dark:text-[#F8FAFC]">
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
