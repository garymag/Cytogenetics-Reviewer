import type { Question, QuestionProgress, QuestionType, UserAnswer } from '../types/quiz';

/**
 * Normalizes a typed identification answer for comparison.
 * - Trims leading/trailing whitespace
 * - Normalizes prime/apostrophe variants (′, ’, `) to ASCII '
 * - Normalizes en/em dashes (–, —) to ASCII -
 * - Collapses repeated internal spaces
 * - Removes spaces around commas and hyphens (e.g. "45, X" -> "45,X", "5' - AUG" -> "5'-AUG")
 * - Lowercases unless caseSensitive is true
 */
export function normalizeAnswer(input: string, caseSensitive = false): string {
  let normalized = input
    .trim()
    .replace(/[′’`]/g, "'")
    .replace(/[–—]/g, '-')
    .replace(/\s+/g, ' ')
    .replace(/\s*,\s*/g, ',')
    .replace(/\s*-\s*/g, '-');

  if (!caseSensitive) {
    normalized = normalized.toLowerCase();
  }

  return normalized;
}

/**
 * Checks whether a user's answer matches the correct answer for any question type.
 */
export function checkAnswer(question: Question, answer: UserAnswer | undefined): boolean {
  if (!answer || answer.type !== question.type) {
    return false;
  }

  switch (question.type) {
    case 'mcq':
      return answer.type === 'mcq' && answer.selectedIndex === question.correctIndex;

    case 'tf':
      return answer.type === 'tf' && answer.value === question.correctAnswer;

    case 'identification': {
      if (answer.type !== 'identification') return false;
      const rawInput = answer.text.trim();
      if (!rawInput) return false;

      const caseSensitive = Boolean(question.caseSensitive);
      const userNorm = normalizeAnswer(rawInput, caseSensitive);
      const userCompact = userNorm.replace(/\s+/g, '');

      const candidates = [question.canonicalAnswer, ...question.acceptedAnswers];
      return candidates.some((candidate) => {
        const candNorm = normalizeAnswer(candidate, caseSensitive);
        if (userNorm === candNorm) return true;
        // Allow compact space-free match for multi-codon or karyotype entries (e.g. "5'-AUGCCUGAAUGA-3'")
        const candCompact = candNorm.replace(/\s+/g, '');
        return candCompact.length > 0 && userCompact === candCompact;
      });
    }
  }
}

export function isAnswerProvided(answer: UserAnswer | undefined): boolean {
  if (!answer) return false;
  switch (answer.type) {
    case 'mcq':
      return answer.selectedIndex >= 0 && answer.selectedIndex <= 3;
    case 'tf':
      return typeof answer.value === 'boolean';
    case 'identification':
      return answer.text.trim().length > 0;
  }
}

export function formatUserAnswer(question: Question, answer: UserAnswer | undefined): string {
  if (!answer || !isAnswerProvided(answer)) {
    return 'No answer';
  }

  if (question.type === 'mcq' && answer.type === 'mcq') {
    const label = String.fromCharCode(65 + answer.selectedIndex);
    const text = question.options[answer.selectedIndex] ?? '';
    return `${label}. ${text}`;
  }

  if (question.type === 'tf' && answer.type === 'tf') {
    return answer.value ? 'True' : 'False';
  }

  if (question.type === 'identification' && answer.type === 'identification') {
    return answer.text.trim();
  }

  return 'No answer';
}

export function formatCanonicalAnswer(question: Question): string {
  switch (question.type) {
    case 'mcq': {
      const label = String.fromCharCode(65 + question.correctIndex);
      return `${label}. ${question.options[question.correctIndex]}`;
    }
    case 'tf':
      return question.correctAnswer ? 'True' : 'False';
    case 'identification':
      return question.canonicalAnswer;
  }
}

export function formatQuestionTypeLabel(type: QuestionType): string {
  switch (type) {
    case 'mcq':
      return 'Multiple Choice';
    case 'tf':
      return 'True or False';
    case 'identification':
      return 'Identification';
  }
}

export function isQuestionWeak(progress: QuestionProgress | undefined): boolean {
  if (!progress) return false;
  return progress.lastResult === 'incorrect' || (progress.missedCount > 0 && !progress.mastered);
}

export function formatDuration(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
