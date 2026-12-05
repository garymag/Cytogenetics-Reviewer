import {
  ArrowRight,
  BookmarkCheck,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Flame,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { getLectureConnection, type LectureJumpPayload } from '../data/questionLectureMap';
import type { Question } from '../types/quiz';
import { formatCanonicalAnswer } from '../utils/answerMatching';
import { RichText } from './RichText';

interface FeedbackPanelProps {
  question: Question;
  isCorrect: boolean;
  isMastered: boolean;
  currentStreak?: number;
  onToggleMastered: () => void;
  onOpenLectureSection?: (target: LectureJumpPayload) => void;
}

export function FeedbackPanel({
  question,
  isCorrect,
  isMastered,
  currentStreak = 0,
  onToggleMastered,
  onOpenLectureSection,
}: FeedbackPanelProps) {
  const connection = getLectureConnection(question);

  return (
    <div
      className={`animate-fade-slide rounded-2xl border p-3.5 transition-colors duration-200 sm:p-5 space-y-3.5 ${
        isCorrect
          ? 'border-[#10B981]/70 bg-[#10B981]/10 dark:border-[#10B981]/60 dark:bg-[#10B981]/15'
          : 'border-[#EF4444]/70 bg-[#EF4444]/10 dark:border-[#EF4444]/60 dark:bg-[#EF4444]/15'
      }`}
    >
      {/* Top Result & Mastered Toggle */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-2.5">
          {isCorrect ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]" />
          ) : (
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#EF4444]" />
          )}
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p
                className={`text-sm font-bold ${
                  isCorrect
                    ? 'text-emerald-900 dark:text-emerald-200'
                    : 'text-red-900 dark:text-red-200'
                }`}
              >
                {isCorrect ? 'Correct!' : 'Not quite right'}
              </p>

              {isCorrect && currentStreak > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#FACC15]/70 bg-[#FACC15]/25 px-2 py-0.5 text-xs font-semibold tracking-[0.04em] tabular-nums text-[#A16207] dark:border-[#FACC15]/50 dark:bg-[#FACC15]/15 dark:text-[#FACC15]">
                  <Flame className="h-3 w-3" />
                  <span>+1 Streak ({currentStreak})</span>
                </span>
              )}

              {!isCorrect && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#EC4899]/45 bg-[#EC4899]/12 px-2 py-0.5 text-xs font-semibold tracking-[0.04em] text-[#BE185D] dark:border-[#F472B6]/45 dark:bg-[#F472B6]/15 dark:text-[#F472B6]">
                  <Sparkles className="h-3 w-3" />
                  <span>Tagged: Needs Review</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleMastered}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-[0.04em] transition-colors duration-200 ${
            isMastered
              ? 'border-[#10B981]/50 bg-[#FFFFFF] text-emerald-800 hover:bg-emerald-50 dark:border-[#10B981]/50 dark:bg-[#15151D] dark:text-emerald-300 dark:hover:bg-[#10B981]/10'
              : 'border-[#E7E0D4] bg-[#FFFFFF] text-[#121216] hover:bg-[#FAF7F2] dark:border-[#282836] dark:bg-[#15151D] dark:text-[#FAF7F2] dark:hover:bg-[#1E1E2B]'
          }`}
        >
          {isMastered ? (
            <>
              <BookmarkCheck className="h-3.5 w-3.5 text-[#10B981]" />
              <span>Mastered</span>
            </>
          ) : (
            <>
              <BookMarked className="h-3.5 w-3.5 text-[#52505B] dark:text-[#A09EAB]" />
              <span>Mark Mastered</span>
            </>
          )}
        </button>
      </div>

      {/* Clear Canonical Correct Answer Callout Strip */}
      {!isCorrect && (
        <div className="rounded-xl border border-[#EF4444]/35 bg-[#FFFFFF]/90 px-3.5 py-2.5 dark:border-[#EF4444]/40 dark:bg-[#15151D]/90">
          <span className="text-xs font-bold uppercase tracking-wider text-red-700 dark:text-red-300">
            Correct Answer:{' '}
          </span>
          {question.type === 'identification' ? (
            <code className="ml-1 font-mono text-sm font-semibold text-[#121216] dark:text-[#FAF7F2]">
              {formatCanonicalAnswer(question)}
            </code>
          ) : (
            <span className="text-sm font-semibold text-[#121216] underline decoration-[#EF4444] underline-offset-2 dark:text-[#FAF7F2]">
              {formatCanonicalAnswer(question)}
            </span>
          )}
        </div>
      )}

      {/* Structured Explanation Card */}
      <div className="rounded-xl border border-[#E7E0D4] bg-[#FFFFFF]/95 p-4 space-y-2 dark:border-[#282836] dark:bg-[#15151D]/95">
        <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#52505B] dark:text-[#A09EAB]">
          Why this is the answer
        </p>
        <p className="max-w-[65ch] text-[0.9375rem] sm:text-[1rem] font-normal leading-[1.72] text-[#1F1F26] dark:text-[#EFECE6]">
          <RichText text={question.explanation} mode="highlighter" />
        </p>
      </div>

      {/* Connected Lecture Section Card + Deep-Link Action */}
      <div className="rounded-xl border border-[#7C3AED]/30 bg-[#FFFFFF]/90 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 dark:border-[#8B5CF6]/35 dark:bg-[#15151D]/95">
        <div className="min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md bg-[#7C3AED]/10 px-2 py-0.5 text-[0.6875rem] font-bold uppercase tracking-wider text-[#6D28D9] dark:bg-[#8B5CF6]/20 dark:text-[#DDD6FE]">
              <BookOpen className="h-3 w-3" />
              <span>Connected Lecture Section</span>
            </span>
            <span className="rounded border border-[#E7E0D4] bg-[#FAF7F2] px-2 py-0.5 text-[0.6875rem] font-semibold text-[#52505B] dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#A09EAB]">
              Source: {question.reference}
            </span>
          </div>

          <p className="text-[0.9375rem] font-semibold text-[#121216] dark:text-[#FAF7F2]">
            {connection.topicTitle}{' '}
            <span className="text-[#7C3AED] dark:text-[#A78BFA]" aria-hidden="true">
              ›
            </span>{' '}
            Section {connection.sectionNumber}: {connection.sectionTitle}
          </p>

          <div className="flex flex-wrap items-center gap-1.5 text-[0.8125rem] text-[#52505B] dark:text-[#A09EAB]">
            <span className="inline-flex items-center rounded bg-[#FACC15]/30 px-1.5 py-0.5 text-[0.6875rem] font-bold uppercase tracking-wider text-[#854D0E] dark:bg-[#FACC15]/20 dark:text-[#FACC15]">
              {connection.partKindLabel}
            </span>
            <span className="font-semibold text-[#121216] dark:text-[#FAF7F2]">
              {connection.partLabel}
            </span>
          </div>

          {connection.keyExcerpt && (
            <p className="max-w-[65ch] line-clamp-2 text-[0.8125rem] leading-[1.55] text-[#52505B] dark:text-[#A09EAB]">
              <RichText text={connection.keyExcerpt} mode="highlighter" />
            </p>
          )}
        </div>

        {onOpenLectureSection && (
          <button
            type="button"
            onClick={() =>
              onOpenLectureSection({
                topicId: connection.topicId,
                sectionId: connection.sectionId,
                elementId: connection.elementId,
                partKindLabel: connection.partKindLabel,
                partLabel: connection.partLabel,
                focusHint: connection.focusHint,
              })
            }
            className="w-full sm:w-auto min-h-[44px] sm:min-h-0 shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-[0.8125rem] font-semibold text-white shadow-xs transition-colors hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#8B5CF6]"
          >
            <span>Jump to {connection.partKindLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
