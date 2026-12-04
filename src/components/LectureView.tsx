import React, { useEffect, useMemo, useState } from 'react';
import {
  LectureCallout,
  LectureCodeExample,
  LectureCompareTable,
  LectureSection,
  TopicId,
  TopicLecture
} from '../types/quiz';
import { TOPICS, TOPICS_BY_ID } from '../data/topics';
import { LECTURES_BY_TOPIC_ID } from '../data/lectures';
import { RichText } from './RichText';
import { MomentumProgressBar } from './MomentumIndicators';

type LectureTextSize = 'normal' | 'large';

const LECTURE_TEXT_SIZE_KEY = 'cytogenetics_lecture_text_size_v1';

function readInitialTextSize(): LectureTextSize {
  try {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(LECTURE_TEXT_SIZE_KEY);
      if (saved === 'large' || saved === 'normal') {
        return saved;
      }
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  return 'normal';
}

interface LectureViewProps {
  selectedTopicId: TopicId;
  onSelectTopic: (topicId: TopicId) => void;
  reviewedTopics: TopicId[];
  onToggleReviewed: (topicId: TopicId) => void;
  onQuizTopic: (topicId: TopicId) => void;
  topicQuestionCounts: Record<TopicId, number>;
}

function sectionMatchesQuery(section: LectureSection, normalizedQuery: string): boolean {
  if (!normalizedQuery) return false;
  const haystacks: string[] = [section.title, section.badge ?? '', ...section.paragraphs];

  if (section.rules) {
    for (const r of section.rules) {
      haystacks.push(r.term, r.detail);
    }
  }
  if (section.examples) {
    for (const ex of section.examples) {
      haystacks.push(
        ex.title,
        ex.languageLabel,
        ex.caption ?? '',
        ex.code,
        ex.output,
        ...(ex.annotations ?? [])
      );
    }
  }
  if (section.tables) {
    for (const tb of section.tables) {
      haystacks.push(tb.title, tb.caption ?? '', ...tb.headers);
      for (const row of tb.rows) {
        haystacks.push(...row);
      }
    }
  }
  if (section.callouts) {
    for (const c of section.callouts) {
      haystacks.push(c.title, c.body);
    }
  }

  return haystacks.some((item) => item.toLowerCase().includes(normalizedQuery));
}

function lectureMatchesQuery(lecture: TopicLecture, title: string, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  if (
    title.toLowerCase().includes(normalizedQuery) ||
    lecture.subtitle.toLowerCase().includes(normalizedQuery) ||
    lecture.sourceRefs.some((s) => s.toLowerCase().includes(normalizedQuery)) ||
    lecture.learningOutcomes.some((o) => o.toLowerCase().includes(normalizedQuery))
  ) {
    return true;
  }
  return lecture.sections.some((sec) => sectionMatchesQuery(sec, normalizedQuery));
}

const CodeExampleCard: React.FC<{
  example: LectureCodeExample;
  textSizeClass: string;
}> = ({ example, textSizeClass }) => {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setRevealed(false);
    setCopied(false);
  }, [example.id]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(example.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-xl border border-[#E7E0D4] dark:border-[#282836] bg-[#FFFFFF] dark:bg-[#15151D] overflow-hidden shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[#E7E0D4] dark:border-[#282836] bg-[#FAF7F2] dark:bg-[#12121A]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[0.75rem] font-mono font-medium bg-[#7C3AED]/10 dark:bg-[#8B5CF6]/15 text-[#6D28D9] dark:text-[#C4B5FD]">
            {example.languageLabel}
          </span>
          <h4 className="text-[0.9375rem] font-semibold text-[#121216] dark:text-[#FAF7F2]">
            {example.title}
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[0.75rem] font-medium border border-[#E7E0D4] dark:border-[#282836] bg-[#FFFFFF] dark:bg-[#15151D] text-[#52505B] dark:text-[#A09EAB] hover:text-[#121216] dark:hover:text-[#FAF7F2] hover:bg-[#FAF7F2] dark:hover:bg-[#1E1E2B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#8B5CF6]"
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button
            type="button"
            onClick={() => setRevealed((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[0.75rem] font-semibold bg-[#7C3AED] text-white hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#8B5CF6]"
          >
            {revealed ? 'Hide Output' : 'Reveal Output'}
          </button>
        </div>
      </div>

      {example.caption && (
        <p className="px-4 py-2.5 text-[0.8125rem] text-[#52505B] dark:text-[#A09EAB] border-b border-[#E7E0D4]/70 dark:border-[#282836]/70">
          <RichText text={example.caption} />
        </p>
      )}

      <div className="bg-[#F2ECE1] dark:bg-[#07070A] px-4 py-3.5 overflow-x-auto">
        <pre className="m-0 bg-transparent border-0 p-0 text-[0.875rem] leading-[1.65] font-mono text-[#121216] dark:text-[#F4F1FA] whitespace-pre">
          {example.code}
        </pre>
      </div>

      {revealed && (
        <div className="border-t border-[#10B981]/30 dark:border-[#34D399]/30 bg-[#ECFDF5] dark:bg-[#064E3B]/25 px-4 py-3.5">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[0.75rem] font-bold uppercase tracking-wider text-[#047857] dark:text-[#34D399]">
              Expected Output / Verification
            </span>
          </div>
          <pre className="m-0 bg-transparent border-0 p-0 text-[0.875rem] leading-[1.6] font-mono text-[#065F46] dark:text-[#A7F3D0] whitespace-pre-wrap">
            {example.output}
          </pre>
        </div>
      )}

      {example.annotations && example.annotations.length > 0 && (
        <div className="border-t border-[#E7E0D4] dark:border-[#282836] px-4 py-3.5 bg-[#FAF7F2]/60 dark:bg-[#101017]">
          <p className="text-[0.75rem] font-semibold uppercase tracking-wider text-[#52505B] dark:text-[#A09EAB] mb-2">
            Line-by-Line Walkthrough
          </p>
          <ol className={`space-y-1.5 list-decimal pl-5 max-w-[65ch] ${textSizeClass} leading-[1.65] text-[#52505B] dark:text-[#A09EAB]`}>
            {example.annotations.map((note, idx) => (
              <li key={idx}>
                <RichText text={note} />
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};

const ComparisonTableCard: React.FC<{ table: LectureCompareTable }> = ({ table }) => (
  <div className="rounded-xl border border-[#E7E0D4] dark:border-[#282836] bg-[#FFFFFF] dark:bg-[#15151D] overflow-hidden">
    <div className="px-4 py-3 border-b border-[#E7E0D4] dark:border-[#282836] bg-[#FAF7F2] dark:bg-[#12121A]">
      <h4 className="text-[0.9375rem] font-semibold text-[#121216] dark:text-[#FAF7F2]">
        {table.title}
      </h4>
      {table.caption && (
        <p className="mt-1 text-[0.8125rem] text-[#52505B] dark:text-[#A09EAB]">
          <RichText text={table.caption} />
        </p>
      )}
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse text-[0.875rem]">
        <thead>
          <tr className="bg-[#7C3AED]/[0.08] dark:bg-[#8B5CF6]/[0.15] border-b border-[#E7E0D4] dark:border-[#282836]">
            {table.headers.map((header, idx) => (
              <th
                key={idx}
                className="px-4 py-3 font-semibold text-[#5B21B6] dark:text-[#DDD6FE] whitespace-nowrap"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E7E0D4] dark:divide-[#282836]">
          {table.rows.map((row, rowIdx) => (
            <tr
              key={rowIdx}
              className="hover:bg-[#FAF7F2]/80 dark:hover:bg-[#1E1E2B]/60 transition-colors"
            >
              {row.map((cell, cellIdx) => (
                <td
                  key={cellIdx}
                  className={`px-4 py-3 align-top leading-[1.6] ${
                    cellIdx === 0
                      ? 'font-semibold text-[#121216] dark:text-[#FAF7F2] min-w-[9rem]'
                      : 'text-[#52505B] dark:text-[#A09EAB]'
                  }`}
                >
                  <RichText text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const CalloutCard: React.FC<{
  callout: LectureCallout;
  textSizeClass: string;
}> = ({ callout, textSizeClass }) => {
  const isTrap = callout.kind === 'trap';

  return (
    <div
      className={
        isTrap
          ? 'rounded-r-xl border border-[#EC4899]/25 dark:border-[#F472B6]/30 border-l-4 border-l-[#EC4899] dark:border-l-[#F472B6] bg-[#FDF2F8] dark:bg-[#831843]/20 p-5'
          : 'rounded-r-xl border border-[#FACC15]/40 dark:border-[#FACC15]/30 border-l-4 border-l-[#FACC15] dark:border-l-[#FACC15] bg-[#FEFCE8] dark:bg-[#713F12]/25 p-5'
      }
    >
      <div className="flex items-center gap-2 mb-1.5">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded text-[0.6875rem] font-bold uppercase tracking-wider ${
            isTrap
              ? 'bg-[#EC4899]/15 dark:bg-[#F472B6]/20 text-[#BE185D] dark:text-[#F472B6]'
              : 'bg-[#FACC15]/30 dark:bg-[#FACC15]/20 text-[#A16207] dark:text-[#FACC15]'
          }`}
        >
          {isTrap ? 'Exam Trap' : 'Key Rule of Thumb'}
        </span>
      </div>
      <h4
        className={`text-[0.9375rem] font-semibold mb-1.5 ${
          isTrap
            ? 'text-[#BE185D] dark:text-[#F9A8D4]'
            : 'text-[#A16207] dark:text-[#FACC15]'
        }`}
      >
        {callout.title}
      </h4>
      <p
        className={`max-w-[65ch] ${textSizeClass} leading-[1.7] text-[#121216] dark:text-[#FAF7F2]/90`}
      >
        <RichText text={callout.body} />
      </p>
    </div>
  );
};

export const LectureView: React.FC<LectureViewProps> = ({
  selectedTopicId,
  onSelectTopic,
  reviewedTopics,
  onToggleReviewed,
  onQuizTopic,
  topicQuestionCounts
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [textSize, setTextSize] = useState<LectureTextSize>(readInitialTextSize);

  const handleTextSizeChange = (next: LectureTextSize) => {
    setTextSize(next);
    try {
      window.localStorage.setItem(LECTURE_TEXT_SIZE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredTopics = useMemo(() => {
    if (!normalizedQuery) return TOPICS;
    return TOPICS.filter((topic) => {
      const lecture = LECTURES_BY_TOPIC_ID[topic.id];
      return lectureMatchesQuery(lecture, topic.title, normalizedQuery);
    });
  }, [normalizedQuery]);

  const currentTopic = TOPICS_BY_ID[selectedTopicId];
  const currentLecture = LECTURES_BY_TOPIC_ID[selectedTopicId];
  const currentIndex = TOPICS.findIndex((t) => t.id === selectedTopicId);
  const prevTopic = currentIndex > 0 ? TOPICS[currentIndex - 1] : null;
  const nextTopic =
    currentIndex >= 0 && currentIndex < TOPICS.length - 1 ? TOPICS[currentIndex + 1] : null;

  const isReviewed = reviewedTopics.includes(selectedTopicId);
  const reviewedPercent = Math.round((reviewedTopics.length / TOPICS.length) * 100);
  const textSizeClass = textSize === 'large' ? 'text-[1.0625rem]' : 'text-[0.9375rem]';

  const matchingSectionIds = useMemo(() => {
    if (!normalizedQuery) return new Set<string>();
    return new Set(
      currentLecture.sections
        .filter((sec) => sectionMatchesQuery(sec, normalizedQuery))
        .map((sec) => sec.id)
    );
  }, [currentLecture.sections, normalizedQuery]);

  const handleSelectTopic = (topicId: TopicId) => {
    onSelectTopic(topicId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Lecture Progress & Controls Strip */}
      <div className="bg-[#FFFFFF] dark:bg-[#15151D] rounded-xl border border-[#E7E0D4] dark:border-[#282836] p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-[1.125rem] font-bold text-[#121216] dark:text-[#FAF7F2]">
              Complete Cytogenetics Study Reference
            </h2>
            <p className="text-[0.875rem] text-[#52505B] dark:text-[#A09EAB]">
              All 6 course modules reconstructed 1-to-1 from every lecture slide & reading material
              before quizzing.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            {/* Persisted Normal / Large Reading Size Toggle */}
            <div
              className="inline-flex items-center rounded-lg border border-[#E7E0D4] dark:border-[#282836] bg-[#FAF7F2] dark:bg-[#0B0B0F] p-0.5"
              role="group"
              aria-label="Lecture reading font size"
            >
              <button
                type="button"
                onClick={() => handleTextSizeChange('normal')}
                className={`px-2.5 py-1 rounded-md text-[0.75rem] font-semibold transition-colors ${
                  textSize === 'normal'
                    ? 'bg-[#7C3AED] text-white dark:bg-[#8B5CF6]'
                    : 'text-[#52505B] dark:text-[#A09EAB] hover:text-[#121216] dark:hover:text-[#FAF7F2]'
                }`}
              >
                Normal Text
              </button>
              <button
                type="button"
                onClick={() => handleTextSizeChange('large')}
                className={`px-2.5 py-1 rounded-md text-[0.75rem] font-semibold transition-colors ${
                  textSize === 'large'
                    ? 'bg-[#7C3AED] text-white dark:bg-[#8B5CF6]'
                    : 'text-[#52505B] dark:text-[#A09EAB] hover:text-[#121216] dark:hover:text-[#FAF7F2]'
                }`}
              >
                Large Text
              </button>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#7C3AED]/10 dark:bg-[#8B5CF6]/15 text-[#7C3AED] dark:text-[#C4B5FD] text-[0.8125rem] font-semibold">
              <span>
                {reviewedTopics.length} / {TOPICS.length} Topics Reviewed
              </span>
            </div>
          </div>
        </div>
        <MomentumProgressBar
          percentage={reviewedPercent}
          size="sm"
          ariaLabel="Lecture topics reviewed progress"
        />
      </div>

      {/* Main Two-Column Desktop Reading Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Sticky Topic Sidebar (Desktop) & Collapsible Drawer (Mobile) */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
          <div className="bg-[#FFFFFF] dark:bg-[#15151D] rounded-xl border border-[#E7E0D4] dark:border-[#282836] p-4 shadow-xs space-y-3">
            {/* Search Input */}
            <div className="relative">
              <label htmlFor="lecture-topic-search" className="sr-only">
                Search lecture topics, terms, enzymes, and syndromes
              </label>
              <input
                id="lecture-topic-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter terms (e.g. Kozak, Taq, Trisomy 21, Moore)..."
                className="w-full rounded-lg border border-[#E7E0D4] dark:border-[#282836] bg-[#FAF7F2] dark:bg-[#0B0B0F] px-3.5 py-2 text-[0.875rem] text-[#121216] dark:text-[#FAF7F2] placeholder-[#52505B] dark:placeholder-[#A09EAB] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] dark:focus:ring-[#8B5CF6]"
              />
            </div>

            {/* Mobile Toggle Button */}
            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg border border-[#E7E0D4] dark:border-[#282836] bg-[#FAF7F2] dark:bg-[#0B0B0F] text-[0.875rem] font-semibold text-[#121216] dark:text-[#FAF7F2]"
              >
                <span>Topic: {currentTopic.title}</span>
                <span>{mobileMenuOpen ? '▲' : '▼'}</span>
              </button>
            </div>

            {/* Topic Navigation List */}
            <nav
              aria-label="Lecture topics"
              className={`${mobileMenuOpen ? 'block' : 'hidden'} lg:block space-y-1.5`}
            >
              {filteredTopics.length === 0 ? (
                <div className="text-[0.875rem] text-[#52505B] dark:text-[#A09EAB] px-2 py-3 space-y-2">
                  <p>No lecture topics matched "{searchQuery}".</p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-[0.8125rem] font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline"
                  >
                    Reset search filter
                  </button>
                </div>
              ) : (
                filteredTopics.map((topic) => {
                  const active = topic.id === selectedTopicId;
                  const topicReviewed = reviewedTopics.includes(topic.id);
                  const lecture = LECTURES_BY_TOPIC_ID[topic.id];
                  const matchCount = normalizedQuery
                    ? lecture.sections.filter((s) => sectionMatchesQuery(s, normalizedQuery)).length
                    : 0;

                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => handleSelectTopic(topic.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-all flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#8B5CF6] ${
                        active
                          ? 'bg-[#7C3AED]/10 dark:bg-[#8B5CF6]/15 border-[#7C3AED] dark:border-[#8B5CF6] text-[#121216] dark:text-[#FAF7F2] shadow-xs'
                          : 'bg-transparent border-transparent hover:bg-[#FAF7F2] dark:hover:bg-[#1E1E2B] text-[#52505B] dark:text-[#A09EAB] hover:text-[#121216] dark:hover:text-[#FAF7F2]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[0.875rem] font-semibold truncate">
                            {topic.title}
                          </span>
                          {matchCount > 0 && (
                            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[0.6875rem] font-semibold bg-[#7C3AED]/15 dark:bg-[#8B5CF6]/25 text-[#6D28D9] dark:text-[#DDD6FE]">
                              {matchCount}
                            </span>
                          )}
                        </div>
                        <span className="text-[0.75rem] text-[#52505B] dark:text-[#A09EAB]">
                          {lecture.sections.length} sections · {topicQuestionCounts[topic.id]} Qs
                        </span>
                      </div>

                      {topicReviewed && (
                        <span
                          title="Reviewed"
                          className="shrink-0 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#FACC15] text-[#121216] text-[0.6875rem] font-bold"
                        >
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </nav>
          </div>
        </aside>

        {/* Main Reading Pane */}
        <article className="lg:col-span-8 bg-[#FFFFFF] dark:bg-[#15151D] rounded-xl border border-[#E7E0D4] dark:border-[#282836] p-6 sm:p-8 shadow-xs space-y-8">
          {/* Search mismatch helper banner */}
          {normalizedQuery &&
            !lectureMatchesQuery(currentLecture, currentTopic.title, normalizedQuery) &&
            filteredTopics.length > 0 && (
              <div className="rounded-lg border border-[#7C3AED]/30 dark:border-[#8B5CF6]/30 bg-[#7C3AED]/[0.06] dark:bg-[#8B5CF6]/10 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[0.875rem]">
                <span className="text-[#121216] dark:text-[#FAF7F2]">
                  "{searchQuery}" matched{' '}
                  <strong>
                    {filteredTopics.length} other module
                    {filteredTopics.length > 1 ? 's' : ''}
                  </strong>
                  .
                </span>
                <button
                  type="button"
                  onClick={() => handleSelectTopic(filteredTopics[0].id)}
                  className="font-semibold text-[#7C3AED] dark:text-[#C4B5FD] hover:underline"
                >
                  Jump to {filteredTopics[0].title} →
                </button>
              </div>
            )}

          {/* Topic Header & Action Controls */}
          <header className="space-y-4 border-b border-[#E7E0D4] dark:border-[#282836] pb-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.75rem] font-semibold bg-[#7C3AED]/10 dark:bg-[#8B5CF6]/15 text-[#7C3AED] dark:text-[#C4B5FD]">
                  Module {currentIndex + 1} of {TOPICS.length} · {currentLecture.sections.length}{' '}
                  Sections
                </span>
                {isReviewed && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[0.75rem] font-bold bg-[#FACC15] text-[#121216]">
                    ★ Reviewed
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleReviewed(selectedTopicId)}
                  className={`px-3 py-1.5 rounded-lg text-[0.8125rem] font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#8B5CF6] ${
                    isReviewed
                      ? 'bg-[#FACC15]/25 border-[#FACC15] text-[#854D0E] dark:text-[#FACC15] hover:bg-[#FACC15]/35 dark:hover:bg-[#FACC15]/30'
                      : 'bg-[#FAF7F2] dark:bg-[#0B0B0F] border-[#E7E0D4] dark:border-[#282836] text-[#52505B] dark:text-[#A09EAB] hover:text-[#121216] dark:hover:text-[#FAF7F2] hover:bg-[#F2ECE1] dark:hover:bg-[#1E1E2B]'
                  }`}
                >
                  {isReviewed ? 'Reviewed ✓' : 'Mark as Reviewed'}
                </button>
                <button
                  type="button"
                  onClick={() => onQuizTopic(selectedTopicId)}
                  className="px-3.5 py-1.5 rounded-lg text-[0.8125rem] font-semibold bg-[#EA580C] hover:bg-[#C2410C] text-white dark:bg-[#F97316] dark:hover:bg-[#FB923C] dark:text-[#0B0B0F] transition-colors shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] dark:focus-visible:ring-[#F97316]"
                >
                  Quiz This Topic ({topicQuestionCounts[selectedTopicId]} Qs)
                </button>
              </div>
            </div>

            <h1 className="text-[1.25rem] sm:text-[1.5rem] font-bold leading-[1.25] tracking-[-0.02em] text-[#121216] dark:text-[#FAF7F2]">
              {currentTopic.title}
            </h1>
            <p className={`max-w-[65ch] ${textSizeClass} leading-[1.65] text-[#52505B] dark:text-[#A09EAB]`}>
              <RichText text={currentLecture.subtitle} />
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {currentLecture.sourceRefs.map((ref) => (
                <span
                  key={ref}
                  className="text-[0.75rem] px-2.5 py-0.5 rounded bg-[#FAF7F2] dark:bg-[#0B0B0F] border border-[#E7E0D4] dark:border-[#282836] text-[#52505B] dark:text-[#A09EAB]"
                >
                  Source: {ref}
                </span>
              ))}
            </div>
          </header>

          {/* Learning Outcomes Banner */}
          <div className="rounded-xl border border-[#7C3AED]/20 dark:border-[#8B5CF6]/25 bg-[#7C3AED]/[0.04] dark:bg-[#8B5CF6]/[0.08] p-5 space-y-3">
            <h2 className="text-[0.875rem] font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#C4B5FD]">
              Module Learning Objectives
            </h2>
            <ul className={`space-y-2 max-w-[65ch] ${textSizeClass} leading-[1.65] text-[#121216] dark:text-[#FAF7F2]/90`}>
              {currentLecture.learningOutcomes.map((outcome, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C3AED] dark:bg-[#8B5CF6]" />
                  <span>
                    <RichText text={outcome} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Clickable Sub-Section Mini-Outline ("In This Module") */}
          <nav
            aria-label="In This Module"
            className="rounded-xl border border-[#E7E0D4] dark:border-[#282836] bg-[#FAF7F2] dark:bg-[#0F0F15] p-4 space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[0.75rem] font-bold uppercase tracking-wider text-[#52505B] dark:text-[#A09EAB]">
                In This Module — Jump to Section
              </span>
              {normalizedQuery && matchingSectionIds.size > 0 && (
                <span className="text-[0.75rem] font-semibold text-[#7C3AED] dark:text-[#C4B5FD]">
                  {matchingSectionIds.size} section match
                  {matchingSectionIds.size > 1 ? 'es' : ''}
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {currentLecture.sections.map((section) => {
                const isMatch = matchingSectionIds.has(section.id);
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => handleJumpToSection(section.id)}
                    className={`px-3 py-1.5 rounded-lg text-[0.8125rem] font-medium border transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#8B5CF6] ${
                      isMatch
                        ? 'bg-[#7C3AED]/15 dark:bg-[#8B5CF6]/25 border-[#7C3AED] dark:border-[#8B5CF6] text-[#5B21B6] dark:text-[#DDD6FE] font-semibold'
                        : 'bg-[#FFFFFF] dark:bg-[#15151D] border-[#E7E0D4] dark:border-[#282836] text-[#121216] dark:text-[#FAF7F2] hover:bg-[#F2ECE1] dark:hover:bg-[#1E1E2B]'
                    }`}
                  >
                    {section.title}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Major Zero-Omission Content Sections */}
          <div className="space-y-8">
            {currentLecture.sections.map((section, secIdx) => {
              const isMatch = matchingSectionIds.has(section.id);

              return (
                <section
                  key={section.id}
                  id={section.id}
                  className={`scroll-mt-24 space-y-5 ${
                    secIdx > 0 ? 'pt-8 border-t border-[#E7E0D4] dark:border-[#282836]' : ''
                  } ${
                    isMatch
                      ? 'rounded-xl ring-2 ring-[#7C3AED]/40 dark:ring-[#8B5CF6]/50 p-4 -mx-4 bg-[#7C3AED]/[0.02] dark:bg-[#8B5CF6]/[0.04]'
                      : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-[1.125rem] font-semibold leading-[1.35] tracking-[-0.01em] text-[#121216] dark:text-[#FAF7F2]">
                      {section.title}
                    </h2>
                    {section.badge && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.75rem] font-semibold bg-[#FAF7F2] dark:bg-[#0B0B0F] border border-[#E7E0D4] dark:border-[#282836] text-[#52505B] dark:text-[#A09EAB]">
                        {section.badge}
                      </span>
                    )}
                  </div>

                  {/* Detailed Concept Paragraphs (max-w-65ch) */}
                  <div className="space-y-4">
                    {section.paragraphs.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className={`max-w-[65ch] ${textSizeClass} leading-[1.7] text-[#121216] dark:text-[#FAF7F2]/90`}
                      >
                        <RichText text={para} />
                      </p>
                    ))}
                  </div>

                  {/* Bold Lead-In Rule Lists (max-w-65ch) */}
                  {section.rules && section.rules.length > 0 && (
                    <ul className="space-y-3 max-w-[65ch]">
                      {section.rules.map((rule, rIdx) => (
                        <li
                          key={rIdx}
                          className={`flex items-start gap-2.5 ${textSizeClass} leading-[1.7] text-[#121216] dark:text-[#FAF7F2]/90`}
                        >
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C3AED] dark:bg-[#8B5CF6]" />
                          <div>
                            <strong className="font-semibold text-[#121216] dark:text-[#FAF7F2]">
                              {rule.term}:
                            </strong>{' '}
                            <span className="text-[#52505B] dark:text-[#D1CFE0]">
                              <RichText text={rule.detail} />
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Developer-Grade Annotated Code / Trace Cards */}
                  {section.examples && section.examples.length > 0 && (
                    <div className="space-y-5">
                      {section.examples.map((ex) => (
                        <CodeExampleCard
                          key={ex.id}
                          example={ex}
                          textSizeClass={textSizeClass}
                        />
                      ))}
                    </div>
                  )}

                  {/* Full Comparison & Reference Tables */}
                  {section.tables && section.tables.length > 0 && (
                    <div className="space-y-5">
                      {section.tables.map((table) => (
                        <ComparisonTableCard key={table.id} table={table} />
                      ))}
                    </div>
                  )}

                  {/* High-Signal Callouts: Exam Traps & Key Rules of Thumb */}
                  {section.callouts && section.callouts.length > 0 && (
                    <div className="space-y-4">
                      {section.callouts.map((callout) => (
                        <CalloutCard
                          key={callout.id}
                          callout={callout}
                          textSizeClass={textSizeClass}
                        />
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>

          {/* Bottom Action Strip + Previous / Next Module Navigation */}
          <footer className="pt-6 border-t border-[#E7E0D4] dark:border-[#282836] flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#FAF7F2] dark:bg-[#0B0B0F] border border-[#E7E0D4] dark:border-[#282836] p-4">
              <div>
                <p className="text-[0.9375rem] font-semibold text-[#121216] dark:text-[#FAF7F2]">
                  Finished reading {currentTopic.title}?
                </p>
                <p className="text-[0.8125rem] text-[#52505B] dark:text-[#A09EAB]">
                  Mark this topic reviewed or drill all {topicQuestionCounts[selectedTopicId]}{' '}
                  questions immediately.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleReviewed(selectedTopicId)}
                  className={`px-3.5 py-2 rounded-lg text-[0.875rem] font-semibold border transition-colors ${
                    isReviewed
                      ? 'bg-[#FACC15] border-[#FACC15] text-[#121216]'
                      : 'bg-[#FFFFFF] dark:bg-[#15151D] border-[#E7E0D4] dark:border-[#282836] text-[#121216] dark:text-[#FAF7F2] hover:bg-[#F2ECE1] dark:hover:bg-[#1E1E2B]'
                  }`}
                >
                  {isReviewed ? 'Reviewed ✓' : 'Mark as Reviewed'}
                </button>
                <button
                  type="button"
                  onClick={() => onQuizTopic(selectedTopicId)}
                  className="px-4 py-2 rounded-lg text-[0.875rem] font-semibold bg-[#EA580C] hover:bg-[#C2410C] text-white dark:bg-[#F97316] dark:hover:bg-[#FB923C] dark:text-[#0B0B0F] transition-colors"
                >
                  Quiz This Topic →
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              {prevTopic ? (
                <button
                  type="button"
                  onClick={() => handleSelectTopic(prevTopic.id)}
                  className="px-4 py-2 rounded-lg border border-[#E7E0D4] dark:border-[#282836] bg-[#FAF7F2] dark:bg-[#0B0B0F] text-[0.875rem] font-medium text-[#121216] dark:text-[#FAF7F2] hover:border-[#7C3AED] dark:hover:border-[#8B5CF6] hover:bg-[#F2ECE1] dark:hover:bg-[#1E1E2B] transition-colors"
                >
                  ← Previous: {prevTopic.title}
                </button>
              ) : (
                <div />
              )}
              {nextTopic ? (
                <button
                  type="button"
                  onClick={() => handleSelectTopic(nextTopic.id)}
                  className="px-4 py-2 rounded-lg border border-[#E7E0D4] dark:border-[#282836] bg-[#FAF7F2] dark:bg-[#0B0B0F] text-[0.875rem] font-medium text-[#121216] dark:text-[#FAF7F2] hover:border-[#7C3AED] dark:hover:border-[#8B5CF6] hover:bg-[#F2ECE1] dark:hover:bg-[#1E1E2B] transition-colors"
                >
                  Next: {nextTopic.title} →
                </button>
              ) : (
                <div />
              )}
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
};
