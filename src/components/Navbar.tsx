import React from 'react';
import { Search } from 'lucide-react';
import { ASSETS } from '../data/examData';

export type ActiveTab = 'feed' | 'practice' | 'mocks';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  searchQuery,
  onSearchChange,
}) => {
  const navLinkClass = (isActive: boolean) =>
    `relative py-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
      isActive ? 'text-neutral-900' : 'text-neutral-600 hover:text-neutral-900'
    }`;

  return (
    <header className="sticky top-0 z-30 h-14 bg-white border-b border-neutral-200">
      <div className="max-w-[1140px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-6">
        {/* Brand Wordmark + Navigation Links */}
        <div className="flex items-center gap-8 min-w-0">
          <button
            type="button"
            onClick={() => onSelectTab('feed')}
            className="flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded"
          >
            <img
              src={ASSETS.officialEmblem}
              alt="SarkariRank emblem"
              referrerPolicy="no-referrer"
              className="w-7 h-7 rounded-full object-cover border border-neutral-200"
            />
            <span className="text-[17px] font-bold tracking-tight text-neutral-900">
              SarkariRank
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-6">
            <button
              type="button"
              onClick={() => onSelectTab('feed')}
              className={navLinkClass(activeTab === 'feed')}
            >
              Home
              {activeTab === 'feed' && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-neutral-900" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('practice')}
              className={navLinkClass(activeTab === 'practice')}
            >
              Practice
              {activeTab === 'practice' && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-neutral-900" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('mocks')}
              className={navLinkClass(activeTab === 'mocks')}
            >
              Mock Tests
              {activeTab === 'mocks' && (
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-neutral-900" />
              )}
            </button>
          </nav>
        </div>

        {/* Search Input */}
        <div className="flex items-center shrink-0">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search exams, PYQs..."
              aria-label="Search exams, PYQs, and updates"
              className="w-44 sm:w-56 pl-8 pr-3 py-1.5 text-xs bg-neutral-100 hover:bg-neutral-200/70 focus:bg-white border border-transparent focus:border-neutral-300 rounded-full text-neutral-800 placeholder:text-neutral-500 focus:outline-none transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <div className="md:hidden border-t border-neutral-100 bg-white px-4 py-1.5 flex items-center gap-4 overflow-x-auto">
        {(['feed', 'practice', 'mocks'] as ActiveTab[]).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => onSelectTab(tab)}
            className={`text-xs font-medium capitalize whitespace-nowrap shrink-0 py-1 ${
              activeTab === tab ? 'text-neutral-900 font-semibold' : 'text-neutral-500'
            }`}
          >
            {tab === 'mocks' ? 'Mock Tests' : tab === 'feed' ? 'Home' : tab}
          </button>
        ))}
      </div>
    </header>
  );
};
