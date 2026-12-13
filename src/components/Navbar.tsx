import React from 'react';
import { Moon, Search, Sun } from 'lucide-react';
import { ASSETS } from '../data/examData';

export type ActiveTab = 'feed' | 'practice' | 'mocks';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  searchQuery,
  onSearchChange,
  theme,
  onToggleTheme,
}) => {
  const navLinkClass = (isActive: boolean) =>
    `relative py-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
      isActive
        ? 'text-slate-950 dark:text-white font-semibold'
        : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#0B0F17]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-[1360px] mx-auto h-14 px-4 sm:px-6 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={() => onSelectTab('feed')}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md"
        >
          <img
            src={ASSETS.officialEmblem}
            alt="SarkariRank emblem"
            referrerPolicy="no-referrer"
            className="w-7 h-7 rounded-md object-cover border border-slate-300 dark:border-slate-700"
          />
          <span className="text-[17px] font-bold tracking-tight text-slate-950 dark:text-white">
            SarkariRank
          </span>
        </button>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav className="hidden md:flex items-center gap-7">
          <button
            type="button"
            onClick={() => onSelectTab('feed')}
            className={navLinkClass(activeTab === 'feed')}
          >
            Home
            {activeTab === 'feed' && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-600 dark:bg-amber-400 rounded-t" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('practice')}
            className={navLinkClass(activeTab === 'practice')}
          >
            Practice PYQs
            {activeTab === 'practice' && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-600 dark:bg-amber-400 rounded-t" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('mocks')}
            className={navLinkClass(activeTab === 'mocks')}
          >
            Mock Arena
            {activeTab === 'mocks' && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-blue-600 dark:bg-amber-400 rounded-t" />
            )}
          </button>
        </nav>

        {/* Zone 3: Search + Theme Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative hidden sm:block">
            <Search className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search exams or PYQs..."
              aria-label="Search exams and PYQs"
              className="w-44 lg:w-60 pl-8 pr-3 py-1.5 rounded-md text-xs bg-slate-100 dark:bg-[#121824] border border-slate-200 dark:border-slate-800 focus:bg-white dark:focus:bg-[#0B0F17] focus:border-blue-600 dark:focus:border-amber-400 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none transition-colors"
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
      <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0F17] px-4 py-1.5 flex items-center gap-5 overflow-x-auto">
        {(['feed', 'practice', 'mocks'] as ActiveTab[]).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => onSelectTab(tab)}
            className={`text-xs font-medium whitespace-nowrap shrink-0 py-1 ${
              activeTab === tab
                ? 'text-blue-600 dark:text-amber-400 font-semibold'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {tab === 'mocks' ? 'Mock Arena' : tab === 'feed' ? 'Home' : 'Practice PYQs'}
          </button>
        ))}
      </div>
    </header>
  );
};
