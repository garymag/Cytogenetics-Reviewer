import { BarChart3, BookOpen, CheckCircle2, ClipboardCheck, Dna, Flame } from 'lucide-react';
import type { AppTab } from '../types/quiz';

interface HeaderProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  masteredCount: number;
  totalQuestions: number;
  weakCount: number;
  currentStreak: number;
  examInProgress: boolean;
}

export function Header({
  activeTab,
  onSelectTab,
  masteredCount,
  totalQuestions,
  weakCount,
  currentStreak,
  examInProgress,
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
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Brand & Title */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm">
              <Dna className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                Cytogenetics Reviewer
              </h1>
              <p className="text-xs font-medium text-slate-500">
                BS Medical Technology • 2nd Year Finals &amp; Concept Bank
              </p>
            </div>
          </div>

          {/* Compact mobile mastery chip */}
          <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 lg:hidden">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            <span>
              {masteredCount}/{totalQuestions}
            </span>
          </div>
        </div>

        {/* Navigation + Desktop Stats */}
        <div className="flex flex-wrap items-center justify-between gap-3 lg:justify-end">
          <nav
            aria-label="Primary navigation"
            className="flex flex-1 items-center gap-1 rounded-xl bg-slate-100 p-1 sm:flex-initial"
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
                      ? 'bg-white text-teal-800 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                  {tab.badge !== undefined && (
                    <span className="ml-0.5 inline-flex items-center justify-center rounded-full bg-rose-100 px-1.5 py-0.5 text-[11px] font-bold leading-none text-rose-700">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Mastery & Streak Indicators */}
          <div className="hidden items-center gap-2.5 lg:flex">
            {currentStreak > 0 && (
              <div
                title="Current consecutive correct streak"
                className="flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800"
              >
                <Flame className="h-3.5 w-3.5 text-amber-600" />
                <span>{currentStreak} streak</span>
              </div>
            )}

            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              <span>
                {masteredCount}/{totalQuestions} mastered ({masteryPct}%)
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
