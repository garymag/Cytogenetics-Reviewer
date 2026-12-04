export type TopicId =
  | 'transcription'
  | 'translation'
  | 'genetic-disorders'
  | 'recombinant-dna'
  | 'dna-technology'
  | 'gene-therapy';

export type QuestionType = 'mcq' | 'tf' | 'identification';

export interface TopicInfo {
  id: TopicId;
  title: string;
  shortTitle: string;
  description: string;
  sourceDoc: string;
  accentClass: string;
  badgeClass: string;
}

export interface BaseQuestion {
  id: string;
  topicId: TopicId;
  type: QuestionType;
  prompt: string;
  explanation: string;
  reference: string;
}

export interface McqQuestion extends BaseQuestion {
  type: 'mcq';
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'tf';
  correctAnswer: boolean;
}

export interface IdentificationQuestion extends BaseQuestion {
  type: 'identification';
  canonicalAnswer: string;
  acceptedAnswers: string[];
  hint?: string;
  caseSensitive?: boolean;
}

export type Question = McqQuestion | TrueFalseQuestion | IdentificationQuestion;

export type UserAnswer =
  | { type: 'mcq'; selectedIndex: number }
  | { type: 'tf'; value: boolean }
  | { type: 'identification'; text: string };

export interface QuestionProgress {
  attempts: number;
  correctCount: number;
  missedCount: number;
  lastResult: 'correct' | 'incorrect' | null;
  mastered: boolean;
  lastAttemptedAt: number;
}

export interface ExamHistoryEntry {
  id: string;
  timestamp: number;
  totalQuestions: number;
  correctCount: number;
  percentage: number;
  timed: boolean;
  timeLimitSeconds: number | null;
  timeUsedSeconds: number;
  topicIds: TopicId[];
  questionTypes: QuestionType[];
  missedIds: string[];
}

export interface PersistedQuizState {
  progress: Record<string, QuestionProgress>;
  examHistory: ExamHistoryEntry[];
  reviewedTopics: TopicId[];
  currentStreak: number;
  bestStreak: number;
}

export type AppTab = 'lecture' | 'practice' | 'exam' | 'progress';

export interface LectureRuleItem {
  term: string;
  detail: string;
}

export interface LectureCodeExample {
  id: string;
  title: string;
  languageLabel: string;
  code: string;
  output: string;
  caption?: string;
  annotations?: string[];
}

export interface LectureCompareTable {
  id: string;
  title: string;
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface LectureCallout {
  id: string;
  kind: 'trap' | 'rule';
  title: string;
  body: string;
}

export interface LectureSection {
  id: string;
  title: string;
  badge?: string;
  paragraphs: string[];
  rules?: LectureRuleItem[];
  examples?: LectureCodeExample[];
  tables?: LectureCompareTable[];
  callouts?: LectureCallout[];
}

export interface TopicLecture {
  topicId: TopicId;
  subtitle: string;
  sourceRefs: string[];
  learningOutcomes: string[];
  sections: LectureSection[];
}

export type StatusFilter = 'all' | 'missed' | 'unmastered' | 'mastered';

export interface PracticeFilter {
  topics: TopicId[];
  types: QuestionType[];
  status: StatusFilter;
  shuffle: boolean;
}

export interface ExamConfig {
  topics: TopicId[];
  types: QuestionType[];
  questionCount: number;
  timed: boolean;
  timeLimitMinutes: number;
  prioritizeMissed: boolean;
}

export interface ActiveExamData {
  config: ExamConfig;
  questions: Question[];
  answers: Record<string, UserAnswer>;
  flaggedIds: string[];
  startedAt: number;
}

export interface CompletedExamResult {
  entry: ExamHistoryEntry;
  questions: Question[];
  answers: Record<string, UserAnswer>;
  perQuestionResults: Record<string, boolean>;
}
