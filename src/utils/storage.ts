import type { PersistedQuizState } from '../types/quiz';

const STORAGE_KEY = 'cytogenetics_reviewer_state_v1';

export const DEFAULT_PERSISTED_STATE: PersistedQuizState = {
  progress: {},
  examHistory: [],
  reviewedTopics: [],
  currentStreak: 0,
  bestStreak: 0,
};

export function loadQuizState(): PersistedQuizState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED_STATE;

    const parsed = JSON.parse(raw) as Partial<PersistedQuizState>;
    return {
      progress: parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : {},
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      reviewedTopics: Array.isArray(parsed.reviewedTopics) ? parsed.reviewedTopics : [],
      currentStreak: typeof parsed.currentStreak === 'number' ? parsed.currentStreak : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
    };
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

export function saveQuizState(state: PersistedQuizState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-browsing errors silently
  }
}

export function clearQuizState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors silently
  }
}
