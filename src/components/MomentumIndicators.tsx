import { useId } from 'react';
import { Check, Flame, Sparkles } from 'lucide-react';

interface MomentumProgressBarProps {
  percentage: number;
  label?: string;
  rightLabel?: string;
  size?: 'sm' | 'md';
  showMilestoneBadge?: boolean;
  ariaLabel?: string;
}

export function MomentumProgressBar({
  percentage,
  label,
  rightLabel,
  size = 'md',
  showMilestoneBadge = false,
  ariaLabel = 'Completion progress',
}: MomentumProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(percentage)));
  const isComplete = clamped === 100;
  const isNearGoal = clamped >= 80 && clamped < 100;
  const heightClass = size === 'sm' ? 'h-2' : 'h-2.5';

  return (
    <div className="w-full">
      {(label || rightLabel || showMilestoneBadge) && (
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold tabular-nums text-[#52505B] dark:text-[#A09EAB]">
          <div className="flex items-center gap-2">
            {label && <span className="text-[#121216] dark:text-[#FAF7F2]">{label}</span>}
            {showMilestoneBadge && isNearGoal && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#FACC15]/70 bg-[#FACC15]/20 px-2 py-0.5 text-xs font-semibold tracking-[0.04em] text-[#A16207] dark:border-[#FACC15]/50 dark:bg-[#FACC15]/15 dark:text-[#FACC15]">
                <Sparkles className="h-3 w-3 text-[#A16207] dark:text-[#FACC15]" />
                <span>Almost there</span>
              </span>
            )}
            {showMilestoneBadge && isComplete && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#10B981]/50 bg-[#10B981]/10 px-2 py-0.5 text-xs font-semibold tracking-[0.04em] text-emerald-800 dark:border-[#10B981]/50 dark:bg-[#10B981]/15 dark:text-emerald-300">
                <Check className="h-3 w-3 text-[#10B981]" />
                <span>Complete</span>
              </span>
            )}
          </div>
          {rightLabel && <span className="tabular-nums">{rightLabel}</span>}
        </div>
      )}

      <div
        role="progressbar"
        aria-label={ariaLabel}
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        className={`relative w-full overflow-hidden rounded-full bg-[#E7E0D4]/85 dark:bg-[#282836] ${heightClass}`}
      >
        <div
          className={`h-full rounded-full transition-[width,background-color] duration-200 ease-out ${
            isComplete ? 'bg-[#10B981]' : 'bg-[#FACC15]'
          }`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

interface MasteryRingProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
  variant?: 'momentum' | 'emerald';
  ariaLabel?: string;
}

export function MasteryRing({
  percentage,
  size = 64,
  strokeWidth = 6,
  showLabel = false,
  variant = 'momentum',
  ariaLabel = 'Mastery progress',
}: MasteryRingProps) {
  const gradientId = useId();
  const clamped = Math.max(0, Math.min(100, Math.round(percentage)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (clamped / 100) * circumference;
  const useEmerald = variant === 'emerald' || clamped === 100;

  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${ariaLabel}: ${clamped}%`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            {useEmerald ? (
              <>
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#34D399" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="var(--primary)" />
                <stop offset="100%" stopColor="#FACC15" />
              </>
            )}
          </linearGradient>
        </defs>

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-[#E7E0D4] dark:stroke-[#282836]"
        />

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          stroke={`url(#${gradientId})`}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset] duration-200 ease-out"
        />
      </svg>

      {showLabel && (
        <span
          className={`absolute inset-0 flex items-center justify-center text-xs font-extrabold tracking-tight tabular-nums ${
            useEmerald
              ? 'text-emerald-700 dark:text-[#10B981]'
              : 'text-[#A16207] dark:text-[#FACC15]'
          }`}
        >
          {clamped}%
        </span>
      )}
    </div>
  );
}

interface StreakBadgeProps {
  streak: number;
  compact?: boolean;
}

export function StreakBadge({ streak, compact = false }: StreakBadgeProps) {
  if (streak <= 0) return null;

  const isHot = streak >= 3;

  return (
    <div
      key={streak}
      title="Current consecutive correct streak"
      className={`animate-streak-pop inline-flex items-center gap-1 rounded-full border text-xs font-semibold tracking-[0.04em] tabular-nums transition-colors duration-200 ${
        compact ? 'px-2 py-0.5' : 'px-2.5 py-1'
      } ${
        isHot
          ? 'border-[#FACC15] bg-[#FACC15] text-[#121216] shadow-xs dark:text-[#0B0B0F]'
          : 'border-[#FACC15]/70 bg-[#FACC15]/20 text-[#A16207] dark:border-[#FACC15]/50 dark:bg-[#FACC15]/15 dark:text-[#FACC15]'
      }`}
    >
      <Flame
        className={`shrink-0 ${compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} ${
          isHot
            ? 'fill-[#EA580C]/25 text-[#121216] dark:text-[#0B0B0F]'
            : 'text-[#A16207] dark:text-[#FACC15]'
        }`}
      />
      <span>{compact ? streak : `${streak} streak`}</span>
    </div>
  );
}
