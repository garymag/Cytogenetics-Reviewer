import { Flag, CheckCircle2, AlertCircle } from 'lucide-react';
import { TOPICS_BY_ID } from '../data/topics';
import type { Question, QuestionProgress, UserAnswer } from '../types/quiz';
import { formatQuestionTypeLabel, isQuestionWeak } from '../utils/answerMatching';
import { IdentificationInput } from './IdentificationInput';
import { MultipleChoiceInput } from './MultipleChoiceInput';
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
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
      {/* Meta header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white">
            {index + 1} / {total}
          </span>
          <span
            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${topic.badgeClass}`}
          >
            {topic.shortTitle}
          </span>
          <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600">
            {formatQuestionTypeLabel(question.type)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {progress?.mastered && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Mastered</span>
            </span>
          )}
          {weak && (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>Needs Review</span>
            </span>
          )}
          {onToggleFlag && (
            <button
              type="button"
              onClick={onToggleFlag}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                isFlagged
                  ? 'border-amber-400 bg-amber-50 text-amber-800'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Flag className={`h-3.5 w-3.5 ${isFlagged ? 'fill-amber-500 text-amber-600' : ''}`} />
              <span>{isFlagged ? 'Flagged' : 'Flag'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Prompt */}
      <h3 className="mt-5 text-base font-semibold leading-relaxed text-slate-900 sm:text-lg">
        {question.prompt}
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
