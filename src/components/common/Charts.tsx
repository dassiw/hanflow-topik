import { useState } from 'react';
import type { DailyReviewLog } from '../../types';

export interface QuestionTimePoint {
  label: string;
  seconds: number;
  status: 'correct' | 'wrong' | 'skipped';
}

export function TimeSpentChart({ points }: { points: QuestionTimePoint[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  if (points.length === 0) return null;

  const maxSec = Math.max(10, ...points.map((p) => p.seconds));
  const avgSec = Math.round(
    points.reduce((acc, p) => acc + p.seconds, 0) / points.length
  );
  const avgBottomPercent = Math.min(92, Math.round((avgSec / maxSec) * 100));

  const barColors = {
    correct: 'bg-emerald-400 border-emerald-500',
    wrong: 'bg-rose-400 border-rose-500',
    skipped: 'bg-amber-300 border-amber-400',
  };

  const activePoint = selectedIndex !== null ? points[selectedIndex] : null;

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Time Spent per Question
          </h3>
          <p className="text-xs text-slate-500">
            Avg {avgSec}s per item · tap a bar for details
          </p>
        </div>
        {activePoint && (
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
            {activePoint.label}: {activePoint.seconds}s ({activePoint.status})
          </span>
        )}
      </div>

      <div className="relative h-36 pt-4 pb-6 px-1">
        {/* Average dashed line */}
        <div
          className="absolute left-0 right-0 border-t border-dashed border-slate-300 pointer-events-none z-0"
          style={{ bottom: `calc(${avgBottomPercent * 0.72}% + 24px)` }}
        >
          <span className="absolute right-0 -top-4 text-[10px] font-medium text-slate-400 bg-white px-1">
            avg {avgSec}s
          </span>
        </div>

        <div className="h-full flex items-end justify-between gap-1.5 relative z-10">
          {points.map((pt, idx) => {
            const pct = Math.max(10, Math.round((pt.seconds / maxSec) * 100));
            const isSelected = selectedIndex === idx;
            return (
              <button
                key={pt.label}
                type="button"
                onClick={() => setSelectedIndex(idx === selectedIndex ? null : idx)}
                className="flex-1 h-full flex flex-col items-center justify-end group cursor-pointer"
                title={`${pt.label}: ${pt.seconds}s`}
              >
                <span className="text-[10px] text-slate-500 font-medium mb-1">
                  {pt.seconds}s
                </span>
                <div
                  style={{ height: `${pct}%` }}
                  className={`w-full max-w-[26px] rounded-t-lg border transition-all ${
                    barColors[pt.status]
                  } ${isSelected ? 'ring-2 ring-blue-500 ring-offset-1' : 'opacity-90 group-hover:opacity-100'}`}
                />
                <span className="text-[10px] font-semibold text-slate-500 mt-1.5">
                  {pt.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-center gap-4 text-[11px] text-slate-500 pt-1">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Correct
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" /> Wrong
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-300" /> Skipped
        </span>
      </div>
    </div>
  );
}

export function WeeklyActivityChart({ logs }: { logs: DailyReviewLog[] }) {
  const recent = logs.slice(-7);
  const maxCount = Math.max(10, ...recent.map((l) => l.count));

  return (
    <div>
      <div className="h-36 flex items-end justify-between gap-2 pt-4">
        {recent.map((entry, idx) => {
          const isToday = idx === recent.length - 1;
          const pct = entry.count > 0 ? Math.max(12, Math.round((entry.count / maxCount) * 100)) : 6;
          const parsedDate = new Date(`${entry.date}T12:00:00`);
          const dayLabel = isToday
            ? 'Today'
            : parsedDate.toLocaleDateString('en-US', { weekday: 'short' });

          return (
            <div key={entry.date} className="flex-1 h-full flex flex-col items-center justify-end">
              <span
                className={`text-[11px] font-semibold mb-1 ${
                  isToday ? 'text-[#2563EB]' : 'text-slate-500'
                }`}
              >
                {entry.count}
              </span>
              <div
                style={{ height: `${pct}%` }}
                className={`w-full max-w-[30px] rounded-t-xl transition-all ${
                  isToday
                    ? 'bg-[#2563EB] shadow-[0_4px_12px_rgba(37,99,235,0.28)]'
                    : entry.count > 0
                    ? 'bg-[#DBEAFE] border border-[#BFDBFE]'
                    : 'bg-slate-100'
                }`}
              />
              <span
                className={`text-[10px] mt-1.5 font-semibold ${
                  isToday ? 'text-[#2563EB]' : 'text-slate-400'
                }`}
              >
                {dayLabel}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function MasteryDonut({
  percent,
  size = 92,
  strokeWidth = 9,
  color = '#059669',
  trackColor = '#E2E8F0',
  label,
}: {
  percent: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  label?: string;
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-bold text-slate-900 leading-none">{clamped}%</span>
        {label && <span className="text-[10px] font-medium text-slate-500 mt-0.5">{label}</span>}
      </div>
    </div>
  );
}
