import React, { useEffect, useRef, useState } from 'react';
import {
  MdArrowForward,
  MdClose,
  MdDarkMode,
  MdDescription,
  MdExpandMore,
  MdHome,
  MdLightMode,
  MdMenu,
  MdMenuBook,
  MdSearch,
  MdTimer,
} from './MaterialIcons';
import { EXAM_CATALOG } from '../data/examData';
import { BrandMark } from './BrandMark';

export type ActiveTab = 'feed' | 'exams' | 'practice' | 'mocks';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenExamTrack: (examId: string) => void;
  onSearchSubmit?: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const DROPDOWN_EXAMS = EXAM_CATALOG.slice(0, 8);

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  onOpenExamTrack,
  onSearchSubmit,
  searchQuery,
  onSearchChange,
  theme,
  onToggleTheme,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [examsMenuOpen, setExamsMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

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

  useEffect(() => {
    if (!examsMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setExamsMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExamsMenuOpen(false);
    };
    window.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [examsMenuOpen]);

  const navLinkClass = (isActive: boolean) =>
    `text-[13px] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 ${
      isActive
        ? 'text-[var(--text)] font-semibold border-b-2 border-[var(--accent)]'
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
          {/* Zone 1: Hamburger (Mobile) + GovResultNow Wordmark */}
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
              onClick={() => {
                setExamsMenuOpen(false);
                onSelectTab('feed');
              }}
              className="flex items-center whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] rounded-[6px] py-1"
            >
              <BrandMark />
            </button>
          </div>

          {/* Zone 2: Desktop Navigation with Exams Dropdown Menu */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              type="button"
              onClick={() => {
                setExamsMenuOpen(false);
                onSelectTab('feed');
              }}
              className={navLinkClass(activeTab === 'feed')}
            >
              Home
            </button>

            {/* Dropdown Menu (Matching Screenshot Style, Zero Login/Sign Up) */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setExamsMenuOpen((prev) => !prev)}
                aria-expanded={examsMenuOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 text-[13px] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
                  examsMenuOpen || activeTab === 'exams'
                    ? 'text-[var(--text)] font-semibold border-[var(--accent)]'
                    : 'text-[var(--text-muted)] font-medium hover:text-[var(--text)] border-transparent'
                }`}
              >
                <span>Exams</span>
                <MdExpandMore
                  className={`w-4 h-4 transition-transform duration-150 ${
                    examsMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {examsMenuOpen && (
                <div
                  role="menu"
                  aria-label="Government Exam Tracks"
                  className="absolute left-0 top-full mt-2 w-[320px] bg-[var(--card)] border border-[var(--border)] rounded-[12px] shadow-[var(--card-shadow)] p-2 z-50"
                >
                  <div className="px-2.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase text-[var(--muted)]">
                    Popular Govt Exams
                  </div>
                  <div className="divide-y divide-[var(--row-divider)]">
                    {DROPDOWN_EXAMS.map((exam) => (
                      <button
                        key={exam.id}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setExamsMenuOpen(false);
                          onOpenExamTrack(exam.id);
                        }}
                        className="w-full px-2.5 py-2 text-left hover:bg-[var(--surface)] transition-colors flex items-center justify-between gap-2 cursor-pointer rounded-[6px]"
                      >
                        <div className="min-w-0">
                          <div className="text-[13px] font-medium text-[var(--text)] truncate">
                            {exam.name}
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)] truncate">
                            {exam.authority.split('·')[0].trim()}
                          </div>
                        </div>
                        <MdArrowForward className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                      </button>
                    ))}
                  </div>
                  <div className="mt-1.5 pt-1.5 border-t border-[var(--border)]">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setExamsMenuOpen(false);
                        onSelectTab('exams');
                      }}
                      className="w-full px-2.5 py-2 text-[12px] font-semibold text-[var(--accent)] hover:bg-[var(--accent-soft)] flex items-center justify-between cursor-pointer rounded-[6px]"
                    >
                      <span>View all {EXAM_CATALOG.length} govt exams</span>
                      <MdArrowForward className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setExamsMenuOpen(false);
                onSelectTab('practice');
              }}
              className={navLinkClass(activeTab === 'practice')}
            >
              Previous Year Papers
            </button>

            <button
              type="button"
              onClick={() => {
                setExamsMenuOpen(false);
                onSelectTab('mocks');
              }}
              className={navLinkClass(activeTab === 'mocks')}
            >
              Mock Tests
            </button>
          </nav>

          {/* Zone 3: Search + Theme Toggle + Primary Action (NO Login / Sign Up) */}
          <div className="flex items-center gap-2 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSearchSubmit?.();
              }}
              className="relative hidden lg:block"
            >
              <MdSearch className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search PYQs..."
                aria-label="Search exams and PYQs"
                className="w-40 xl:w-48 pl-8 pr-3 py-1.5 text-[13px] bg-[var(--card)] border border-[var(--border)] focus:border-[var(--accent)] text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none transition-colors rounded-[6px]"
              />
            </form>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex items-center justify-center gap-1.5 px-2.5 min-h-[36px] sm:min-h-0 sm:py-1.5 text-[13px] font-medium border border-[var(--border)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--ink)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-[6px] shadow-[var(--card-shadow)]"
            >
              {theme === 'dark' ? (
                <>
                  <MdLightMode className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <MdDarkMode className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setExamsMenuOpen(false);
                onSelectTab('practice');
              }}
              className="hidden sm:inline-flex items-center px-3.5 py-1.5 text-[13px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-[6px]"
            >
              Practice PYQs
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
                  onClick={() => handleMobileTab('exams')}
                  className={`w-full min-h-[40px] px-3 text-[13px] font-medium flex items-center gap-3 transition-colors cursor-pointer rounded-[6px] ${
                    activeTab === 'exams'
                      ? 'bg-[var(--brand)] text-[var(--brand-text)]'
                      : 'text-[var(--text)] hover:bg-[var(--surface)]'
                  }`}
                >
                  <MdMenuBook className="w-4 h-4 shrink-0" />
                  <span>All Govt Exams</span>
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
