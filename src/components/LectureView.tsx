import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Check,
  ChevronDown,
  Copy,
  Eye,
  EyeOff,
  PlayCircle,
  Search,
  Sparkles,
  Table2,
  Terminal,
  X,
} from 'lucide-react';
import { LECTURES_BY_TOPIC_ID } from '../data/lectures';
import { TOPICS, TOPICS_BY_ID } from '../data/topics';
import type { LectureCodeExample, TopicId, TopicLecture } from '../types/quiz';
import { MomentumProgressBar } from './MomentumIndicators';
import { RichText } from './RichText';

interface LectureViewProps {
  selectedTopicId: TopicId;
  onSelectTopic: (topicId: TopicId) => void;
  reviewedTopics: TopicId[];
  onToggleReviewed: (topicId: TopicId) => void;
  onQuizTopic: (topicId: TopicId) => void;
  topicQuestionCounts: Record<TopicId, number>;
}

function lectureMatchesQuery(topicId: TopicId, lecture: TopicLecture, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  const topic = TOPICS_BY_ID[topicId];
  const haystack = [
    topic.title,
    topic.shortTitle,
    topic.description,
    lecture.subtitle,
    ...lecture.sourceRefs,
    ...lecture.summary,
    ...lecture.keyTakeaways,
    ...lecture.examples.flatMap((ex) => [ex.title, ex.code, ex.output, ex.caption ?? '']),
    ...lecture.tables.flatMap((tbl) => [tbl.title, ...tbl.headers, ...tbl.rows.flat()]),
    ...lecture.examTraps.flatMap((trap) => [trap.title, trap.body]),
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(q);
}

interface ExampleCardProps {
  example: LectureCodeExample;
}

function ExampleCard({ example }: ExampleCardProps) {
  const [showOutput, setShowOutput] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setShowOutput(false);
    setCopied(false);
  }, [example.id]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(example.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-[#E7E0D4] bg-[#FAF7F2] transition-colors duration-200 dark:border-[#282836] dark:bg-[#0B0B0F]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7E0D4] bg-[#FFFFFF] px-4 py-2.5 dark:border-[#282836] dark:bg-[#15151D]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded bg-[#7C3AED]/10 px-2 py-0.5 font-mono text-xs font-semibold tracking-[0.04em] text-[#6D28D9] dark:bg-[#8B5CF6]/15 dark:text-[#C4B5FD]">
            {example.languageLabel}
          </span>
          <h4 className="text-sm font-bold text-[#121216] dark:text-[#FAF7F2]">{example.title}</h4>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-lg border border-[#E7E0D4] bg-[#FAF7F2] px-2.5 py-1 text-xs font-semibold tracking-[0.04em] text-[#52505B] transition-colors duration-200 hover:bg-[#F2ECE1] hover:text-[#121216] dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#A09EAB] dark:hover:bg-[#1E1E2B] dark:hover:text-[#FAF7F2]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#10B981]" />
                <span className="text-emerald-700 dark:text-[#10B981]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowOutput((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-[0.04em] transition-colors duration-200 ${
              showOutput
                ? 'border-[#7C3AED] bg-[rgba(124,58,237,0.10)] text-[#6D28D9] hover:bg-[#7C3AED]/15 dark:border-[#8B5CF6] dark:bg-[#8B5CF6]/20 dark:text-[#C4B5FD] dark:hover:bg-[#8B5CF6]/30'
                : 'border-[#E7E0D4] bg-[#FFFFFF] text-[#121216] hover:border-[#7C3AED]/50 hover:bg-[#FAF7F2] dark:border-[#282836] dark:bg-[#15151D] dark:text-[#FAF7F2] dark:hover:border-[#8B5CF6]/50 dark:hover:bg-[#1E1E2B]'
            }`}
          >
            {showOutput ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                <span>Hide Output</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                <span>Reveal Output</span>
              </>
            )}
          </button>
        </div>
      </div>

      <pre className="!m-0 !rounded-none !border-0 !bg-[#F2ECE1] px-4 py-3.5 font-mono text-[0.875rem] leading-[1.6] tracking-[0em] text-[#121216] dark:!bg-[#07070A] dark:text-[#FAF7F2]">
        <code>{example.code}</code>
      </pre>

      {showOutput && (
        <div className="animate-fade-slide border-t border-[#10B981]/35 bg-[#10B981]/10 px-4 py-3 dark:border-[#10B981]/40 dark:bg-[#10B981]/12">
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.04em] text-emerald-800 dark:text-emerald-300">
            Expected Output / Result
          </p>
          <pre className="!m-0 !rounded-lg !border-[#10B981]/30 !bg-[#FFFFFF]/80 px-3 py-2.5 font-mono text-[0.875rem] leading-[1.6] tracking-[0em] text-[#121216] dark:!bg-[#07070A] dark:text-[#FAF7F2]">
            <code>{example.output}</code>
          </pre>
        </div>
      )}

      {example.caption && (
        <div className="border-t border-[#E7E0D4]/80 bg-[#FFFFFF]/70 px-4 py-1.5 text-xs font-medium text-[#52505B] dark:border-[#282836] dark:bg-[#15151D]/60 dark:text-[#A09EAB]">
          {example.caption}
        </div>
      )}
    </div>
  );
}

export function LectureView({
  selectedTopicId,
  onSelectTopic,
  reviewedTopics,
  onToggleReviewed,
  onQuizTopic,
  topicQuestionCounts,
}: LectureViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredTopics = useMemo(() => {
    return TOPICS.filter((t) =>
      lectureMatchesQuery(t.id, LECTURES_BY_TOPIC_ID[t.id], searchQuery),
    );
  }, [searchQuery]);

  const activeTopic = TOPICS_BY_ID[selectedTopicId];
  const activeLecture = LECTURES_BY_TOPIC_ID[selectedTopicId];
  const isReviewed = reviewedTopics.includes(selectedTopicId);

  const currentIdx = TOPICS.findIndex((t) => t.id === selectedTopicId);
  const prevTopic = currentIdx > 0 ? TOPICS[currentIdx - 1] : null;
  const nextTopic = currentIdx < TOPICS.length - 1 ? TOPICS[currentIdx + 1] : null;

  const reviewedPct = Math.round((reviewedTopics.length / TOPICS.length) * 100);

  const handleSelect = (topicId: TopicId) => {
    onSelectTopic(topicId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
      {/* Left Column: Sticky Topic Sidebar (Collapsible on Mobile) */}
      <aside className="w-full lg:sticky lg:top-24 lg:w-72 lg:shrink-0">
        <div className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-4 shadow-xs transition-colors duration-200 dark:border-[#282836] dark:bg-[#15151D]">
          {/* Search Input */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52505B] dark:text-[#A09EAB]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics or terms..."
              aria-label="Search lecture topics or terms"
              className="w-full rounded-xl border border-[#E7E0D4] bg-[#F2ECE1]/70 py-2 pl-9 pr-8 text-sm font-medium text-[#121216] caret-[#7C3AED] placeholder:text-[#52505B]/75 outline-none transition-colors duration-200 focus:border-[#7C3AED] focus:bg-[#FFFFFF] focus:ring-2 focus:ring-[#7C3AED]/20 dark:border-[#282836] dark:bg-[#07070A] dark:text-[#FAF7F2] dark:caret-[#8B5CF6] dark:placeholder:text-[#A09EAB]/75 dark:focus:border-[#8B5CF6] dark:focus:bg-[#0B0B0F] dark:focus:ring-[#8B5CF6]/25"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#52505B] transition-colors duration-200 hover:bg-[#E7E0D4]/60 hover:text-[#121216] dark:text-[#A09EAB] dark:hover:bg-[#1E1E2B] dark:hover:text-[#FAF7F2]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Reviewed Progress */}
          <div className="mt-4 border-b border-[#E7E0D4]/70 pb-3.5 dark:border-[#282836]">
            <MomentumProgressBar
              percentage={reviewedPct}
              label="Lectures Reviewed"
              rightLabel={`${reviewedTopics.length}/${TOPICS.length}`}
              size="sm"
              ariaLabel="Reviewed lectures progress"
            />
          </div>

          {/* Mobile Collapse Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="mt-3 flex w-full items-center justify-between rounded-xl border border-[#E7E0D4] bg-[#FAF7F2] px-3.5 py-2.5 text-left text-xs font-semibold tracking-[0.04em] text-[#121216] transition-colors duration-200 hover:bg-[#F2ECE1] lg:hidden dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#FAF7F2] dark:hover:bg-[#1E1E2B]"
          >
            <span>Topic: {activeTopic.shortTitle}</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                mobileMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Topic List */}
          <nav
            aria-label="Lecture topics"
            className={`mt-3 space-y-1.5 ${mobileMenuOpen ? 'block' : 'hidden lg:block'}`}
          >
            {filteredTopics.length === 0 ? (
              <p className="py-4 text-center text-xs font-medium text-[#52505B] dark:text-[#A09EAB]">
                No topics match "{searchQuery}".
              </p>
            ) : (
              filteredTopics.map((topic) => {
                const isActive = topic.id === selectedTopicId;
                const topicReviewed = reviewedTopics.includes(topic.id);
                const idx = TOPICS.findIndex((t) => t.id === topic.id) + 1;

                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => handleSelect(topic.id)}
                    className={`flex w-full items-start justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition-colors duration-200 ${
                      isActive
                        ? 'border-[#7C3AED] bg-[rgba(124,58,237,0.10)] text-[#121216] ring-1 ring-[#7C3AED]/25 dark:border-[#8B5CF6] dark:bg-[#8B5CF6]/15 dark:text-[#FAF7F2]'
                        : 'border-transparent bg-transparent text-[#52505B] hover:border-[#E7E0D4] hover:bg-[#FAF7F2] hover:text-[#121216] dark:text-[#A09EAB] dark:hover:border-[#282836] dark:hover:bg-[#1E1E2B] dark:hover:text-[#FAF7F2]'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`font-mono text-xs font-semibold tabular-nums ${
                            isActive
                              ? 'text-[#7C3AED] dark:text-[#C4B5FD]'
                              : 'text-[#52505B] dark:text-[#A09EAB]'
                          }`}
                        >
                          0{idx}
                        </span>
                        <span className="truncate text-sm font-semibold">{topic.shortTitle}</span>
                      </div>
                      <p className="mt-0.5 text-xs font-medium tabular-nums text-[#52505B] dark:text-[#A09EAB]">
                        {topicQuestionCounts[topic.id] ?? 0} practice items
                      </p>
                    </div>

                    {topicReviewed && (
                      <span
                        title="Marked as reviewed"
                        className="mt-0.5 inline-flex shrink-0 items-center gap-1 rounded-full border border-[#FACC15]/70 bg-[#FACC15]/25 px-1.5 py-0.5 text-xs font-semibold tracking-[0.04em] text-[#A16207] dark:border-[#FACC15]/50 dark:bg-[#FACC15]/15 dark:text-[#FACC15]"
                      >
                        <Check className="h-3 w-3" />
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </nav>
        </div>
      </aside>

      {/* Right Column: Centered Reading Pane (65ch measure) */}
      <article className="min-w-0 flex-1 space-y-6">
        {/* Top Lecture Header Card */}
        <header className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-5 shadow-xs transition-colors duration-200 sm:p-7 dark:border-[#282836] dark:bg-[#15151D]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-[0.04em] ${activeTopic.badgeClass}`}
              >
                Module {currentIdx + 1} of {TOPICS.length}
              </span>
              {isReviewed && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#FACC15] bg-[#FACC15] px-2.5 py-0.5 text-xs font-semibold tracking-[0.04em] text-[#121216] dark:text-[#0B0B0F]">
                  <Check className="h-3.5 w-3.5" />
                  <span>Reviewed</span>
                </span>
              )}
            </div>

            <span className="text-xs font-semibold tracking-[0.04em] tabular-nums text-[#52505B] dark:text-[#A09EAB]">
              {topicQuestionCounts[selectedTopicId] ?? 0} quiz items linked
            </span>
          </div>

          <h2 className="mt-3 text-[1.25rem] font-bold leading-[1.25] tracking-[-0.02em] text-[#121216] sm:text-[1.5rem] dark:text-[#FAF7F2]">
            {activeTopic.title}
          </h2>
          <p className="mt-1.5 max-w-[65ch] text-[0.9375rem] font-normal leading-[1.65] tracking-[0.005em] text-[#52505B] dark:text-[#A09EAB]">
            {activeLecture.subtitle}
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            {activeLecture.sourceRefs.map((ref) => (
              <span
                key={ref}
                className="rounded-md border border-[#E7E0D4] bg-[#FAF7F2] px-2 py-0.5 text-xs font-semibold tracking-[0.04em] text-[#52505B] dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#A09EAB]"
              >
                {ref}
              </span>
            ))}
          </div>

          {/* Top Action Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7E0D4]/70 pt-4 dark:border-[#282836]">
            <button
              type="button"
              onClick={() => onToggleReviewed(selectedTopicId)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                isReviewed
                  ? 'border-[#FACC15] bg-[#FACC15]/25 text-[#A16207] hover:bg-[#FACC15]/35 dark:border-[#FACC15]/60 dark:bg-[#FACC15]/15 dark:text-[#FACC15] dark:hover:bg-[#FACC15]/25'
                  : 'border-[#E7E0D4] bg-[#FAF7F2] text-[#121216] hover:bg-[#F2ECE1] dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#FAF7F2] dark:hover:bg-[#1E1E2B]'
              }`}
            >
              <BookOpenCheck className="h-4 w-4" />
              <span>{isReviewed ? 'Reviewed ✓' : 'Mark as Reviewed'}</span>
            </button>

            <button
              type="button"
              onClick={() => onQuizTopic(selectedTopicId)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-4 py-2 text-sm font-bold text-[#FFFFFF] shadow-xs transition-colors duration-200 hover:bg-[#C2410C] dark:bg-[#F97316] dark:text-[#0B0B0F] dark:hover:bg-[#FB923C]"
            >
              <PlayCircle className="h-4 w-4" />
              <span>Quiz This Topic</span>
            </button>
          </div>
        </header>

        {/* Block 1: Core Concept Summary */}
        <section className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-5 shadow-xs transition-colors duration-200 sm:p-7 dark:border-[#282836] dark:bg-[#15151D]">
          <div className="flex items-center gap-2 border-b border-[#E7E0D4]/70 pb-3 dark:border-[#282836]">
            <Sparkles className="h-4 w-4 text-[#7C3AED] dark:text-[#8B5CF6]" />
            <h3 className="text-[1rem] font-semibold leading-[1.55] tracking-[-0.01em] text-[#121216] sm:text-[1.125rem] dark:text-[#FAF7F2]">
              1. Core Concept Summary
            </h3>
          </div>

          <div className="mt-4 max-w-[65ch] space-y-3.5 text-[0.9375rem] font-normal leading-[1.65] tracking-[0.005em] text-[#52505B] dark:text-[#A09EAB]">
            {activeLecture.summary.map((para, idx) => (
              <p key={idx}>
                <RichText text={para} />
              </p>
            ))}
          </div>

          <div className="mt-5 max-w-[65ch] rounded-xl border border-[#E7E0D4] bg-[#FAF7F2] p-4 dark:border-[#282836] dark:bg-[#0B0B0F]/60">
            <h4 className="text-xs font-semibold uppercase tracking-[0.04em] text-[#7C3AED] dark:text-[#C4B5FD]">
              Key Takeaways to Lock In
            </h4>
            <ul className="mt-2.5 space-y-2 text-[0.9375rem] font-normal leading-[1.6] tracking-[0.005em] text-[#121216] dark:text-[#FAF7F2]">
              {activeLecture.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C3AED] dark:bg-[#8B5CF6]" />
                  <span>
                    <RichText text={point} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Block 2: Syntax, Sequences & Worked Examples */}
        <section className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-5 shadow-xs transition-colors duration-200 sm:p-7 dark:border-[#282836] dark:bg-[#15151D]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7E0D4]/70 pb-3 dark:border-[#282836]">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-[#7C3AED] dark:text-[#8B5CF6]" />
              <h3 className="text-[1rem] font-semibold leading-[1.55] tracking-[-0.01em] text-[#121216] sm:text-[1.125rem] dark:text-[#FAF7F2]">
                2. Syntax &amp; Worked Examples
              </h3>
            </div>
            <span className="text-xs font-semibold tracking-[0.04em] text-[#52505B] dark:text-[#A09EAB]">
              Predict output before revealing
            </span>
          </div>

          <div className="mt-4 space-y-4">
            {activeLecture.examples.map((example) => (
              <ExampleCard key={example.id} example={example} />
            ))}
          </div>
        </section>

        {/* Block 3: Quick-Compare Tables */}
        <section className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-5 shadow-xs transition-colors duration-200 sm:p-7 dark:border-[#282836] dark:bg-[#15151D]">
          <div className="flex items-center gap-2 border-b border-[#E7E0D4]/70 pb-3 dark:border-[#282836]">
            <Table2 className="h-4 w-4 text-[#7C3AED] dark:text-[#8B5CF6]" />
            <h3 className="text-[1rem] font-semibold leading-[1.55] tracking-[-0.01em] text-[#121216] sm:text-[1.125rem] dark:text-[#FAF7F2]">
              3. Quick-Compare Tables
            </h3>
          </div>

          <div className="mt-4 space-y-6">
            {activeLecture.tables.map((table) => (
              <div key={table.id}>
                <h4 className="mb-2.5 text-sm font-bold text-[#121216] dark:text-[#FAF7F2]">
                  {table.title}
                </h4>
                <div className="overflow-x-auto rounded-xl border border-[#E7E0D4] dark:border-[#282836]">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#E7E0D4] bg-[#F2ECE1]/70 text-xs font-semibold uppercase tracking-[0.04em] text-[#52505B] dark:border-[#282836] dark:bg-[#07070A] dark:text-[#A09EAB]">
                        {table.headers.map((header) => (
                          <th key={header} className="px-4 py-2.5">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E7E0D4]/70 dark:divide-[#282836]">
                      {table.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={
                            rIdx % 2 === 1
                              ? 'bg-[#FAF7F2]/60 dark:bg-[#0B0B0F]/35'
                              : 'bg-[#FFFFFF] dark:bg-[#15151D]'
                          }
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-2.5 align-top text-[0.875rem] leading-[1.55] ${
                                cIdx === 0
                                  ? 'font-semibold text-[#121216] dark:text-[#FAF7F2]'
                                  : 'font-normal text-[#52505B] dark:text-[#A09EAB]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Block 4: Exam Trap Callouts */}
        <section className="rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-5 shadow-xs transition-colors duration-200 sm:p-7 dark:border-[#282836] dark:bg-[#15151D]">
          <div className="flex items-center gap-2 border-b border-[#E7E0D4]/70 pb-3 dark:border-[#282836]">
            <AlertTriangle className="h-4 w-4 text-[#EC4899] dark:text-[#F472B6]" />
            <h3 className="text-[1rem] font-semibold leading-[1.55] tracking-[-0.01em] text-[#121216] sm:text-[1.125rem] dark:text-[#FAF7F2]">
              4. Exam Trap Callouts
            </h3>
          </div>

          <div className="mt-4 space-y-3">
            {activeLecture.examTraps.map((trap) => (
              <div
                key={trap.id}
                className="rounded-xl border border-[#EC4899]/35 border-l-4 border-l-[#EC4899] bg-[#EC4899]/[0.07] p-4 dark:border-[#F472B6]/35 dark:border-l-[#F472B6] dark:bg-[#F472B6]/10"
              >
                <h4 className="text-sm font-bold text-[#BE185D] dark:text-[#F472B6]">
                  {trap.title}
                </h4>
                <p className="mt-1 max-w-[65ch] text-[0.9375rem] font-normal leading-[1.65] tracking-[0.005em] text-[#121216] dark:text-[#FAF7F2]">
                  <RichText text={trap.body} />
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Navigation & Sync Bar */}
        <footer className="flex flex-col gap-3 rounded-2xl border border-[#E7E0D4] bg-[#FFFFFF] p-4 shadow-xs transition-colors duration-200 sm:flex-row sm:items-center sm:justify-between dark:border-[#282836] dark:bg-[#15151D]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!prevTopic}
              onClick={() => prevTopic && handleSelect(prevTopic.id)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E0D4] bg-[#FAF7F2] px-3.5 py-2 text-sm font-semibold text-[#121216] transition-colors duration-200 hover:bg-[#F2ECE1] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#FAF7F2] dark:hover:bg-[#1E1E2B]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{prevTopic ? prevTopic.shortTitle : 'Start'}</span>
            </button>

            <button
              type="button"
              disabled={!nextTopic}
              onClick={() => nextTopic && handleSelect(nextTopic.id)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E0D4] bg-[#FAF7F2] px-3.5 py-2 text-sm font-semibold text-[#121216] transition-colors duration-200 hover:bg-[#F2ECE1] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#FAF7F2] dark:hover:bg-[#1E1E2B]"
            >
              <span>{nextTopic ? nextTopic.shortTitle : 'End'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleReviewed(selectedTopicId)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-colors duration-200 ${
                isReviewed
                  ? 'border-[#FACC15] bg-[#FACC15]/25 text-[#A16207] hover:bg-[#FACC15]/35 dark:border-[#FACC15]/60 dark:bg-[#FACC15]/15 dark:text-[#FACC15] dark:hover:bg-[#FACC15]/25'
                  : 'border-[#E7E0D4] bg-[#FAF7F2] text-[#121216] hover:bg-[#F2ECE1] dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#FAF7F2] dark:hover:bg-[#1E1E2B]'
              }`}
            >
              <BookOpenCheck className="h-4 w-4" />
              <span>{isReviewed ? 'Reviewed ✓' : 'Mark as Reviewed'}</span>
            </button>

            <button
              type="button"
              onClick={() => onQuizTopic(selectedTopicId)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-4 py-2 text-sm font-bold text-[#FFFFFF] shadow-xs transition-colors duration-200 hover:bg-[#C2410C] dark:bg-[#F97316] dark:text-[#0B0B0F] dark:hover:bg-[#FB923C]"
            >
              <PlayCircle className="h-4 w-4" />
              <span>Quiz This Topic</span>
            </button>
          </div>
        </footer>
      </article>
    </div>
  );
}
