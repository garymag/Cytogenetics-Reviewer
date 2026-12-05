import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  LectureCallout,
  LectureCodeExample,
  LectureCompareTable,
  LectureSection,
  TopicId,
  TopicLecture
} from '../types/quiz';
import type { LectureJumpPayload } from '../data/questionLectureMap';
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

export type LectureJumpTarget = LectureJumpPayload & {
  fromTab: 'practice' | 'exam';
  nonce: number;
};

interface LectureViewProps {
  selectedTopicId: TopicId;
  onSelectTopic: (topicId: TopicId) => void;
  reviewedTopics: TopicId[];
  onToggleReviewed: (topicId: TopicId) => void;
  onQuizTopic: (topicId: TopicId) => void;
  topicQuestionCounts: Record<TopicId, number>;
  jumpTarget?: LectureJumpTarget | null;
  onClearJumpTarget?: () => void;
  onReturnToOrigin?: () => void;
}

function stripSectionNumber(title: string): string {
  return title.replace(/^\d+\.\s*/, '');
}

function estimateLectureStats(lecture: TopicLecture) {
  let words = lecture.subtitle.split(/\s+/).filter(Boolean).length;
  let tableCount = 0;
  let walkthroughCount = 0;

  for (const outcome of lecture.learningOutcomes) {
    words += outcome.split(/\s+/).filter(Boolean).length;
  }

  for (const sec of lecture.sections) {
    words += sec.title.split(/\s+/).filter(Boolean).length;
    for (const p of sec.paragraphs) {
      words += p.split(/\s+/).filter(Boolean).length;
    }
    if (sec.rules) {
      for (const r of sec.rules) {
        words += r.term.split(/\s+/).filter(Boolean).length;
        words += r.detail.split(/\s+/).filter(Boolean).length;
      }
    }
    if (sec.examples) {
      walkthroughCount += sec.examples.length;
      for (const ex of sec.examples) {
        words += ex.title.split(/\s+/).filter(Boolean).length;
        words += ex.output.split(/\s+/).filter(Boolean).length;
        if (ex.caption) words += ex.caption.split(/\s+/).filter(Boolean).length;
        if (ex.annotations) {
          for (const a of ex.annotations) {
            words += a.split(/\s+/).filter(Boolean).length;
          }
        }
      }
    }
    if (sec.tables) {
      tableCount += sec.tables.length;
      for (const tb of sec.tables) {
        words += tb.title.split(/\s+/).filter(Boolean).length;
        for (const row of tb.rows) {
          for (const cell of row) {
            words += cell.split(/\s+/).filter(Boolean).length;
          }
        }
      }
    }
    if (sec.callouts) {
      for (const c of sec.callouts) {
        words += c.title.split(/\s+/).filter(Boolean).length;
        words += c.body.split(/\s+/).filter(Boolean).length;
      }
    }
  }

  return {
    readMinutes: Math.max(2, Math.round(words / 190)),
    sectionCount: lecture.sections.length,
    tableCount,
    walkthroughCount
  };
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
  bodyTextClass: string;
  searchQuery: string;
  isSpotlighted?: boolean;
}> = ({ example, bodyTextClass, searchQuery, isSpotlighted = false }) => {
  const [revealed, setRevealed] = useState(isSpotlighted);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setRevealed(isSpotlighted);
    setCopied(false);
  }, [example.id, isSpotlighted]);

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
    <div
      id={example.id}
      className={`rounded-xl border overflow-hidden shadow-xs transition-all ${
        isSpotlighted
          ? 'border-[#FACC15] ring-2 ring-[#FACC15] bg-[#FEFCE8]/60 dark:bg-[#1D1A10]'
          : 'border-[#E7E0D4] dark:border-[#282836] bg-[#FFFFFF] dark:bg-[#15151D]'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-4 sm:py-3 border-b border-[#E7E0D4] dark:border-[#282836] bg-[#FAF7F2] dark:bg-[#12121A]">
        <div className="flex flex-wrap items-center gap-2">
          {isSpotlighted && (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[0.6875rem] font-bold uppercase tracking-wider bg-[#FACC15] text-[#121216]">
              ★ Exact Part Referenced
            </span>
          )}
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[0.75rem] font-mono font-medium bg-[#7C3AED]/10 dark:bg-[#8B5CF6]/15 text-[#6D28D9] dark:text-[#C4B5FD]">
            {example.languageLabel}
          </span>
          <h4 className="text-[0.9375rem] font-semibold text-[#121216] dark:text-[#FAF7F2]">
            <RichText text={example.title} mode="highlighter" searchQuery={searchQuery} />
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
        <p className="px-3 py-2.5 sm:px-4 text-[0.8125rem] sm:text-[0.875rem] leading-[1.6] text-[#2D2C36] dark:text-[#DBD8E3] border-b border-[#E7E0D4]/70 dark:border-[#282836]/70">
          <RichText text={example.caption} mode="highlighter" searchQuery={searchQuery} />
        </p>
      )}

      <div className="bg-[#F2ECE1] dark:bg-[#07070A] px-3 py-3 sm:px-4 sm:py-3.5 overflow-x-auto">
        <pre className="m-0 bg-transparent border-0 p-0 text-[0.8125rem] sm:text-[0.875rem] leading-[1.65] font-mono text-[#121216] dark:text-[#F4F1FA] whitespace-pre">
          {example.code}
        </pre>
      </div>

      {revealed && (
        <div className="border-t border-[#10B981]/30 dark:border-[#34D399]/30 bg-[#ECFDF5] dark:bg-[#064E3B]/25 px-3 py-3 sm:px-4 sm:py-3.5">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[0.75rem] font-bold uppercase tracking-wider text-[#047857] dark:text-[#34D399]">
              Expected Output / Verification
            </span>
          </div>
          <pre className="m-0 bg-transparent border-0 p-0 text-[0.8125rem] sm:text-[0.875rem] leading-[1.6] font-mono text-[#065F46] dark:text-[#A7F3D0] whitespace-pre-wrap">
            {example.output}
          </pre>
        </div>
      )}

      {example.annotations && example.annotations.length > 0 && (
        <div className="border-t border-[#E7E0D4] dark:border-[#282836] px-3 py-3.5 sm:px-4 sm:py-4 bg-[#FAF7F2]/60 dark:bg-[#101017]">
          <p className="text-[0.75rem] font-bold uppercase tracking-wider text-[#52505B] dark:text-[#A09EAB] mb-2">
            Step-by-Step Breakdown
          </p>
          <ol
            className={`space-y-2 list-decimal pl-5 max-w-[65ch] ${bodyTextClass} text-[#2D2C36] dark:text-[#DBD8E3]`}
          >
            {example.annotations.map((note, idx) => (
              <li key={idx}>
                <RichText text={note} mode="highlighter" searchQuery={searchQuery} />
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};

const ComparisonTableCard: React.FC<{
  table: LectureCompareTable;
  searchQuery: string;
  spotlightElementId?: string;
}> = ({ table, searchQuery, spotlightElementId }) => {
  const isTableSpotlighted = spotlightElementId === table.id;

  return (
    <div
      id={table.id}
      className={`rounded-xl border overflow-hidden transition-all ${
        isTableSpotlighted
          ? 'border-[#FACC15] ring-2 ring-[#FACC15] bg-[#FEFCE8]/40 dark:bg-[#1D1A10]'
          : 'border-[#E7E0D4] dark:border-[#282836] bg-[#FFFFFF] dark:bg-[#15151D]'
      }`}
    >
      <div className="px-3 py-2.5 sm:px-4 sm:py-3 border-b border-[#E7E0D4] dark:border-[#282836] bg-[#FAF7F2] dark:bg-[#12121A]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {isTableSpotlighted && (
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[0.6875rem] font-bold uppercase tracking-wider bg-[#FACC15] text-[#121216]">
                ★ Exact Part Referenced
              </span>
            )}
            <h4 className="text-[0.9375rem] font-semibold text-[#121216] dark:text-[#FAF7F2]">
              <RichText text={table.title} mode="highlighter" searchQuery={searchQuery} />
            </h4>
          </div>
          {table.headers.length >= 3 && (
            <span className="sm:hidden text-[0.6875rem] font-medium text-[#52505B] dark:text-[#A09EAB]">
              Swipe horizontally →
            </span>
          )}
        </div>
        {table.caption && (
          <p className="mt-1 text-[0.8125rem] text-[#2D2C36] dark:text-[#DBD8E3]">
            <RichText text={table.caption} mode="highlighter" searchQuery={searchQuery} />
          </p>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-[0.8125rem] sm:text-[0.9375rem]">
          <thead>
            <tr className="bg-[#7C3AED]/[0.08] dark:bg-[#8B5CF6]/[0.15] border-b border-[#E7E0D4] dark:border-[#282836]">
              {table.headers.map((header, idx) => (
                <th
                  key={idx}
                  className="px-3 py-2.5 sm:px-4 sm:py-3 font-semibold text-[#5B21B6] dark:text-[#DDD6FE] sm:whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E7E0D4] dark:divide-[#282836]">
            {table.rows.map((row, rowIdx) => {
              const rowId = `${table.id}--row-${rowIdx}`;
              const isRowSpotlighted = spotlightElementId === rowId;

              return (
                <tr
                  key={rowIdx}
                  id={rowId}
                  className={`transition-colors ${
                    isRowSpotlighted
                      ? 'bg-[#FEF9C3]/85 dark:bg-[#713F12]/45 ring-2 ring-inset ring-[#FACC15]'
                      : 'hover:bg-[#FAF7F2]/80 dark:hover:bg-[#1E1E2B]/60'
                  }`}
                >
                  {row.map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      className={`px-3 py-2.5 sm:px-4 sm:py-3.5 align-top leading-[1.6] sm:leading-[1.68] ${
                        cellIdx === 0
                          ? 'font-semibold text-[#121216] dark:text-[#FAF7F2] min-w-[7rem] sm:min-w-[9.5rem]'
                          : 'text-[#2D2C36] dark:text-[#DBD8E3]'
                      }`}
                    >
                      {cellIdx === 0 && isRowSpotlighted && (
                        <span className="mr-2 inline-flex items-center px-1.5 py-0.5 rounded text-[0.6875rem] font-bold uppercase tracking-wider bg-[#FACC15] text-[#121216]">
                          ★ Exact Row
                        </span>
                      )}
                      <RichText text={cell} mode="highlighter" searchQuery={searchQuery} />
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const CalloutCard: React.FC<{
  callout: LectureCallout;
  bodyTextClass: string;
  searchQuery: string;
  isSpotlighted?: boolean;
}> = ({ callout, bodyTextClass, searchQuery, isSpotlighted = false }) => {
  const isTrap = callout.kind === 'trap';

  return (
    <div
      id={callout.id}
      className={`${
        isTrap
          ? 'rounded-r-xl border border-[#EC4899]/25 dark:border-[#F472B6]/30 border-l-4 border-l-[#EC4899] dark:border-l-[#F472B6] bg-[#FDF2F8] dark:bg-[#831843]/20 p-5'
          : 'rounded-r-xl border border-[#FACC15]/40 dark:border-[#FACC15]/30 border-l-4 border-l-[#FACC15] dark:border-l-[#FACC15] bg-[#FEFCE8] dark:bg-[#713F12]/25 p-5'
      } ${isSpotlighted ? 'ring-2 ring-[#FACC15] shadow-sm' : ''}`}
    >
      <div className="flex flex-wrap items-center gap-2 mb-1.5">
        {isSpotlighted && (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[0.6875rem] font-bold uppercase tracking-wider bg-[#FACC15] text-[#121216]">
            ★ Exact Part Referenced
          </span>
        )}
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
        className={`text-[1rem] font-semibold mb-1.5 ${
          isTrap
            ? 'text-[#BE185D] dark:text-[#F9A8D4]'
            : 'text-[#A16207] dark:text-[#FACC15]'
        }`}
      >
        <RichText
          text={callout.title}
          mode="highlighter"
          highlightTone={isTrap ? 'pink' : 'yellow'}
          searchQuery={searchQuery}
        />
      </h4>
      <p
        className={`max-w-[65ch] ${bodyTextClass} text-[#1F1F26] dark:text-[#EFECE6]`}
      >
        <RichText
          text={callout.body}
          mode="highlighter"
          highlightTone={isTrap ? 'pink' : 'yellow'}
          searchQuery={searchQuery}
        />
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
  topicQuestionCounts,
  jumpTarget,
  onClearJumpTarget,
  onReturnToOrigin
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileOutlineOpen, setMobileOutlineOpen] = useState(false);
  const [textSize, setTextSize] = useState<LectureTextSize>(readInitialTextSize);
  const [objectivesOpen, setObjectivesOpen] = useState(true);
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const programmaticScrollLockUntilRef = useRef<number>(0);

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

  const bodyTextClass =
    textSize === 'large'
      ? 'text-[1.125rem] leading-[1.82]'
      : 'text-[1rem] leading-[1.78]';

  const lectureStats = useMemo(() => estimateLectureStats(currentLecture), [currentLecture]);

  const matchingSectionIds = useMemo(() => {
    if (!normalizedQuery) return new Set<string>();
    return new Set(
      currentLecture.sections
        .filter((sec) => sectionMatchesQuery(sec, normalizedQuery))
        .map((sec) => sec.id)
    );
  }, [currentLecture.sections, normalizedQuery]);

  useEffect(() => {
    const firstId = currentLecture.sections[0]?.id ?? '';
    setActiveSectionId(firstId);

    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const sectionElements = currentLecture.sections
      .map((sec) => document.getElementById(sec.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < programmaticScrollLockUntilRef.current) {
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-18% 0px -62% 0px',
        threshold: 0
      }
    );

    for (const el of sectionElements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [currentLecture]);

  const scrollToLectureElement = (elementId: string, fallbackSectionId: string) => {
    const el =
      document.getElementById(elementId) ?? document.getElementById(fallbackSectionId);
    if (!el) return;
    const headerH = document.querySelector('header')?.getBoundingClientRect().height ?? 88;
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerH - 28);
    window.scrollTo({ top, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!jumpTarget || jumpTarget.topicId !== selectedTopicId) {
      return;
    }

    setSearchQuery('');
    setActiveSectionId(jumpTarget.sectionId);
    programmaticScrollLockUntilRef.current = Date.now() + 950;

    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        scrollToLectureElement(jumpTarget.elementId, jumpTarget.sectionId);
      });
    });

    const settleTimer = window.setTimeout(() => {
      const el =
        document.getElementById(jumpTarget.elementId) ??
        document.getElementById(jumpTarget.sectionId);
      if (!el) return;
      const headerH = document.querySelector('header')?.getBoundingClientRect().height ?? 88;
      const rectTop = el.getBoundingClientRect().top;
      if (rectTop < headerH + 8 || rectTop > window.innerHeight * 0.65) {
        scrollToLectureElement(jumpTarget.elementId, jumpTarget.sectionId);
      }
    }, 180);

    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
      window.clearTimeout(settleTimer);
    };
  }, [jumpTarget, selectedTopicId]);

  const handleSelectTopic = (topicId: TopicId) => {
    onClearJumpTarget?.();
    onSelectTopic(topicId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToSection = (sectionId: string) => {
    programmaticScrollLockUntilRef.current = Date.now() + 900;
    setActiveSectionId(sectionId);
    setMobileOutlineOpen(false);
    scrollToLectureElement(sectionId, sectionId);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Top Lecture Progress & Controls Strip */}
      <div className="bg-[#FFFFFF] dark:bg-[#15151D] rounded-xl border border-[#E7E0D4] dark:border-[#282836] p-4 sm:p-5 shadow-xs space-y-3.5 sm:space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-[1.125rem] font-bold text-[#121216] dark:text-[#FAF7F2]">
              Complete Cytogenetics Study Reference
            </h2>
            <p className="text-[0.875rem] text-[#52505B] dark:text-[#A09EAB]">
              Highlighter-marked key terms, organized concept cards, and slide-faithful walkthroughs
              across all 6 modules.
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
                Normal (16px)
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
                Large (18px)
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
        {/* Sticky Left Rail: Course Modules + Live Scroll-Spy Outline */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto space-y-4 pr-0.5">
          <div className="bg-[#FFFFFF] dark:bg-[#15151D] rounded-xl border border-[#E7E0D4] dark:border-[#282836] p-3.5 shadow-xs space-y-3">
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
                placeholder="Search terms (Kozak, Taq, FISH)..."
                className="w-full rounded-lg border border-[#E7E0D4] dark:border-[#282836] bg-[#FAF7F2] dark:bg-[#0B0B0F] px-3 py-2 text-[1rem] sm:text-[0.8125rem] text-[#121216] dark:text-[#FAF7F2] placeholder-[#52505B] dark:placeholder-[#A09EAB] focus:outline-none focus:ring-2 focus:ring-[#7C3AED] dark:focus:ring-[#8B5CF6]"
              />
            </div>

            {/* Mobile Toggle Button */}
            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg border border-[#E7E0D4] dark:border-[#282836] bg-[#FAF7F2] dark:bg-[#0B0B0F] text-[0.875rem] font-semibold text-[#121216] dark:text-[#FAF7F2]"
              >
                <span>Module: {currentTopic.title}</span>
                <span>{mobileMenuOpen ? '▲' : '▼'}</span>
              </button>
            </div>

            <div className="hidden lg:block px-1 pt-0.5">
              <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#52505B] dark:text-[#A09EAB]">
                Course Modules
              </span>
            </div>

            {/* Topic Navigation List */}
            <nav
              aria-label="Lecture topics"
              className={`${mobileMenuOpen ? 'block' : 'hidden'} lg:block space-y-1`}
            >
              {filteredTopics.length === 0 ? (
                <div className="text-[0.8125rem] text-[#52505B] dark:text-[#A09EAB] px-2 py-2.5 space-y-2">
                  <p>No matches for "{searchQuery}".</p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-[0.75rem] font-semibold text-[#7C3AED] dark:text-[#A78BFA] hover:underline"
                  >
                    Reset filter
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
                      className={`w-full text-left px-3 py-2 rounded-lg border transition-all flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#8B5CF6] ${
                        active
                          ? 'bg-[#7C3AED]/10 dark:bg-[#8B5CF6]/15 border-[#7C3AED] dark:border-[#8B5CF6] text-[#121216] dark:text-[#FAF7F2] shadow-xs'
                          : 'bg-transparent border-transparent hover:bg-[#FAF7F2] dark:hover:bg-[#1E1E2B] text-[#52505B] dark:text-[#A09EAB] hover:text-[#121216] dark:hover:text-[#FAF7F2]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[0.8125rem] font-semibold truncate">
                            {topic.title}
                          </span>
                          {matchCount > 0 && (
                            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[0.6875rem] font-semibold bg-[#10B981]/15 text-[#047857] dark:bg-[#34D399]/20 dark:text-[#A7F3D0]">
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

          {/* Live Scroll-Spy "On This Page" Outline (Desktop Sticky) */}
          <div className="hidden lg:block bg-[#FFFFFF] dark:bg-[#15151D] rounded-xl border border-[#E7E0D4] dark:border-[#282836] p-3.5 shadow-xs space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#52505B] dark:text-[#A09EAB]">
                On This Page
              </span>
              {normalizedQuery && matchingSectionIds.size > 0 && (
                <span className="text-[0.6875rem] font-semibold text-[#047857] dark:text-[#A7F3D0]">
                  {matchingSectionIds.size} match{matchingSectionIds.size > 1 ? 'es' : ''}
                </span>
              )}
            </div>
            <nav aria-label="On This Page" className="space-y-1">
              {currentLecture.sections.map((section, idx) => {
                const isActive = activeSectionId === section.id;
                const isMatch = matchingSectionIds.has(section.id);
                const cleanTitle = stripSectionNumber(section.title);

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => handleJumpToSection(section.id)}
                    className={`w-full text-left px-2.5 py-2 rounded-r-lg border-l-2 transition-colors flex items-start gap-2 text-[0.8125rem] leading-[1.35] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#8B5CF6] ${
                      isActive
                        ? 'border-l-[#7C3AED] dark:border-l-[#8B5CF6] bg-[#7C3AED]/[0.08] dark:bg-[#8B5CF6]/[0.14] text-[#5B21B6] dark:text-[#DDD6FE] font-semibold'
                        : isMatch
                        ? 'border-l-[#10B981] dark:border-l-[#34D399] bg-[#ECFDF5]/60 dark:bg-[#064E3B]/20 text-[#065F46] dark:text-[#A7F3D0] font-medium hover:bg-[#ECFDF5] dark:hover:bg-[#064E3B]/35'
                        : 'border-l-transparent text-[#52505B] dark:text-[#A09EAB] hover:text-[#121216] dark:hover:text-[#FAF7F2] hover:bg-[#FAF7F2] dark:hover:bg-[#1E1E2B]'
                    }`}
                  >
                    <span className="shrink-0 font-mono text-[0.75rem] opacity-75">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="line-clamp-2">{cleanTitle}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Main Reading Canvas */}
        <article className="lg:col-span-9 bg-[#FFFFFF] dark:bg-[#15151D] rounded-xl border border-[#E7E0D4] dark:border-[#282836] p-4 sm:p-8 lg:p-10 shadow-xs space-y-6 sm:space-y-8">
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

          {/* Topic Header, Reading Stats & Action Controls */}
          <header className="space-y-4 border-b border-[#E7E0D4] dark:border-[#282836] pb-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.75rem] font-semibold bg-[#7C3AED]/10 dark:bg-[#8B5CF6]/15 text-[#7C3AED] dark:text-[#C4B5FD]">
                  Module {currentIndex + 1} of {TOPICS.length}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.75rem] font-medium bg-[#FAF7F2] dark:bg-[#0B0B0F] border border-[#E7E0D4] dark:border-[#282836] text-[#52505B] dark:text-[#A09EAB]">
                  ~{lectureStats.readMinutes} min read · {lectureStats.sectionCount} sections ·{' '}
                  {lectureStats.tableCount} tables · {lectureStats.walkthroughCount} walkthroughs
                </span>
                {isReviewed && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[0.75rem] font-bold bg-[#FACC15] text-[#121216]">
                    ★ Reviewed
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => onToggleReviewed(selectedTopicId)}
                  className={`min-h-[42px] sm:min-h-0 px-3 py-1.5 rounded-lg text-[0.8125rem] font-semibold border transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#8B5CF6] ${
                    isReviewed
                      ? 'bg-[#FACC15]/25 border-[#FACC15] text-[#854D0E] dark:text-[#FACC15] hover:bg-[#FACC15]/35 dark:hover:bg-[#FACC15]/30'
                      : 'bg-[#FAF7F2] dark:bg-[#0B0B0F] border-[#E7E0D4] dark:border-[#282836] text-[#52505B] dark:text-[#A09EAB] hover:text-[#121216] dark:hover:text-[#FAF7F2] hover:bg-[#F2ECE1] dark:hover:bg-[#1E1E2B]'
                  }`}
                >
                  {isReviewed ? 'Reviewed ✓' : 'Mark Reviewed'}
                </button>
                <button
                  type="button"
                  onClick={() => onQuizTopic(selectedTopicId)}
                  className="min-h-[42px] sm:min-h-0 px-3.5 py-1.5 rounded-lg text-[0.8125rem] font-semibold bg-[#EA580C] hover:bg-[#C2410C] text-white dark:bg-[#F97316] dark:hover:bg-[#FB923C] dark:text-[#0B0B0F] transition-colors shadow-xs text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA580C] dark:focus-visible:ring-[#F97316]"
                >
                  Quiz Topic ({topicQuestionCounts[selectedTopicId]} Qs)
                </button>
              </div>
            </div>

            <h1 className="text-[1.375rem] sm:text-[1.625rem] font-bold leading-[1.22] tracking-[-0.02em] text-[#121216] dark:text-[#FAF7F2]">
              {currentTopic.title}
            </h1>
            <p className={`max-w-[65ch] ${bodyTextClass} text-[#2D2C36] dark:text-[#DBD8E3]`}>
              <RichText
                text={currentLecture.subtitle}
                mode="highlighter"
                searchQuery={normalizedQuery}
              />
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

          {/* Collapsible Learning Outcomes Banner */}
          <div className="rounded-xl border border-[#7C3AED]/20 dark:border-[#8B5CF6]/25 bg-[#7C3AED]/[0.04] dark:bg-[#8B5CF6]/[0.08] p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[0.8125rem] font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#C4B5FD]">
                Module Learning Objectives ({currentLecture.learningOutcomes.length})
              </h2>
              <button
                type="button"
                onClick={() => setObjectivesOpen((prev) => !prev)}
                className="px-2.5 py-1 rounded-md text-[0.75rem] font-semibold border border-[#7C3AED]/25 dark:border-[#8B5CF6]/30 bg-[#FFFFFF] dark:bg-[#15151D] text-[#6D28D9] dark:text-[#C4B5FD] hover:bg-[#FAF7F2] dark:hover:bg-[#1E1E2B] transition-colors"
              >
                {objectivesOpen ? 'Hide' : 'Show'}
              </button>
            </div>
            {objectivesOpen && (
              <ul className={`space-y-2.5 max-w-[65ch] ${bodyTextClass} text-[#1F1F26] dark:text-[#EFECE6]`}>
                {currentLecture.learningOutcomes.map((outcome, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-[0.65rem] h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C3AED] dark:bg-[#8B5CF6]" />
                    <span>
                      <RichText
                        text={outcome}
                        mode="highlighter"
                        searchQuery={normalizedQuery}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Mobile / Tablet Collapsible Section Jump Drawer */}
          <nav
            aria-label="Jump to Section"
            className="lg:hidden rounded-xl border border-[#E7E0D4] dark:border-[#282836] bg-[#FAF7F2] dark:bg-[#0F0F15] p-3.5 space-y-2.5"
          >
            <button
              type="button"
              onClick={() => setMobileOutlineOpen((prev) => !prev)}
              className="w-full flex items-center justify-between gap-2 text-left"
            >
              <span className="text-[0.8125rem] font-bold uppercase tracking-wider text-[#121216] dark:text-[#FAF7F2]">
                Jump to Section ({currentLecture.sections.length} sections)
              </span>
              <span className="flex items-center gap-2">
                {normalizedQuery && matchingSectionIds.size > 0 && (
                  <span className="text-[0.75rem] font-semibold text-[#047857] dark:text-[#A7F3D0]">
                    {matchingSectionIds.size} match{matchingSectionIds.size > 1 ? 'es' : ''}
                  </span>
                )}
                <span className="text-xs font-semibold text-[#52505B] dark:text-[#A09EAB]">
                  {mobileOutlineOpen ? '▲' : '▼'}
                </span>
              </span>
            </button>
            <div className={`${mobileOutlineOpen ? 'flex' : 'hidden'} flex-wrap gap-2 pt-1`}>
              {currentLecture.sections.map((section, idx) => {
                const isMatch = matchingSectionIds.has(section.id);
                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => handleJumpToSection(section.id)}
                    className={`px-3 py-1.5 rounded-lg text-[0.8125rem] font-medium border transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#8B5CF6] ${
                      isMatch
                        ? 'bg-[#10B981]/15 dark:bg-[#34D399]/20 border-[#10B981] dark:border-[#34D399] text-[#065F46] dark:text-[#A7F3D0] font-semibold'
                        : 'bg-[#FFFFFF] dark:bg-[#15151D] border-[#E7E0D4] dark:border-[#282836] text-[#121216] dark:text-[#FAF7F2] hover:bg-[#F2ECE1] dark:hover:bg-[#1E1E2B]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')} · {stripSectionNumber(section.title)}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Major Zero-Omission Content Sections */}
          <div className="space-y-8 sm:space-y-10">
            {currentLecture.sections.map((section, secIdx) => {
              const isMatch = matchingSectionIds.has(section.id);
              const isSpotlightedSection = Boolean(
                jumpTarget &&
                  jumpTarget.topicId === selectedTopicId &&
                  jumpTarget.sectionId === section.id
              );
              const spotlightElId =
                isSpotlightedSection && jumpTarget ? jumpTarget.elementId : undefined;
              const cleanTitle = stripSectionNumber(section.title);

              return (
                <section
                  key={section.id}
                  id={section.id}
                  className={`scroll-mt-24 space-y-5 sm:space-y-6 ${
                    secIdx > 0 ? 'pt-7 sm:pt-9 border-t border-[#E7E0D4] dark:border-[#282836]' : ''
                  } ${
                    isSpotlightedSection
                      ? 'rounded-xl ring-2 ring-[#7C3AED]/70 dark:ring-[#8B5CF6]/70 mx-0 p-3.5 sm:p-5 bg-[#7C3AED]/[0.025] dark:bg-[#8B5CF6]/[0.05]'
                      : isMatch
                      ? 'rounded-xl ring-2 ring-[#10B981]/45 dark:ring-[#34D399]/45 mx-0 p-3.5 sm:p-5 bg-[#10B981]/[0.03] dark:bg-[#10B981]/[0.05]'
                      : ''
                  }`}
                >
                  {isSpotlightedSection && jumpTarget && (
                    <div className="rounded-xl border border-[#7C3AED]/35 bg-[#7C3AED]/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3 dark:border-[#8B5CF6]/40 dark:bg-[#8B5CF6]/15">
                      <div className="min-w-0 space-y-1">
                        <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#DDD6FE]">
                          Jumped from {jumpTarget.fromTab === 'exam' ? 'Exam Review' : 'Practice Mode'}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 text-[0.875rem] font-semibold text-[#121216] dark:text-[#FAF7F2]">
                          <span className="inline-flex items-center rounded bg-[#FACC15] px-1.5 py-0.5 text-[0.6875rem] font-bold uppercase tracking-wider text-[#121216]">
                            {jumpTarget.partKindLabel}
                          </span>
                          <span>Exact Part: {jumpTarget.partLabel}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            programmaticScrollLockUntilRef.current = Date.now() + 900;
                            scrollToLectureElement(jumpTarget.elementId, jumpTarget.sectionId);
                          }}
                          className="px-2.5 py-1.5 rounded-lg text-[0.75rem] font-semibold border border-[#7C3AED]/30 bg-[#FFFFFF] text-[#6D28D9] hover:bg-[#FAF7F2] dark:border-[#8B5CF6]/35 dark:bg-[#15151D] dark:text-[#DDD6FE] dark:hover:bg-[#1E1E2B] transition-colors"
                        >
                          Re-center on Part
                        </button>
                        {onReturnToOrigin && (
                          <button
                            type="button"
                            onClick={onReturnToOrigin}
                            className="px-3 py-1.5 rounded-lg text-[0.75rem] font-semibold bg-[#7C3AED] text-white hover:bg-[#6D28D9] dark:bg-[#8B5CF6] dark:hover:bg-[#7C3AED] transition-colors"
                          >
                            ← Back to {jumpTarget.fromTab === 'exam' ? 'Exam Review' : 'Practice'}
                          </button>
                        )}
                        {onClearJumpTarget && (
                          <button
                            type="button"
                            onClick={onClearJumpTarget}
                            className="px-2.5 py-1.5 rounded-lg text-[0.75rem] font-semibold border border-[#E7E0D4] dark:border-[#282836] bg-[#FFFFFF] dark:bg-[#15151D] text-[#52505B] dark:text-[#A09EAB] hover:text-[#121216] dark:hover:text-[#FAF7F2] hover:bg-[#FAF7F2] dark:hover:bg-[#1E1E2B] transition-colors"
                          >
                            Dismiss
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                  {/* Numbered Editorial Section Heading */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md font-mono text-[0.75rem] font-bold bg-[#7C3AED]/10 dark:bg-[#8B5CF6]/20 text-[#6D28D9] dark:text-[#DDD6FE] border border-[#7C3AED]/20 dark:border-[#8B5CF6]/30">
                        {String(secIdx + 1).padStart(2, '0')}
                      </span>
                      <h2 className="text-[1.25rem] font-bold leading-[1.3] tracking-[-0.015em] text-[#121216] dark:text-[#FAF7F2]">
                        <RichText
                          text={cleanTitle}
                          mode="highlighter"
                          searchQuery={normalizedQuery}
                        />
                      </h2>
                    </div>
                    {section.badge && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.75rem] font-semibold bg-[#FAF7F2] dark:bg-[#0B0B0F] border border-[#E7E0D4] dark:border-[#282836] text-[#52505B] dark:text-[#A09EAB]">
                        {section.badge}
                      </span>
                    )}
                  </div>

                  {/* Narrative Explanations (max-w-65ch) */}
                  <div className="space-y-4">
                    {section.paragraphs.map((para, pIdx) => {
                      const paraId = `${section.id}--para-${pIdx}`;
                      const isParaSpotlighted = spotlightElId === paraId;

                      return (
                        <div
                          key={pIdx}
                          id={paraId}
                          className={`max-w-[65ch] transition-all ${
                            isParaSpotlighted
                              ? 'rounded-xl ring-2 ring-[#FACC15] bg-[#FEF9C3]/75 dark:bg-[#713F12]/35 p-4 shadow-sm space-y-1.5'
                              : ''
                          }`}
                        >
                          {isParaSpotlighted && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-[0.6875rem] font-bold uppercase tracking-wider bg-[#FACC15] text-[#121216]">
                              ★ Exact Part Referenced
                            </span>
                          )}
                          <p className={`${bodyTextClass} text-[#1F1F26] dark:text-[#EFECE6]`}>
                            <RichText
                              text={para}
                              mode="highlighter"
                              searchQuery={normalizedQuery}
                            />
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Organized Scannable Concept & Rule Cards */}
                  {section.rules && section.rules.length > 0 && (
                    <div className="space-y-3">
                      <p className="text-[0.75rem] font-bold uppercase tracking-wider text-[#6D28D9] dark:text-[#C4B5FD]">
                        Key Concepts & Rules
                      </p>
                      <div className="grid grid-cols-1 gap-3">
                        {section.rules.map((rule, rIdx) => {
                          const ruleId = `${section.id}--rule-${rIdx}`;
                          const isRuleSpotlighted = spotlightElId === ruleId;

                          return (
                            <div
                              key={rIdx}
                              id={ruleId}
                              className={`rounded-xl border p-4 sm:p-5 space-y-1.5 transition-all ${
                                isRuleSpotlighted
                                  ? 'border-[#FACC15] ring-2 ring-[#FACC15] bg-[#FEF9C3]/75 dark:bg-[#713F12]/35 border-l-4 border-l-[#FACC15] shadow-sm'
                                  : 'border-[#E7E0D4] dark:border-[#282836] bg-[#FAF7F2]/75 dark:bg-[#101017] border-l-[3px] border-l-[#7C3AED] dark:border-l-[#8B5CF6]'
                              }`}
                            >
                              <div className="flex flex-wrap items-center gap-2">
                                {isRuleSpotlighted && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[0.6875rem] font-bold uppercase tracking-wider bg-[#FACC15] text-[#121216]">
                                    ★ Exact Part Referenced
                                  </span>
                                )}
                                <h3 className="text-[0.9375rem] font-semibold leading-[1.4] text-[#121216] dark:text-[#FAF7F2]">
                                  <RichText
                                    text={rule.term}
                                    mode="highlighter"
                                    searchQuery={normalizedQuery}
                                  />
                                </h3>
                              </div>
                              <p
                                className={`max-w-[65ch] ${bodyTextClass} text-[#2D2C36] dark:text-[#DBD8E3]`}
                              >
                                <RichText
                                  text={rule.detail}
                                  mode="highlighter"
                                  searchQuery={normalizedQuery}
                                />
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Developer-Grade Annotated Worked Walkthroughs */}
                  {section.examples && section.examples.length > 0 && (
                    <div className="space-y-3">
                      <p className="text-[0.75rem] font-bold uppercase tracking-wider text-[#52505B] dark:text-[#A09EAB]">
                        Worked Walkthrough
                      </p>
                      <div className="space-y-5">
                        {section.examples.map((ex) => (
                          <CodeExampleCard
                            key={ex.id}
                            example={ex}
                            bodyTextClass={bodyTextClass}
                            searchQuery={normalizedQuery}
                            isSpotlighted={spotlightElId === ex.id}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Quick Reference Comparison Tables */}
                  {section.tables && section.tables.length > 0 && (
                    <div className="space-y-3">
                      <p className="text-[0.75rem] font-bold uppercase tracking-wider text-[#52505B] dark:text-[#A09EAB]">
                        Quick Reference Table
                      </p>
                      <div className="space-y-5">
                        {section.tables.map((table) => (
                          <ComparisonTableCard
                            key={table.id}
                            table={table}
                            searchQuery={normalizedQuery}
                            spotlightElementId={spotlightElId}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* High-Signal Callouts: Exam Traps (Pink) & Key Rules of Thumb (Yellow) */}
                  {section.callouts && section.callouts.length > 0 && (
                    <div className="space-y-4">
                      {section.callouts.map((callout) => (
                        <CalloutCard
                          key={callout.id}
                          callout={callout}
                          bodyTextClass={bodyTextClass}
                          searchQuery={normalizedQuery}
                          isSpotlighted={spotlightElId === callout.id}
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
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => onToggleReviewed(selectedTopicId)}
                  className={`min-h-[42px] sm:min-h-0 px-3.5 py-2 rounded-lg text-[0.875rem] font-semibold border transition-colors text-center ${
                    isReviewed
                      ? 'bg-[#FACC15] border-[#FACC15] text-[#121216] hover:bg-[#EAB308] dark:hover:bg-[#EAB308]'
                      : 'bg-[#FFFFFF] dark:bg-[#15151D] border-[#E7E0D4] dark:border-[#282836] text-[#121216] dark:text-[#FAF7F2] hover:bg-[#F2ECE1] dark:hover:bg-[#1E1E2B]'
                  }`}
                >
                  {isReviewed ? 'Reviewed ✓' : 'Mark Reviewed'}
                </button>
                <button
                  type="button"
                  onClick={() => onQuizTopic(selectedTopicId)}
                  className="min-h-[42px] sm:min-h-0 px-4 py-2 rounded-lg text-[0.875rem] font-semibold bg-[#EA580C] hover:bg-[#C2410C] text-white dark:bg-[#F97316] dark:hover:bg-[#FB923C] dark:text-[#0B0B0F] transition-colors text-center"
                >
                  Quiz This Topic →
                </button>
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3">
              {prevTopic ? (
                <button
                  type="button"
                  onClick={() => handleSelectTopic(prevTopic.id)}
                  className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2 rounded-lg border border-[#E7E0D4] dark:border-[#282836] bg-[#FAF7F2] dark:bg-[#0B0B0F] text-[0.875rem] font-medium text-[#121216] dark:text-[#FAF7F2] hover:border-[#7C3AED] dark:hover:border-[#8B5CF6] hover:bg-[#F2ECE1] dark:hover:bg-[#1E1E2B] transition-colors text-center sm:text-left"
                >
                  ← Previous: {prevTopic.title}
                </button>
              ) : (
                <div className="hidden sm:block" />
              )}
              {nextTopic ? (
                <button
                  type="button"
                  onClick={() => handleSelectTopic(nextTopic.id)}
                  className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2 rounded-lg border border-[#E7E0D4] dark:border-[#282836] bg-[#FAF7F2] dark:bg-[#0B0B0F] text-[0.875rem] font-medium text-[#121216] dark:text-[#FAF7F2] hover:border-[#7C3AED] dark:hover:border-[#8B5CF6] hover:bg-[#F2ECE1] dark:hover:bg-[#1E1E2B] transition-colors text-center sm:text-right"
                >
                  Next: {nextTopic.title} →
                </button>
              ) : (
                <div className="hidden sm:block" />
              )}
            </div>
          </footer>
        </article>
      </div>
    </div>
  );
};
