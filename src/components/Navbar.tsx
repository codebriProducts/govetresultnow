import React from 'react';
import { Moon, Search, Sparkles, Sun } from 'lucide-react';
import { ASSETS } from '../data/examData';

export type ActiveTab = 'feed' | 'practice' | 'mocks';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onRandomDrill: () => void;
  onOpenExamTrack: (examId: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  onRandomDrill,
  onOpenExamTrack,
  searchQuery,
  onSearchChange,
  theme,
  onToggleTheme,
}) => {
  const navLinkClass = (isActive: boolean) =>
    `text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
      isActive
        ? 'text-rose-600 dark:text-amber-400 font-semibold'
        : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#0B0F17]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-[1220px] mx-auto h-15 px-4 sm:px-6 flex items-center justify-between gap-6">
        {/* Zone 1: GovResultNow Brand Logo + Single-Line Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('feed')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-md"
        >
          <img
            src={ASSETS.brandLogo}
            alt="GovResultNow logo"
            referrerPolicy="no-referrer"
            className="w-8 h-8 rounded-md object-cover border border-slate-200 dark:border-slate-700"
          />
          <span className="text-[17px] font-bold tracking-tight text-slate-950 dark:text-white">
            GovResultNow
          </span>
        </button>

        {/* Zone 2: Sarthaks-Style Clean Horizontal Exam Navigation (No Login/Q&A) */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-6">
          <button
            type="button"
            onClick={() => onSelectTab('mocks')}
            className={navLinkClass(activeTab === 'mocks')}
          >
            Mock Tests
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('practice')}
            className={navLinkClass(activeTab === 'practice')}
          >
            Previous Year Papers
          </button>

          <button
            type="button"
            onClick={onRandomDrill}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[12.5px] font-semibold bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Random Drill</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenExamTrack('upsc-cse')}
            className="text-[13px] font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            UPSC &amp; PCS
          </button>

          <button
            type="button"
            onClick={() => onOpenExamTrack('ssc-cgl')}
            className="hidden lg:inline-block text-[13px] font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            SSC &amp; Banking
          </button>
        </nav>

        {/* Zone 3: Search + Light/Dark Switch */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative hidden sm:block">
            <Search className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search PYQs..."
              aria-label="Search exams and PYQs"
              className="w-36 lg:w-48 pl-8 pr-3 py-1.5 rounded-md text-xs bg-slate-100 dark:bg-[#121824] border border-slate-200 dark:border-slate-800 focus:bg-white dark:focus:bg-[#0B0F17] focus:border-indigo-600 dark:focus:border-amber-400 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none transition-colors"
            />
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#121824] text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-slate-700" />
                <span>Dark</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0F17] px-4 py-1.5 flex items-center gap-4 overflow-x-auto">
        <button
          type="button"
          onClick={() => onSelectTab('feed')}
          className={`text-xs font-medium whitespace-nowrap shrink-0 py-1 ${
            activeTab === 'feed'
              ? 'text-rose-600 dark:text-amber-400 font-semibold'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          Home
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('mocks')}
          className={`text-xs font-medium whitespace-nowrap shrink-0 py-1 ${
            activeTab === 'mocks'
              ? 'text-rose-600 dark:text-amber-400 font-semibold'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          Mock Tests
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('practice')}
          className={`text-xs font-medium whitespace-nowrap shrink-0 py-1 ${
            activeTab === 'practice'
              ? 'text-rose-600 dark:text-amber-400 font-semibold'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          Previous Year Papers
        </button>
        <button
          type="button"
          onClick={onRandomDrill}
          className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 whitespace-nowrap shrink-0 py-1"
        >
          Random Drill
        </button>
      </div>
    </header>
  );
};
