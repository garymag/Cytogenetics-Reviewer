import { useCallback, useMemo, useState } from 'react';
import { ExamSession } from './components/ExamSession';
import { ExamSetup } from './components/ExamSetup';
import { ExamSummary } from './components/ExamSummary';
import { Header } from './components/Header';
import { LectureView } from './components/LectureView';
import { PracticeView } from './components/PracticeView';
import { ProgressDashboard } from './components/ProgressDashboard';
import { ALL_QUESTIONS, filterQuestions, shuffleArray } from './data/questions';
import { TOPICS } from './data/topics';
import { useQuizStore } from './hooks/useQuizStore';
import { useTheme } from './hooks/useTheme';
import type {
  ActiveExamData,
  AppTab,
  CompletedExamResult,
  ExamConfig,
  PracticeFilter,
  Question,
  TopicId,
  UserAnswer,
} from './types/quiz';
import { checkAnswer, isQuestionWeak } from './utils/answerMatching';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const {
    state,
    stats,
    recordAnswer,
    recordExamResult,
    toggleMastered,
    toggleTopicReviewed,
    resetProgress,
  } = useQuizStore(ALL_QUESTIONS);

  const [activeTab, setActiveTab] = useState<AppTab>('lecture');
  const [selectedLectureTopic, setSelectedLectureTopic] = useState<TopicId>('transcription');
  const [lectureJumpTarget, setLectureJumpTarget] = useState<{
    topicId: TopicId;
    sectionId: string;
    focusHint?: string;
    fromTab: 'practice' | 'exam';
    nonce: number;
  } | null>(null);
  const [practiceFilter, setPracticeFilter] = useState<PracticeFilter>({
    topics: [],
    types: [],
    status: 'all',
    shuffle: false,
  });

  const topicQuestionCounts = useMemo(() => {
    const counts: Record<TopicId, number> = {
      transcription: 0,
      translation: 0,
      'genetic-disorders': 0,
      'recombinant-dna': 0,
      'dna-technology': 0,
      'gene-therapy': 0,
    };
    for (const q of ALL_QUESTIONS) {
      counts[q.topicId] += 1;
    }
    return counts;
  }, []);

  const [activeExam, setActiveExam] = useState<ActiveExamData | null>(null);
  const [completedExam, setCompletedExam] = useState<CompletedExamResult | null>(null);

  const handleStartExam = useCallback(
    (config: ExamConfig) => {
      const pool = filterQuestions(ALL_QUESTIONS, {
        topics: config.topics,
        types: config.types,
        status: 'all',
        progress: state.progress,
      });

      let selected: Question[];
      if (config.prioritizeMissed) {
        const weakPool = shuffleArray(pool.filter((q) => isQuestionWeak(state.progress[q.id])));
        const restPool = shuffleArray(pool.filter((q) => !isQuestionWeak(state.progress[q.id])));
        selected = [...weakPool, ...restPool].slice(0, config.questionCount);
      } else {
        selected = shuffleArray(pool).slice(0, config.questionCount);
      }

      setCompletedExam(null);
      setActiveExam({
        config,
        questions: selected,
        answers: {},
        flaggedIds: [],
        startedAt: Date.now(),
      });
      setActiveTab('exam');
    },
    [state.progress],
  );

  const handleRetryMissedAsExam = useCallback((missedQuestions: Question[]) => {
    const questions = shuffleArray(missedQuestions);
    setCompletedExam(null);
    setActiveExam({
      config: {
        topics: [],
        types: ['mcq', 'tf', 'identification'],
        questionCount: questions.length,
        timed: false,
        timeLimitMinutes: 15,
        prioritizeMissed: true,
      },
      questions,
      answers: {},
      flaggedIds: [],
      startedAt: Date.now(),
    });
    setActiveTab('exam');
  }, []);

  const handleUpdateExamAnswer = useCallback((questionId: string, answer: UserAnswer) => {
    setActiveExam((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        answers: { ...prev.answers, [questionId]: answer },
      };
    });
  }, []);

  const handleToggleExamFlag = useCallback((questionId: string) => {
    setActiveExam((prev) => {
      if (!prev) return prev;
      const exists = prev.flaggedIds.includes(questionId);
      return {
        ...prev,
        flaggedIds: exists
          ? prev.flaggedIds.filter((id) => id !== questionId)
          : [...prev.flaggedIds, questionId],
      };
    });
  }, []);

  const handleSubmitExam = useCallback(
    (timeUsedSeconds: number) => {
      if (!activeExam) return;

      const perQuestionResults: Record<string, boolean> = {};
      const resultList: Array<{ questionId: string; isCorrect: boolean }> = [];
      const missedIds: string[] = [];
      let correctCount = 0;

      for (const q of activeExam.questions) {
        const isCorrect = checkAnswer(q, activeExam.answers[q.id]);
        perQuestionResults[q.id] = isCorrect;
        resultList.push({ questionId: q.id, isCorrect });
        if (isCorrect) {
          correctCount += 1;
        } else {
          missedIds.push(q.id);
        }
      }

      const totalQuestions = activeExam.questions.length;
      const percentage =
        totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

      const entry = {
        id: `exam-${Date.now()}`,
        timestamp: Date.now(),
        totalQuestions,
        correctCount,
        percentage,
        timed: activeExam.config.timed,
        timeLimitSeconds: activeExam.config.timed
          ? activeExam.config.timeLimitMinutes * 60
          : null,
        timeUsedSeconds,
        topicIds: activeExam.config.topics,
        questionTypes: activeExam.config.types,
        missedIds,
      };

      recordExamResult(entry, resultList);

      setCompletedExam({
        entry,
        questions: activeExam.questions,
        answers: activeExam.answers,
        perQuestionResults,
      });
      setActiveExam(null);
    },
    [activeExam, recordExamResult],
  );

  const handleDrillTopic = useCallback((topicId: TopicId) => {
    setPracticeFilter({
      topics: [topicId],
      types: [],
      status: 'all',
      shuffle: false,
    });
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleReadTopic = useCallback((topicId: TopicId) => {
    setLectureJumpTarget(null);
    setSelectedLectureTopic(topicId);
    setActiveTab('lecture');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenLectureSection = useCallback(
    (topicId: TopicId, sectionId: string, focusHint: string | undefined, fromTab: 'practice' | 'exam') => {
      setSelectedLectureTopic(topicId);
      setLectureJumpTarget({
        topicId,
        sectionId,
        focusHint,
        fromTab,
        nonce: Date.now(),
      });
      setActiveTab('lecture');
    },
    [],
  );

  const handleReturnFromLecture = useCallback(() => {
    if (!lectureJumpTarget) return;
    const originTab = lectureJumpTarget.fromTab;
    setLectureJumpTarget(null);
    setActiveTab(originTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lectureJumpTarget]);

  const handleDrillWeakItems = useCallback(() => {
    setPracticeFilter({
      topics: [],
      types: [],
      status: 'missed',
      shuffle: false,
    });
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#121216] transition-colors duration-200 dark:bg-[#0B0B0F] dark:text-[#FAF7F2]">
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        masteredCount={stats.masteredCount}
        totalQuestions={stats.totalQuestions}
        weakCount={stats.weakCount}
        reviewedCount={state.reviewedTopics.length}
        totalTopics={TOPICS.length}
        currentStreak={state.currentStreak}
        examInProgress={Boolean(activeExam)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === 'lecture' && (
          <LectureView
            selectedTopicId={selectedLectureTopic}
            onSelectTopic={setSelectedLectureTopic}
            reviewedTopics={state.reviewedTopics}
            onToggleReviewed={toggleTopicReviewed}
            onQuizTopic={handleDrillTopic}
            topicQuestionCounts={topicQuestionCounts}
            jumpTarget={lectureJumpTarget}
            onClearJumpTarget={() => setLectureJumpTarget(null)}
            onReturnToOrigin={handleReturnFromLecture}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeView
            filter={practiceFilter}
            onChangeFilter={setPracticeFilter}
            progress={state.progress}
            weakCount={stats.weakCount}
            masteredCount={stats.masteredCount}
            currentStreak={state.currentStreak}
            onRecordAnswer={recordAnswer}
            onToggleMastered={toggleMastered}
            onOpenLectureSection={(topicId, sectionId, focusHint) =>
              handleOpenLectureSection(topicId, sectionId, focusHint, 'practice')
            }
            isKeyboardActive={activeTab === 'practice'}
          />
        )}

        {activeTab === 'exam' && (
          <>
            {activeExam ? (
              <ExamSession
                exam={activeExam}
                onUpdateAnswer={handleUpdateExamAnswer}
                onToggleFlag={handleToggleExamFlag}
                onSubmitExam={handleSubmitExam}
                isKeyboardActive={activeTab === 'exam'}
              />
            ) : completedExam ? (
              <ExamSummary
                result={completedExam}
                onRetryMissedAsExam={handleRetryMissedAsExam}
                onPracticeMissed={handleDrillWeakItems}
                onNewExam={() => setCompletedExam(null)}
                onOpenLectureSection={(topicId, sectionId, focusHint) =>
                  handleOpenLectureSection(topicId, sectionId, focusHint, 'exam')
                }
              />
            ) : (
              <ExamSetup
                progress={state.progress}
                weakCount={stats.weakCount}
                examHistory={state.examHistory}
                onStartExam={handleStartExam}
              />
            )}
          </>
        )}

        {activeTab === 'progress' && (
          <ProgressDashboard
            stats={stats}
            bestStreak={state.bestStreak}
            reviewedTopics={state.reviewedTopics}
            examHistory={state.examHistory}
            onReadTopic={handleReadTopic}
            onDrillTopic={handleDrillTopic}
            onDrillWeakItems={handleDrillWeakItems}
            onResetProgress={resetProgress}
          />
        )}
      </main>
    </div>
  );
}

export default App;
