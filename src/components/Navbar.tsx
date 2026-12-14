import React, { useEffect, useState } from 'react';
import {
  MdClose,
  MdDarkMode,
  MdDescription,
  MdHome,
  MdLightMode,
  MdMenu,
  MdMenuBook,
  MdSearch,
  MdTimer,
} from './MaterialIcons';
import { EXAM_CATALOG } from '../data/examData';
import { BrandMark } from './BrandMark';

export type ActiveTab = 'feed' | 'practice' | 'mocks';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenExamTrack: (examId: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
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
    `text-[13px] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 ${
      isActive
        ? 'text-[var(--text)] font-semibold border-b-2 border-[var(--brand)]'
        : 'text-[var(--text-muted)] font-medium hover:text-[var(--text)] border-b-2 border-transparent'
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
      <header className="sticky top-0 z-30 h-14 bg-[var(--bg)] border-b border-[var(--border)]">
        <div className="max-w-[1440px] mx-auto h-full px-3 sm:px-6 flex items-center justify-between gap-4">
          {/* Zone 1: Hamburger (Mobile) + Custom GovResultNow Wordmark */}
          <div className="flex items-center gap-2 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation sidebar"
              aria-expanded={drawerOpen}
              className="md:hidden min-w-[40px] min-h-[40px] -ml-1 flex items-center justify-center text-[var(--text)] hover:bg-[var(--surface)] transition-colors cursor-pointer rounded-[6px]"
            >
              <MdMenu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('feed')}
              className="flex items-center whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] rounded-[6px] py-1"
            >
              <BrandMark />
            </button>
          </div>

          {/* Zone 2: Desktop Horizontal Exam Navigation (Neutral Grey) */}
          <nav className="hidden md:flex items-center gap-6">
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
              onClick={() => onOpenExamTrack('upsc-cse')}
              className="text-[13px] font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 border-transparent"
            >
              UPSC &amp; PCS
            </button>

            <button
              type="button"
              onClick={() => onOpenExamTrack('ssc-cgl')}
              className="hidden lg:inline-block text-[13px] font-medium text-[var(--text-muted)] hover:text-[var(--text)] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 border-transparent"
            >
              SSC &amp; Banking
            </button>
          </nav>

          {/* Zone 3: Search + Light/Dark Switch */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="relative hidden sm:block">
              <MdSearch className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search PYQs..."
                aria-label="Search exams and PYQs"
                className="w-40 lg:w-52 pl-8 pr-3 py-1.5 text-[13px] bg-[var(--surface)] border border-[var(--border)] focus:bg-[var(--bg)] focus:border-[var(--brand)] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors rounded-[6px]"
              />
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[38px] sm:min-h-0 sm:py-1.5 text-[13px] font-medium border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-[6px]"
            >
              {theme === 'dark' ? (
                <>
                  <MdLightMode className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <MdDarkMode className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE LEFT SIDEBAR DRAWER */}
      <div
        className={`fixed inset-0 z-50 md:hidden transition-opacity duration-200 ${
          drawerOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!drawerOpen}
      >
        <div
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-[var(--scrim)]"
        />

        <aside
          aria-label="Mobile Navigation Sidebar"
          className={`relative h-full w-[300px] max-w-[85vw] bg-[var(--bg)] border-r border-[var(--border)] flex flex-col transition-transform duration-200 ease-out ${
            drawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="h-14 px-4 border-b border-[var(--border)] flex items-center justify-between gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleMobileTab('feed')}
              className="flex items-center cursor-pointer"
            >
              <BrandMark />
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation sidebar"
              className="min-w-[40px] min-h-[40px] -mr-1.5 flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--surface)] cursor-pointer rounded-[6px]"
            >
              <MdClose className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Mobile Search */}
            <form onSubmit={handleMobileSearchSubmit} className="flex items-center gap-2">
              <div className="relative flex-1">
                <MdSearch className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search PYQs..."
                  aria-label="Search PYQs"
                  className="w-full pl-8 pr-3 py-2 text-[13px] bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--brand)] rounded-[6px]"
                />
              </div>
              <button
                type="submit"
                className="px-3 py-2 text-[13px] font-medium bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-[var(--brand-text)] cursor-pointer shrink-0 rounded-[6px]"
              >
                Go
              </button>
            </form>

            {/* Main Sections */}
            <div>
              <div className="px-2 text-[11px] font-semibold tracking-wider uppercase text-[var(--text-muted)] mb-2">
                Navigation
              </div>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => handleMobileTab('feed')}
                  className={`w-full min-h-[40px] px-3 text-[13px] font-medium flex items-center gap-3 transition-colors cursor-pointer rounded-[6px] ${
                    activeTab === 'feed'
                      ? 'bg-[var(--brand)] text-[var(--brand-text)]'
                      : 'text-[var(--text)] hover:bg-[var(--surface)]'
                  }`}
                >
                  <MdHome className="w-4 h-4 shrink-0" />
                  <span>Home</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleMobileTab('practice')}
                  className={`w-full min-h-[40px] px-3 text-[13px] font-medium flex items-center gap-3 transition-colors cursor-pointer rounded-[6px] ${
                    activeTab === 'practice'
                      ? 'bg-[var(--brand)] text-[var(--brand-text)]'
                      : 'text-[var(--text)] hover:bg-[var(--surface)]'
                  }`}
                >
                  <MdDescription className="w-4 h-4 shrink-0" />
                  <span>Previous Year Papers</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleMobileTab('mocks')}
                  className={`w-full min-h-[40px] px-3 text-[13px] font-medium flex items-center gap-3 transition-colors cursor-pointer rounded-[6px] ${
                    activeTab === 'mocks'
                      ? 'bg-[var(--brand)] text-[var(--brand-text)]'
                      : 'text-[var(--text)] hover:bg-[var(--surface)]'
                  }`}
                >
                  <MdTimer className="w-4 h-4 shrink-0" />
                  <span>Mock Tests</span>
                </button>
              </div>
            </div>

            {/* Direct Exam Shortcuts */}
            <div>
              <div className="px-2 text-[11px] font-semibold tracking-wider uppercase text-[var(--text-muted)] mb-2">
                Government Exams
              </div>
              <div className="space-y-1">
                {EXAM_CATALOG.map((exam) => (
                  <button
                    key={exam.id}
                    type="button"
                    onClick={() => handleMobileExam(exam.id)}
                    className="w-full min-h-[40px] px-3 text-[13px] font-medium text-[var(--text)] hover:bg-[var(--surface)] flex items-center justify-between gap-2 cursor-pointer rounded-[6px]"
                  >
                    <span className="inline-flex items-center gap-2.5 truncate">
                      <MdMenuBook className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                      <span className="truncate">{exam.name}</span>
                    </span>
                    <span className="text-[12px] tabular-nums text-[var(--text-muted)] shrink-0">
                      {exam.subjects.length} subj
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Drawer Footer Theme Toggle */}
          <div className="p-4 border-t border-[var(--border)] shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              className="w-full min-h-[40px] px-3.5 border border-[var(--border)] bg-[var(--surface)] text-[13px] font-medium text-[var(--text)] flex items-center justify-between cursor-pointer rounded-[6px]"
            >
              <span>Appearance</span>
              <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                {theme === 'dark' ? (
                  <>
                    <MdLightMode className="w-3.5 h-3.5" />
                    Light Mode
                  </>
                ) : (
                  <>
                    <MdDarkMode className="w-3.5 h-3.5" />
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
