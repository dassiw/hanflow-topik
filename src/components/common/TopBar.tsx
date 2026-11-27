import React from 'react';

interface CircleIconButtonProps {
  onClick: () => void;
  label: string;
  active?: boolean;
  disabled?: boolean;
  tone?: 'default' | 'blue' | 'amber';
  children: React.ReactNode;
}

export function CircleIconButton({
  onClick,
  label,
  active = false,
  disabled = false,
  tone = 'default',
  children,
}: CircleIconButtonProps) {
  let toneClass =
    'bg-white text-slate-700 border-[#EAEDF3] hover:bg-slate-50';
  if (active && tone === 'amber') {
    toneClass = 'bg-[#FFFBEB] text-[#D97706] border-[#FCD34D]';
  } else if (active || tone === 'blue') {
    toneClass = 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]';
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className={`w-10 h-10 rounded-full border shadow-[0_2px_8px_rgba(15,23,42,0.05)] flex items-center justify-center transition-all active:scale-95 shrink-0 cursor-pointer disabled:opacity-40 disabled:pointer-events-none ${toneClass}`}
    >
      {children}
    </button>
  );
}

interface TopBarProps {
  left?: React.ReactNode;
  center?: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
}

export function TopBar({ left, center, right, className = '' }: TopBarProps) {
  return (
    <header
      className={`sticky top-0 z-30 bg-[#F5F6FA]/90 backdrop-blur-md px-4 pt-[calc(0.875rem+env(safe-area-inset-top))] pb-2.5 flex items-center justify-between gap-2 ${className}`}
    >
      <div className="flex items-center gap-2 min-w-0">{left}</div>
      {center && <div className="flex items-center justify-center min-w-0">{center}</div>}
      <div className="flex items-center gap-2 shrink-0">{right}</div>
    </header>
  );
}
