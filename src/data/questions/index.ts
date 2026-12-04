import type { Question, QuestionProgress, QuestionType, StatusFilter, TopicId } from '../../types/quiz';
import { isQuestionWeak } from '../../utils/answerMatching';
import { DNA_TECHNOLOGY_QUESTIONS } from './dnaTechnology';
import { GENE_THERAPY_QUESTIONS } from './geneTherapy';
import { GENETIC_DISORDERS_QUESTIONS } from './geneticDisorders';
import { RECOMBINANT_DNA_QUESTIONS } from './recombinantDna';
import { TRANSCRIPTION_QUESTIONS } from './transcription';
import { TRANSLATION_QUESTIONS } from './translation';

export const ALL_QUESTIONS: Question[] = [
  ...TRANSCRIPTION_QUESTIONS,
  ...TRANSLATION_QUESTIONS,
  ...GENETIC_DISORDERS_QUESTIONS,
  ...RECOMBINANT_DNA_QUESTIONS,
  ...DNA_TECHNOLOGY_QUESTIONS,
  ...GENE_THERAPY_QUESTIONS,
];

export const QUESTIONS_BY_ID: Record<string, Question> = ALL_QUESTIONS.reduce(
  (acc, question) => {
    acc[question.id] = question;
    return acc;
  },
  {} as Record<string, Question>,
);

export function filterQuestions(
  questions: Question[],
  options: {
    topics: TopicId[];
    types: QuestionType[];
    status: StatusFilter;
    progress: Record<string, QuestionProgress>;
  },
): Question[] {
  const { topics, types, status, progress } = options;

  return questions.filter((q) => {
    if (topics.length > 0 && !topics.includes(q.topicId)) {
      return false;
    }
    if (types.length > 0 && !types.includes(q.type)) {
      return false;
    }

    const p = progress[q.id];
    switch (status) {
      case 'missed':
        return isQuestionWeak(p);
      case 'unmastered':
        return !p?.mastered;
      case 'mastered':
        return Boolean(p?.mastered);
      case 'all':
      default:
        return true;
    }
  });
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
