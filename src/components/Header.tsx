import { BarChart3, BookOpen, ClipboardCheck, Dna, Moon, Sun } from 'lucide-react';
import type { ThemeMode } from '../hooks/useTheme';
import type { AppTab } from '../types/quiz';
import { MasteryRing, StreakBadge } from './MomentumIndicators';

interface HeaderProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  masteredCount: number;
  totalQuestions: number;
  weakCount: number;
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
  }> = [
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
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur transition-colors duration-200 supports-[backdrop-filter]:bg-white/85 dark:border-[#334155] dark:bg-[#1E293B]/95 dark:supports-[backdrop-filter]:bg-[#1E293B]/85">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Brand & Title */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4F46E5] text-white shadow-sm shadow-indigo-500/20 dark:bg-[#6366F1]">
              <Dna className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-[1.25rem] font-bold leading-[1.25] tracking-[-0.02em] text-[#0F172A] sm:text-[1.5rem] dark:text-[#F8FAFC]">
                Cytogenetics Reviewer
              </h1>
              <p className="text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                BS Medical Technology • 2nd Year Finals &amp; Concept Bank
              </p>
            </div>
          </div>

          {/* Mobile Status Chips + Theme Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <StreakBadge streak={currentStreak} compact />

            <div
              className="flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold tracking-[0.04em] tabular-nums text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A]/70 dark:text-[#F8FAFC]"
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
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#475569] transition hover:border-[#4F46E5]/40 hover:text-[#4F46E5] dark:border-[#334155] dark:bg-[#0F172A]/70 dark:text-[#94A3B8] dark:hover:border-[#6366F1]/50 dark:hover:text-[#FBBF24]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Navigation + Desktop Stats */}
        <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
          <nav
            aria-label="Primary navigation"
            className="flex flex-1 items-center gap-1 rounded-xl bg-slate-100 p-1 sm:flex-initial dark:bg-[#0F172A]/75"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-all sm:flex-initial ${
                    isActive
                      ? 'bg-white text-[#4F46E5] shadow-xs dark:bg-[#1E293B] dark:text-indigo-300'
                      : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                  {tab.badge !== undefined && (
                    <span className="ml-0.5 inline-flex items-center justify-center rounded-full bg-rose-500/15 px-1.5 py-0.5 text-xs font-semibold leading-none tracking-[0.04em] tabular-nums text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">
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

            <div className="flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold tracking-[0.04em] tabular-nums text-[#0F172A] dark:border-[#334155] dark:bg-[#0F172A]/70 dark:text-[#F8FAFC]">
              <MasteryRing percentage={masteryPct} size={20} strokeWidth={3} />
              <span>
                {masteredCount}/{totalQuestions} mastered ({masteryPct}%)
              </span>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#475569] transition hover:border-[#4F46E5]/40 hover:bg-indigo-50/60 hover:text-[#4F46E5] dark:border-[#334155] dark:bg-[#0F172A]/70 dark:text-[#94A3B8] dark:hover:border-[#6366F1]/50 dark:hover:bg-[#1E293B] dark:hover:text-[#FBBF24]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
