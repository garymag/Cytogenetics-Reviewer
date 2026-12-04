import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  ExamHistoryEntry,
  PersistedQuizState,
  Question,
  QuestionProgress,
  QuestionType,
  TopicId,
} from '../types/quiz';
import { isQuestionWeak } from '../utils/answerMatching';
import { clearQuizState, DEFAULT_PERSISTED_STATE, loadQuizState, saveQuizState } from '../utils/storage';

function applyAnswerToProgress(
  existing: QuestionProgress | undefined,
  isCorrect: boolean,
  timestamp: number,
): QuestionProgress {
  const prev = existing ?? {
    attempts: 0,
    correctCount: 0,
    missedCount: 0,
    lastResult: null,
    mastered: false,
    lastAttemptedAt: 0,
  };

  return {
    attempts: prev.attempts + 1,
    correctCount: prev.correctCount + (isCorrect ? 1 : 0),
    missedCount: prev.missedCount + (isCorrect ? 0 : 1),
    lastResult: isCorrect ? 'correct' : 'incorrect',
    mastered: isCorrect,
    lastAttemptedAt: timestamp,
  };
}

export function useQuizStore(allQuestions: Question[]) {
  const [state, setState] = useState<PersistedQuizState>(() => loadQuizState());

  useEffect(() => {
    saveQuizState(state);
  }, [state]);

  const recordAnswer = useCallback((questionId: string, isCorrect: boolean) => {
    const now = Date.now();
    setState((prev) => {
      const nextStreak = isCorrect ? prev.currentStreak + 1 : 0;
      return {
        ...prev,
        progress: {
          ...prev.progress,
          [questionId]: applyAnswerToProgress(prev.progress[questionId], isCorrect, now),
        },
        currentStreak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
      };
    });
  }, []);

  const recordExamResult = useCallback(
    (entry: ExamHistoryEntry, perQuestionResults: Array<{ questionId: string; isCorrect: boolean }>) => {
      const now = Date.now();
      setState((prev) => {
        const nextProgress = { ...prev.progress };
        let nextStreak = prev.currentStreak;
        let nextBestStreak = prev.bestStreak;

        for (const item of perQuestionResults) {
          nextProgress[item.questionId] = applyAnswerToProgress(
            nextProgress[item.questionId],
            item.isCorrect,
            now,
          );
          nextStreak = item.isCorrect ? nextStreak + 1 : 0;
          if (nextStreak > nextBestStreak) {
            nextBestStreak = nextStreak;
          }
        }

        return {
          ...prev,
          progress: nextProgress,
          examHistory: [entry, ...prev.examHistory].slice(0, 30),
          currentStreak: nextStreak,
          bestStreak: nextBestStreak,
        };
      });
    },
    [],
  );

  const toggleTopicReviewed = useCallback((topicId: TopicId) => {
    setState((prev) => {
      const exists = prev.reviewedTopics.includes(topicId);
      return {
        ...prev,
        reviewedTopics: exists
          ? prev.reviewedTopics.filter((id) => id !== topicId)
          : [...prev.reviewedTopics, topicId],
      };
    });
  }, []);

  const toggleMastered = useCallback((questionId: string) => {
    setState((prev) => {
      const existing = prev.progress[questionId];
      const nextMastered = existing ? !existing.mastered : true;
      return {
        ...prev,
        progress: {
          ...prev.progress,
          [questionId]: {
            attempts: existing?.attempts ?? 0,
            correctCount: existing?.correctCount ?? 0,
            missedCount: existing?.missedCount ?? 0,
            lastResult: existing?.lastResult ?? null,
            mastered: nextMastered,
            lastAttemptedAt: existing?.lastAttemptedAt ?? Date.now(),
          },
        },
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    clearQuizState();
    setState(DEFAULT_PERSISTED_STATE);
  }, []);

  const stats = useMemo(() => {
    let masteredCount = 0;
    let totalAttempts = 0;
    let totalCorrect = 0;
    const weakQuestionIds: string[] = [];

    const byTopic: Record<
      TopicId,
      { total: number; mastered: number; weak: number; attempts: number; correct: number }
    > = {
      transcription: { total: 0, mastered: 0, weak: 0, attempts: 0, correct: 0 },
      translation: { total: 0, mastered: 0, weak: 0, attempts: 0, correct: 0 },
      'genetic-disorders': { total: 0, mastered: 0, weak: 0, attempts: 0, correct: 0 },
      'recombinant-dna': { total: 0, mastered: 0, weak: 0, attempts: 0, correct: 0 },
      'dna-technology': { total: 0, mastered: 0, weak: 0, attempts: 0, correct: 0 },
      'gene-therapy': { total: 0, mastered: 0, weak: 0, attempts: 0, correct: 0 },
    };

    const byType: Record<
      QuestionType,
      { total: number; mastered: number; weak: number; attempts: number; correct: number }
    > = {
      mcq: { total: 0, mastered: 0, weak: 0, attempts: 0, correct: 0 },
      tf: { total: 0, mastered: 0, weak: 0, attempts: 0, correct: 0 },
      identification: { total: 0, mastered: 0, weak: 0, attempts: 0, correct: 0 },
    };

    for (const q of allQuestions) {
      const p = state.progress[q.id];
      const weak = isQuestionWeak(p);

      byTopic[q.topicId].total += 1;
      byType[q.type].total += 1;

      if (p?.mastered) {
        masteredCount += 1;
        byTopic[q.topicId].mastered += 1;
        byType[q.type].mastered += 1;
      }

      if (weak) {
        weakQuestionIds.push(q.id);
        byTopic[q.topicId].weak += 1;
        byType[q.type].weak += 1;
      }

      if (p) {
        totalAttempts += p.attempts;
        totalCorrect += p.correctCount;
        byTopic[q.topicId].attempts += p.attempts;
        byTopic[q.topicId].correct += p.correctCount;
        byType[q.type].attempts += p.attempts;
        byType[q.type].correct += p.correctCount;
      }
    }

    const overallAccuracy =
      totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : null;

    return {
      totalQuestions: allQuestions.length,
      masteredCount,
      weakQuestionIds,
      weakCount: weakQuestionIds.length,
      totalAttempts,
      totalCorrect,
      overallAccuracy,
      byTopic,
      byType,
    };
  }, [allQuestions, state.progress]);

  return {
    state,
    stats,
    recordAnswer,
    recordExamResult,
    toggleMastered,
    toggleTopicReviewed,
    resetProgress,
  };
}
