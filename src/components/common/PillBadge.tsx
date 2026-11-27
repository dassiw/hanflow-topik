import React from 'react';

export type PillTone = 'blue' | 'mint' | 'coral' | 'amber' | 'purple' | 'neutral';

const TONE_MAP: Record<PillTone, string> = {
  blue: 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]',
  mint: 'bg-[#ECFDF5] text-[#059669] border-[#6EE7B7]',
  coral: 'bg-[#FEF2F2] text-[#DC2626] border-[#FCA5A5]',
  amber: 'bg-[#FFFBEB] text-[#D97706] border-[#FCD34D]',
  purple: 'bg-[#F5F3FF] text-[#7C3AED] border-[#C4B5FD]',
  neutral: 'bg-slate-100 text-slate-600 border-slate-200',
};

interface PillBadgeProps {
  tone?: PillTone;
  children: React.ReactNode;
  className?: string;
}

export function PillBadge({
  tone = 'neutral',
  children,
  className = '',
}: PillBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border leading-tight ${TONE_MAP[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
