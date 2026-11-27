import React from 'react';
import { BookOpen, ClipboardCheck, Layers, Settings } from 'lucide-react';
import type { AppTab } from '../../types';

interface AppShellProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  hideBottomBar?: boolean;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: AppTab; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'practice', label: 'Practice', Icon: ClipboardCheck },
  { id: 'flashcard', label: 'Flashcard', Icon: Layers },
  { id: 'learning', label: 'Learning', Icon: BookOpen },
  { id: 'settings', label: 'Settings', Icon: Settings },
];

export function AppShell({
  activeTab,
  onSelectTab,
  hideBottomBar = false,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-dvh w-full flex justify-center bg-[#E7EBF3] sm:py-4">
      <div className="w-full max-w-[430px] min-h-dvh sm:min-h-[calc(100dvh-2rem)] bg-[#F5F6FA] relative flex flex-col sm:rounded-[36px] sm:shadow-[0_20px_60px_rgba(15,23,42,0.12)] sm:border sm:border-white/80 overflow-x-clip">
        <main
          className={`flex-1 flex flex-col pt-[env(safe-area-inset-top)] ${
            hideBottomBar ? 'pb-[env(safe-area-inset-bottom)]' : 'pb-[calc(7rem+env(safe-area-inset-bottom))]'
          }`}
        >
          {children}
        </main>

        {!hideBottomBar && (
          <nav
            aria-label="Primary navigation"
            className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-[398px]"
          >
            <div className="bg-white/95 backdrop-blur-md border border-[#EAEDF3] rounded-full p-1.5 shadow-[0_10px_30px_rgba(15,23,42,0.10)] grid grid-cols-4 gap-1">
              {NAV_ITEMS.map(({ id, label, Icon }) => {
                const isActive = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectTab(id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex flex-col items-center justify-center py-2 px-1 rounded-full transition-all duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#EFF6FF] text-[#2563EB] shadow-[inset_0_0_0_1px_rgba(37,99,235,0.14)]'
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.25]' : 'stroke-[1.85]'}`} />
                    <span className={`text-[11px] mt-0.5 leading-none ${isActive ? 'font-semibold' : 'font-medium'}`}>
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}
