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
    mobileLabel: string;
    icon: typeof BookOpen;
    badge?: number | string;
    badgeTone?: 'pink' | 'yellow';
  }> = [
    {
      id: 'lecture',
      label: 'Lecture',
      mobileLabel: 'Lecture',
      icon: FileText,
      badge: `${reviewedCount}/${totalTopics}`,
      badgeTone: 'yellow',
    },
    { id: 'practice', label: 'Practice', mobileLabel: 'Practice', icon: BookOpen },
    {
      id: 'exam',
      label: examInProgress ? 'Exam (Active)' : 'Mock Exam',
      mobileLabel: examInProgress ? 'Active' : 'Exam',
      icon: ClipboardCheck,
    },
    {
      id: 'progress',
      label: 'Progress',
      mobileLabel: 'Progress',
      icon: BarChart3,
      badge: weakCount > 0 ? weakCount : undefined,
      badgeTone: 'pink',
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#E7E0D4] bg-[#FFFFFF]/95 backdrop-blur transition-colors duration-200 supports-[backdrop-filter]:bg-[#FFFFFF]/85 dark:border-[#282836] dark:bg-[#15151D]/95 dark:supports-[backdrop-filter]:bg-[#15151D]/85">
      <div className="mx-auto flex max-w-6xl flex-col gap-2.5 px-3 py-2.5 sm:gap-3 sm:px-6 sm:py-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Brand & Title */}
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7C3AED] text-white shadow-sm shadow-[#7C3AED]/20 sm:h-10 sm:w-10 sm:rounded-xl dark:bg-[#8B5CF6]">
              <Dna className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-[1.0625rem] font-bold leading-[1.2] tracking-[-0.02em] text-[#121216] sm:text-[1.375rem] dark:text-[#FAF7F2]">
                Cytogenetics Reviewer
              </h1>
              <p className="hidden text-xs font-medium text-[#52505B] sm:block dark:text-[#A09EAB]">
                BS Medical Technology • 2nd Year Finals &amp; Concept Bank
              </p>
            </div>
          </div>

          {/* Mobile Status Chips + Theme Toggle */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
            <StreakBadge streak={currentStreak} compact />

            <div
              className="flex items-center gap-1 rounded-full border border-[#E7E0D4] bg-[#FAF7F2] px-2 py-1 text-xs font-semibold tracking-[0.04em] tabular-nums text-[#121216] sm:gap-1.5 sm:px-2.5 dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#FAF7F2]"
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
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7E0D4] bg-[#FFFFFF] text-[#52505B] transition-colors duration-200 hover:border-[#7C3AED]/50 hover:bg-[#7C3AED]/[0.06] hover:text-[#7C3AED] dark:border-[#282836] dark:bg-[#0B0B0F] dark:text-[#A09EAB] dark:hover:border-[#8B5CF6]/50 dark:hover:bg-[#1E1E2B] dark:hover:text-[#FACC15]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Navigation + Desktop Stats */}
        <div className="flex items-center justify-between gap-3 lg:justify-end">
          <nav
            aria-label="Primary navigation"
            className="grid flex-1 grid-cols-4 gap-1 rounded-xl bg-[#F2ECE1] p-1 sm:flex sm:flex-initial dark:bg-[#07070A]"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg px-1.5 py-1 text-[0.6875rem] font-semibold transition-all duration-200 sm:min-h-0 sm:flex-initial sm:flex-row sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-sm ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#7C3AED] shadow-xs ring-1 ring-[#7C3AED]/20 dark:bg-[#15151D] dark:text-[#C4B5FD] dark:ring-[#8B5CF6]/30'
                      : 'text-[#52505B] hover:text-[#121216] dark:text-[#A09EAB] dark:hover:text-[#FAF7F2]'
                  }`}
                >
                  <span className="flex items-center gap-1">
                    <Icon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                    {tab.badge !== undefined && (
                      <span
                        className={`inline-flex items-center justify-center rounded-full px-1 py-0.5 text-[0.625rem] font-semibold leading-none tracking-[0.02em] tabular-nums sm:hidden ${
                          tab.badgeTone === 'yellow'
                            ? 'bg-[#FACC15]/25 text-[#A16207] dark:bg-[#FACC15]/15 dark:text-[#FACC15]'
                            : 'bg-[#EC4899]/15 text-[#BE185D] dark:bg-[#F472B6]/20 dark:text-[#F472B6]'
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </span>
                  <span className="truncate sm:hidden">{tab.mobileLabel}</span>
                  <span className="hidden sm:inline">{tab.label}</span>
                  {tab.badge !== undefined && (
                    <span
                      className={`ml-0.5 hidden items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-semibold leading-none tracking-[0.04em] tabular-nums sm:inline-flex ${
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
