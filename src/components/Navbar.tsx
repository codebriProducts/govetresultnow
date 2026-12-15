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
import { EXAM_DIRECTORY_CATEGORIES } from '../data/examDirectory';
import { BrandMark } from './BrandMark';
import { ExamEmblem } from './ExamEmblem';

export type ActiveTab = 'feed' | 'exams' | 'practice' | 'mocks';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenExamTrack: (examId: string, mode?: 'chapter' | 'paper') => void;
  onSelectCategory?: (categoryId: string) => void;
  onSearchSubmit?: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  onOpenExamTrack,
  onSelectCategory,
  onSearchSubmit,
  searchQuery,
  onSearchChange,
  theme,
  onToggleTheme,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openCategoryId, setOpenCategoryId] = useState<string | null>(null);
  const [expandedMobileCatId, setExpandedMobileCatId] = useState<string | null>('jee');
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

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
    if (!openCategoryId && !searchOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenCategoryId(null);
        setSearchOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenCategoryId(null);
        setSearchOpen(false);
      }
    };
    window.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, [openCategoryId, searchOpen]);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 20);
    }
  }, [searchOpen]);

  const handleMobileTab = (tab: ActiveTab) => {
    onSelectTab(tab);
    setDrawerOpen(false);
  };

  const handleMobileExam = (examId: string) => {
    onOpenExamTrack(examId, 'chapter');
    setDrawerOpen(false);
  };

  const handleMobileSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSelectTab('practice');
    setDrawerOpen(false);
  };

  return (
    <>
      <header
        ref={navRef}
        className="sticky top-0 z-30 h-14 bg-[var(--bg)] border-b border-[var(--border)] print:hidden"
      >
        <div className="max-w-[1380px] mx-auto h-full px-3 sm:px-5 flex items-center justify-between gap-3">
          {/* Left: Hamburger (< lg) + Brand + Category Dropdowns */}
          <div className="flex items-center gap-2 xl:gap-4 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation sidebar"
              aria-expanded={drawerOpen}
              className="lg:hidden min-w-[40px] min-h-[40px] -ml-1 flex items-center justify-center text-[var(--ink)] hover:bg-[var(--bg-alt)] transition-colors cursor-pointer rounded-[6px]"
            >
              <MdMenu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => {
                setOpenCategoryId(null);
                onSelectTab('feed');
              }}
              className="flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer rounded-[6px] py-1 pr-1"
            >
              <BrandMark />
            </button>

            {/* Desktop Category Dropdowns matching screenshot */}
            <nav
              aria-label="Exam categories"
              className="hidden lg:flex items-center gap-0.5 xl:gap-1"
            >
              {EXAM_DIRECTORY_CATEGORIES.map((category) => {
                const isOpen = openCategoryId === category.id;
                return (
                  <div key={category.id} className="relative">
                    <button
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        setOpenCategoryId((prev) =>
                          prev === category.id ? null : category.id
                        );
                      }}
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      className={`inline-flex items-center gap-0.5 px-2 xl:px-2.5 py-1.5 text-[12.5px] xl:text-[13px] rounded-[6px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isOpen
                          ? 'bg-[var(--bg-alt)] text-[var(--ink)] font-semibold'
                          : 'text-[var(--body)] font-medium hover:text-[var(--ink)] hover:bg-[var(--bg-alt)]'
                      }`}
                    >
                      <span>{category.shortLabel}</span>
                      <MdExpandMore
                        className={`w-3.5 h-3.5 text-[var(--muted)] transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[var(--ink)]' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div
                        role="menu"
                        aria-label={`${category.title} exams`}
                        className="absolute left-0 top-full mt-2 w-[300px] sm:w-[320px] bg-[var(--card)] border border-[var(--border)] rounded-[10px] shadow-[var(--float-shadow)] p-2 z-50"
                      >
                        <div className="px-2.5 py-1.5 flex items-center justify-between gap-2 border-b border-[var(--divider)] mb-1">
                          <span className="text-[11px] font-semibold tracking-[0.06em] uppercase text-[var(--muted)] truncate">
                            {category.title}
                          </span>
                          <span className="text-[11px] tabular-nums text-[var(--faint)] shrink-0">
                            {category.exams.length}
                          </span>
                        </div>

                        <div className="max-h-[320px] overflow-y-auto divide-y divide-[var(--divider)]">
                          {category.exams.map((exam) => (
                            <div
                              key={exam.id}
                              className="py-1.5 px-2 rounded-[6px] hover:bg-[var(--bg-alt)] flex items-center justify-between gap-2 transition-colors"
                            >
                              <button
                                type="button"
                                role="menuitem"
                                onClick={() => {
                                  setOpenCategoryId(null);
                                  onOpenExamTrack(exam.catalogExamId, 'chapter');
                                }}
                                className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
                              >
                                <ExamEmblem
                                  exam={exam}
                                  categoryId={category.id}
                                  size="sm"
                                />
                                <div className="min-w-0">
                                  <div className="text-[13px] font-medium text-[var(--ink)] truncate">
                                    {exam.name}
                                  </div>
                                  <div className="text-[11px] text-[var(--muted)] truncate">
                                    {exam.papersCount}
                                  </div>
                                </div>
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  setOpenCategoryId(null);
                                  onOpenExamTrack(exam.catalogExamId, 'paper');
                                }}
                                className="px-2 py-1 text-[11px] font-medium text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--bg)] border border-[var(--border)] rounded-[5px] whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                Papers
                              </button>
                            </div>
                          ))}
                        </div>

                        <div className="mt-1.5 pt-1.5 border-t border-[var(--border)] flex items-center justify-between gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setOpenCategoryId(null);
                              onSelectCategory?.(category.id);
                            }}
                            className="flex-1 px-2.5 py-1.5 text-[12px] font-semibold text-[var(--accent)] hover:bg-[var(--accent-soft)] flex items-center justify-between rounded-[6px] cursor-pointer"
                          >
                            <span>View {category.shortLabel}</span>
                            <MdArrowForward className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenCategoryId(null);
                              onSelectTab('mocks');
                            }}
                            className="px-2.5 py-1.5 text-[12px] font-medium text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bg-alt)] rounded-[6px] cursor-pointer whitespace-nowrap"
                          >
                            Mocks
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>

          {/* Right: Quick Search + Theme Toggle */}
          <div className="flex items-center gap-1.5 shrink-0 relative">
            <button
              type="button"
              onClick={() => {
                setOpenCategoryId(null);
                setSearchOpen((prev) => !prev);
              }}
              aria-label="Search PYQs"
              title="Search PYQs"
              className="hidden sm:inline-flex items-center justify-center w-9 h-9 text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bg-alt)] transition-colors cursor-pointer rounded-[6px]"
            >
              <MdSearch className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-9 h-9 text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bg-alt)] transition-colors shrink-0 cursor-pointer rounded-[6px]"
            >
              {theme === 'dark' ? (
                <MdLightMode className="w-[18px] h-[18px]" />
              ) : (
                <MdDarkMode className="w-[18px] h-[18px]" />
              )}
            </button>

            {searchOpen && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSearchOpen(false);
                  onSearchSubmit?.();
                }}
                className="absolute right-0 top-full mt-2 w-[300px] bg-[var(--card)] border border-[var(--border)] rounded-[10px] shadow-[var(--float-shadow)] p-2.5 flex items-center gap-2 z-50"
              >
                <div className="relative flex-1">
                  <MdSearch className="w-4 h-4 text-[var(--muted)] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search PYQs, exams, years..."
                    aria-label="Search exams and PYQs"
                    className="w-full pl-8 pr-2.5 py-1.5 text-[13px] bg-[var(--bg-alt)] border border-[var(--border)] focus:bg-[var(--bg)] focus:border-[var(--accent)] text-[var(--ink)] placeholder:text-[var(--muted)] rounded-[6px]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3 py-1.5 text-[12px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] rounded-[6px] cursor-pointer whitespace-nowrap"
                >
                  Search
                </button>
              </form>
            )}
          </div>
        </div>
      </header>

      {/* MOBILE / TABLET DRAWER (< lg) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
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
          className={`relative h-full w-[310px] max-w-[86vw] bg-[var(--bg)] border-r border-[var(--border)] flex flex-col transition-transform duration-200 ease-out ${
            drawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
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
              className="min-w-[40px] min-h-[40px] -mr-1.5 flex items-center justify-center text-[var(--muted)] hover:bg-[var(--bg-alt)] cursor-pointer rounded-[6px]"
            >
              <MdClose className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            <form onSubmit={handleMobileSearchSubmit} className="flex items-center gap-2">
              <div className="relative flex-1">
                <MdSearch className="w-3.5 h-3.5 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search PYQs..."
                  aria-label="Search PYQs"
                  className="w-full pl-8 pr-3 py-2 text-[13px] bg-[var(--bg-alt)] border border-[var(--border)] text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--accent)] rounded-[6px]"
                />
              </div>
              <button
                type="submit"
                className="px-3 py-2 text-[13px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] cursor-pointer shrink-0 rounded-[6px]"
              >
                Go
              </button>
            </form>

            <div>
              <div className="px-2 text-[11px] font-semibold tracking-wider uppercase text-[var(--muted)] mb-2">
                Navigation
              </div>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => handleMobileTab('feed')}
                  className={`w-full min-h-[40px] px-3 text-[13px] font-medium flex items-center gap-3 transition-colors cursor-pointer rounded-[6px] ${
                    activeTab === 'feed'
                      ? 'bg-[var(--brand)] text-[var(--brand-text)]'
                      : 'text-[var(--ink)] hover:bg-[var(--bg-alt)]'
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
                      : 'text-[var(--ink)] hover:bg-[var(--bg-alt)]'
                  }`}
                >
                  <MdMenuBook className="w-4 h-4 shrink-0" />
                  <span>All Exams Directory</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleMobileTab('practice')}
                  className={`w-full min-h-[40px] px-3 text-[13px] font-medium flex items-center gap-3 transition-colors cursor-pointer rounded-[6px] ${
                    activeTab === 'practice'
                      ? 'bg-[var(--brand)] text-[var(--brand-text)]'
                      : 'text-[var(--ink)] hover:bg-[var(--bg-alt)]'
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
                      : 'text-[var(--ink)] hover:bg-[var(--bg-alt)]'
                  }`}
                >
                  <MdTimer className="w-4 h-4 shrink-0" />
                  <span>Mock Tests</span>
                </button>
              </div>
            </div>

            <div>
              <div className="px-2 text-[11px] font-semibold tracking-wider uppercase text-[var(--muted)] mb-2">
                Exam Categories
              </div>
              <div className="space-y-1">
                {EXAM_DIRECTORY_CATEGORIES.map((category) => {
                  const expanded = expandedMobileCatId === category.id;
                  return (
                    <div
                      key={category.id}
                      className="border border-[var(--border)] rounded-[8px] overflow-hidden bg-[var(--card)]"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedMobileCatId((prev) =>
                            prev === category.id ? null : category.id
                          )
                        }
                        className="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-left text-[13px] font-medium text-[var(--ink)] hover:bg-[var(--bg-alt)] cursor-pointer"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: category.dotHex }}
                          />
                          <span className="truncate">{category.shortLabel}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-[var(--muted)] tabular-nums shrink-0">
                          {category.exams.length}
                          <MdExpandMore
                            className={`w-4 h-4 transition-transform ${
                              expanded ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </button>

                      {expanded && (
                        <div className="border-t border-[var(--divider)] bg-[var(--bg-alt)] divide-y divide-[var(--divider)]">
                          {category.exams.map((exam) => (
                            <button
                              key={exam.id}
                              type="button"
                              onClick={() => handleMobileExam(exam.catalogExamId)}
                              className="w-full px-3 py-2 text-left text-[12.5px] text-[var(--body)] hover:text-[var(--ink)] hover:bg-[var(--card)] flex items-center justify-between gap-2 cursor-pointer"
                            >
                              <span className="truncate">{exam.name}</span>
                              <MdArrowForward className="w-3.5 h-3.5 text-[var(--muted)] shrink-0" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-[var(--border)] shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              className="w-full min-h-[40px] px-3.5 border border-[var(--border)] bg-[var(--bg-alt)] text-[13px] font-medium text-[var(--ink)] flex items-center justify-between cursor-pointer rounded-[6px]"
            >
              <span>Appearance</span>
              <span className="inline-flex items-center gap-1.5 text-[var(--muted)]">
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
