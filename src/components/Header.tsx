import { BarChart3, BookOpen, ClipboardCheck, Dna, FileText, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';
import type { AppTab } from '../types/quiz';
import { MasteryRing, StreakBadge } from './MomentumIndicators';

interface HeaderProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  masteredCount: number;
  totalQuestions: number;
  weakCount: number;
  reviewedCount: number;
  totalTopics: number;
  currentStreak: number;
  examInProgress: boolean;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Header({
  activeTab,
  onSelectTab,
  masteredCount,
  totalQuestions,
  weakCount,
  reviewedCount,
  totalTopics,
  currentStreak,
  examInProgress,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const masteryPct = totalQuestions > 0 ? Math.round((masteredCount / totalQuestions) * 100) : 0;

  const tabs: Array<{
    id: AppTab;
    label: string;
    icon: typeof BookOpen;
    badge?: number | string;
    badgeTone?: 'pink' | 'yellow';
  }> = [
    {
      id: 'lecture',
      label: 'Lecture',
      icon: FileText,
      badge: `${reviewedCount}/${totalTopics}`,
      badgeTone: 'yellow',
    },
    { id: 'practice', label: 'Practice', icon: BookOpen },
    {
      id: 'exam',
      label: examInProgress ? 'Exam (Active)' : 'Mock Exam',
      icon: ClipboardCheck,
    },
    {
      id: 'progress',
      label: 'Progress',
      icon: BarChart3,
      badge: weakCount > 0 ? weakCount : undefined,
      badgeTone: 'pink',
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#E7E0D4] bg-[#FFFFFF]/95 backdrop-blur transition-colors duration-200 supports-[backdrop-filter]:bg-[#FFFFFF]/85 dark:border-[#282836] dark:bg-[#15151D]/95 dark:supports-[backdrop-filter]:bg-[#15151D]/85">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Brand & Title */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED] text-white shadow-sm shadow-[#7C3AED]/20 dark:bg-[#8B5CF6]">
              <Dna className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-[1.25rem] font-bold leading-[1.25] tracking-[-0.02em] text-[#121216] sm:text-[1.5rem] dark:text-[#FAF7F2]">
                Cytogenetics Reviewer
              </h1>
              <p className="text-xs font-medium text-[#52505B] dark:text-[#A09EAB]">
                BS Medical Technology • 2nd Year Finals &amp; Concept Bank
              </p>
            </div>
          </div>

          {/* Mobile Status Chips + Theme Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <StreakBadge streak={currentStreak} compact />

            <div
              className="flex items-center gap-1.5 rounded-full border border-[#E7E0D4] bg-[#FAF7F2] px-2.5 py-1 text-xs font-semibold tracking-[0.04em] tabular-nums text-[#121216] dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#FAF7F2]"
              title={`${masteredCount}/${totalQuestions} mastered (${masteryPct}%)`}
            >
              <MasteryRing percentage={masteryPct} size={18} strokeWidth={2.5} />
              <span>
                {masteredCount}/{totalQuestions}
              </span>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E7E0D4] bg-[#FFFFFF] text-[#52505B] transition-colors duration-200 hover:border-[#7C3AED]/50 hover:bg-[#7C3AED]/[0.06] hover:text-[#7C3AED] dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#A09EAB] dark:hover:border-[#8B5CF6]/50 dark:hover:bg-[#1E1E2B] dark:hover:text-[#FACC15]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Navigation + Desktop Stats */}
        <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
          <nav
            aria-label="Primary navigation"
            className="flex flex-1 items-center gap-1 rounded-xl bg-[#F2ECE1] p-1 sm:flex-initial dark:bg-[#07070A]"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-all duration-200 sm:flex-initial ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#7C3AED] shadow-xs ring-1 ring-[#7C3AED]/20 dark:bg-[#15151D] dark:text-[#C4B5FD] dark:ring-[#8B5CF6]/30'
                      : 'text-[#52505B] hover:text-[#121216] dark:text-[#A09EAB] dark:hover:text-[#FAF7F2]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                  {tab.badge !== undefined && (
                    <span
                      className={`ml-0.5 inline-flex items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-semibold leading-none tracking-[0.04em] tabular-nums ${
                        tab.badgeTone === 'yellow'
                          ? 'bg-[#FACC15]/25 text-[#A16207] dark:bg-[#FACC15]/15 dark:text-[#FACC15]'
                          : 'bg-[#EC4899]/15 text-[#BE185D] dark:bg-[#F472B6]/20 dark:text-[#F472B6]'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Mastery, Streak & Theme Toggle */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <StreakBadge streak={currentStreak} />

            <div className="flex items-center gap-2 rounded-full border border-[#E7E0D4] bg-[#FAF7F2] px-3 py-1 text-xs font-semibold tracking-[0.04em] tabular-nums text-[#121216] dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#FAF7F2]">
              <MasteryRing percentage={masteryPct} size={20} strokeWidth={3} />
              <span>
                {masteredCount}/{totalQuestions} mastered{' '}
                <span className="text-[#A16207] dark:text-[#FACC15]">({masteryPct}%)</span>
              </span>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E0D4] bg-[#FFFFFF] text-[#52505B] transition-colors duration-200 hover:border-[#7C3AED]/50 hover:bg-[#7C3AED]/[0.06] hover:text-[#7C3AED] dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#A09EAB] dark:hover:border-[#8B5CF6]/50 dark:hover:bg-[#1E1E2B] dark:hover:text-[#FACC15]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
