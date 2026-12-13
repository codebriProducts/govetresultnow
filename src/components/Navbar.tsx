import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  FileText,
  Home,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  Timer,
  X,
} from 'lucide-react';
import { ASSETS, EXAM_CATALOG } from '../data/examData';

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
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const navLinkClass = (isActive: boolean) =>
    `text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
      isActive
        ? 'text-rose-600 dark:text-amber-400 font-semibold'
        : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
    }`;

  const handleMobileTab = (tab: ActiveTab) => {
    onSelectTab(tab);
    setDrawerOpen(false);
  };

  const handleMobileExam = (examId: string) => {
    onOpenExamTrack(examId);
    setDrawerOpen(false);
  };

  const handleMobileSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSelectTab('practice');
    setDrawerOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-30 h-14 bg-white/95 dark:bg-[#0B0F17]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-[1220px] mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-4">
          {/* Zone 1: Hamburger (Mobile) + GovResultNow Logo & Wordmark */}
          <div className="flex items-center gap-2 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation sidebar"
              aria-expanded={drawerOpen}
              className="md:hidden min-w-[44px] min-h-[44px] -ml-1.5 rounded-md flex items-center justify-center text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('feed')}
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-md min-h-[40px]"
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
          </div>

          {/* Zone 2: Desktop Horizontal Exam Navigation */}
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
          <div className="flex items-center gap-2 shrink-0">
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
              className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[40px] sm:min-h-0 sm:py-1.5 rounded-md text-xs font-medium border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#121824] text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-slate-700" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE LEFT SIDEBAR DRAWER (Opens from Left via Hamburger) */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-200 ${
          drawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!drawerOpen}
      >
        {/* Backdrop */}
        <div
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Slide-in Left Sidebar Panel */}
        <aside
          aria-label="Mobile Navigation Sidebar"
          className={`relative h-full w-[300px] max-w-[85vw] bg-white dark:bg-[#0E131D] border-r border-slate-200 dark:border-slate-800 flex flex-col shadow-2xl transition-transform duration-200 ease-out ${
            drawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="h-14 px-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleMobileTab('feed')}
              className="flex items-center gap-2.5 cursor-pointer"
            >
              <img
                src={ASSETS.brandLogo}
                alt="GovResultNow logo"
                referrerPolicy="no-referrer"
                className="w-7 h-7 rounded-md object-cover border border-slate-200 dark:border-slate-700"
              />
              <span className="text-base font-bold text-slate-950 dark:text-white">
                GovResultNow
              </span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation sidebar"
              className="min-w-[44px] min-h-[44px] -mr-2 rounded-md flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-5">
            {/* Mobile Search */}
            <form onSubmit={handleMobileSearchSubmit} className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search PYQs..."
                  aria-label="Search PYQs"
                  className="w-full pl-8 pr-3 py-2.5 rounded-md text-xs bg-slate-100 dark:bg-[#121824] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-600 dark:focus:border-amber-400"
                />
              </div>
              <button
                type="submit"
                className="px-3 py-2.5 rounded-md text-xs font-semibold bg-slate-950 dark:bg-white text-white dark:text-slate-950 cursor-pointer shrink-0"
              >
                Go
              </button>
            </form>

            {/* Main Sections */}
            <div>
              <div className="px-2 text-[11px] font-bold tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                NAVIGATION
              </div>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => handleMobileTab('feed')}
                  className={`w-full min-h-[44px] px-3 rounded-md text-xs font-semibold flex items-center gap-3 transition-colors cursor-pointer ${
                    activeTab === 'feed'
                      ? 'bg-indigo-600 dark:bg-amber-400 text-white dark:text-slate-950'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Home className="w-4 h-4 shrink-0" />
                  <span>Home</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleMobileTab('practice')}
                  className={`w-full min-h-[44px] px-3 rounded-md text-xs font-semibold flex items-center gap-3 transition-colors cursor-pointer ${
                    activeTab === 'practice'
                      ? 'bg-indigo-600 dark:bg-amber-400 text-white dark:text-slate-950'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  <span>Previous Year Papers</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleMobileTab('mocks')}
                  className={`w-full min-h-[44px] px-3 rounded-md text-xs font-semibold flex items-center gap-3 transition-colors cursor-pointer ${
                    activeTab === 'mocks'
                      ? 'bg-indigo-600 dark:bg-amber-400 text-white dark:text-slate-950'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Timer className="w-4 h-4 shrink-0" />
                  <span>Mock Tests</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onRandomDrill();
                    setDrawerOpen(false);
                  }}
                  className="w-full min-h-[44px] px-3 rounded-md text-xs font-semibold flex items-center gap-3 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>Random PYQ Drill</span>
                </button>
              </div>
            </div>

            {/* Direct Exam Shortcuts */}
            <div>
              <div className="px-2 text-[11px] font-bold tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                GOVERNMENT EXAMS
              </div>
              <div className="space-y-1">
                {EXAM_CATALOG.map((exam) => (
                  <button
                    key={exam.id}
                    type="button"
                    onClick={() => handleMobileExam(exam.id)}
                    className="w-full min-h-[44px] px-3 rounded-md text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2.5 truncate">
                      <BookOpen className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{exam.name}</span>
                    </span>
                    <span className="text-[10px] font-mono-tabular text-slate-400 shrink-0">
                      {exam.subjects.length} subj
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Drawer Footer Theme Toggle */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              className="w-full min-h-[44px] px-3.5 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#121824] text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center justify-between cursor-pointer"
            >
              <span>Appearance</span>
              <span className="inline-flex items-center gap-1.5">
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    Light Mode
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-slate-700" />
                    Dark Mode
                  </>
                )}
              </span>
            </button>
          </div>
        </aside>
      </div>
    </>
  );
};
