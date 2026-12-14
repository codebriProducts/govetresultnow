import React, { useEffect, useMemo, useState } from 'react';
import {
  MdAccountBalance,
  MdBalance,
  MdClose,
  MdLayers,
  MdMenuBook,
  MdMenuOpen,
  MdSearch,
  MdShuffle,
  MdSwapVert,
  MdTune,
  MdViewSidebar,
} from './MaterialIcons';
import {
  EXAM_CATALOG,
  ExamInfo,
  PracticeQuestion,
  SubjectName,
} from '../data/examData';
import { AdSlot } from './AdSlot';

interface PracticeViewProps {
  questions: PracticeQuestion[];
  initialExamId?: string | null;
  initialSubject?: SubjectName | null;
  searchQuery: string;
  onOpenQuestion: (
    questionId: number,
    queue: PracticeQuestion[],
    contextLabel: string
  ) => void;
  onSelectExamRoute?: (examId: string | null) => void;
}

type YearFilter = 'All' | number;
type SortMode = 'id' | 'accuracy' | 'year';

const SUBJECT_ICON_MAP: Partial<Record<SubjectName, React.ReactNode>> = {
  'Indian Polity': <MdBalance className="w-3.5 h-3.5 shrink-0" />,
  'Modern History': <MdAccountBalance className="w-3.5 h-3.5 shrink-0" />,
  'Indian Economy': <MdLayers className="w-3.5 h-3.5 shrink-0" />,
  Geography: <MdMenuBook className="w-3.5 h-3.5 shrink-0" />,
};

export const PracticeView: React.FC<PracticeViewProps> = ({
  questions,
  initialExamId = null,
  initialSubject = null,
  searchQuery,
  onOpenQuestion,
  onSelectExamRoute,
}) => {
  const [selectedExam, setSelectedExam] = useState<ExamInfo | null>(() =>
    initialExamId ? EXAM_CATALOG.find((e) => e.id === initialExamId) ?? null : null
  );
  const [selectedSubject, setSelectedSubject] = useState<SubjectName | 'All'>(() =>
    initialSubject ?? 'All'
  );
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(true);
  const [mobileExamsOpen, setMobileExamsOpen] = useState(false);
  const [examListQuery, setExamListQuery] = useState('');

  const [localSearch, setLocalSearch] = useState('');
  const [yearFilter, setYearFilter] = useState<YearFilter>('All');
  const [sortMode, setSortMode] = useState<SortMode>('id');

  useEffect(() => {
    if (!initialExamId) {
      setSelectedExam(null);
      setSelectedSubject(initialSubject ?? 'All');
      return;
    }
    const found = EXAM_CATALOG.find((e) => e.id === initialExamId) ?? null;
    setSelectedExam(found);
    setSelectedSubject(initialSubject ?? 'All');
  }, [initialExamId, initialSubject]);

  useEffect(() => {
    if (!mobileExamsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileExamsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [mobileExamsOpen]);

  const handleSelectExam = (exam: ExamInfo | null) => {
    setSelectedExam(exam);
    setSelectedSubject('All');
    setMobileExamsOpen(false);
    onSelectExamRoute?.(exam?.id ?? null);
  };

  const handleSelectSubject = (subj: SubjectName | 'All') => {
    setSelectedSubject(subj);
  };

  const filteredExams = useMemo(() => {
    const q = examListQuery.trim().toLowerCase();
    if (!q) return EXAM_CATALOG;
    return EXAM_CATALOG.filter(
      (ex) =>
        ex.name.toLowerCase().includes(q) ||
        ex.authority.toLowerCase().includes(q) ||
        ex.subjects.some((s) => s.toLowerCase().includes(q))
    );
  }, [examListQuery]);

  const availableSubjects = useMemo<SubjectName[]>(() => {
    if (selectedExam) return selectedExam.subjects;
    return Array.from(new Set(questions.map((q) => q.subject)));
  }, [selectedExam, questions]);

  const availableYears = useMemo<number[]>(() => {
    const set = new Set(questions.map((q) => q.year));
    return Array.from(set).sort((a, b) => b - a);
  }, [questions]);

  const filteredQuestions = useMemo(() => {
    const combinedQuery = (localSearch || searchQuery).trim().toLowerCase();

    const list = questions.filter((q) => {
      const matchesExam =
        !selectedExam || selectedExam.subjects.includes(q.subject);
      const matchesSubject =
        selectedSubject === 'All' || q.subject === selectedSubject;
      const matchesYear = yearFilter === 'All' || q.year === yearFilter;
      const matchesSearch =
        !combinedQuery ||
        q.title.toLowerCase().includes(combinedQuery) ||
        q.question.toLowerCase().includes(combinedQuery) ||
        q.subject.toLowerCase().includes(combinedQuery) ||
        q.objective.toLowerCase().includes(combinedQuery) ||
        q.examRef.toLowerCase().includes(combinedQuery) ||
        String(q.year).includes(combinedQuery);

      return matchesExam && matchesSubject && matchesYear && matchesSearch;
    });

    return [...list].sort((a, b) => {
      if (sortMode === 'accuracy') return b.accuracy - a.accuracy;
      if (sortMode === 'year') return b.year - a.year || a.id - b.id;
      return a.id - b.id;
    });
  }, [
    questions,
    selectedExam,
    selectedSubject,
    yearFilter,
    localSearch,
    searchQuery,
    sortMode,
  ]);

  const contextLabel = `${selectedExam ? selectedExam.name : 'All Exam PYQs'} · ${
    selectedSubject === 'All' ? 'All Topics' : selectedSubject
  }`;

  const handleOpenInNewPage = (questionId: number) => {
    const queue = filteredQuestions.length > 0 ? filteredQuestions : questions;
    onOpenQuestion(questionId, queue, contextLabel);
  };

  const handlePickRandom = () => {
    const pool = filteredQuestions.length > 0 ? filteredQuestions : questions;
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    onOpenQuestion(pick.id, pool, contextLabel);
  };

  const cycleSort = () => {
    const order: SortMode[] = ['id', 'year', 'accuracy'];
    const next = order[(order.indexOf(sortMode) + 1) % order.length];
    setSortMode(next);
  };

  const renderExamCardsStack = () => (
    <div className="space-y-2">
      {/* Quick Search Inside Left Exams Column */}
      <div className="relative">
        <MdSearch className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={examListQuery}
          onChange={(e) => setExamListQuery(e.target.value)}
          placeholder={`Filter ${EXAM_CATALOG.length} govt exams...`}
          aria-label="Filter government exams"
          className="w-full pl-8 pr-7 py-2 text-[13px] bg-[var(--surface-elevated)] border border-[var(--border)] focus:border-[var(--brand)] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none rounded-[6px]"
        />
        {examListQuery && (
          <button
            type="button"
            onClick={() => setExamListQuery('')}
            aria-label="Clear exam filter"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
          >
            <MdClose className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Combined All Exams Card */}
      <button
        type="button"
        onClick={() => handleSelectExam(null)}
        className={`w-full border px-3 py-2.5 text-left transition-colors cursor-pointer flex items-center justify-between gap-2.5 rounded-[6px] ${
          selectedExam === null
            ? 'bg-[var(--brand)] border-[var(--brand)] text-[var(--brand-text)]'
            : 'bg-[var(--surface-elevated)] border-[var(--border)] text-[var(--text)] hover:border-[var(--border-strong)]'
        }`}
      >
        <div className="min-w-0">
          <div className="text-[13px] font-semibold truncate">All Exam PYQs</div>
          <div
            className={`text-[12px] mt-0.5 truncate ${
              selectedExam === null
                ? 'text-[var(--hero-muted)]'
                : 'text-[var(--text-muted)]'
            }`}
          >
            Combined bank across all exams
          </div>
        </div>
        <span
          className={`px-2 py-0.5 text-[12px] font-medium tabular-nums shrink-0 rounded-[6px] border ${
            selectedExam === null
              ? 'border-[var(--hero-border)] bg-[var(--hero-surface)] text-[var(--brand-text)]'
              : 'border-[var(--border)] text-[var(--text-muted)]'
          }`}
        >
          {questions.length}
        </span>
      </button>

      <div className="px-0.5 pt-2 flex items-center justify-between text-[11px] font-semibold tracking-wider uppercase text-[var(--text-muted)]">
        <span>Indian Govt Exams</span>
        <span className="tabular-nums font-normal">{filteredExams.length}</span>
      </div>

      {filteredExams.length === 0 ? (
        <div className="border border-[var(--border)] bg-[var(--surface-elevated)] p-3 text-[13px] text-[var(--text-muted)] rounded-[6px]">
          No exam matched &ldquo;{examListQuery}&rdquo;.
        </div>
      ) : (
        filteredExams.map((exam) => {
          const isSelected = selectedExam?.id === exam.id;
          const examTotal = questions.filter((q) =>
            exam.subjects.includes(q.subject)
          ).length;

          return (
            <button
              key={exam.id}
              type="button"
              onClick={() => handleSelectExam(exam)}
              className={`w-full border px-3 py-2 text-left transition-colors cursor-pointer rounded-[6px] ${
                isSelected
                  ? 'bg-[var(--brand)] border-[var(--brand)] text-[var(--brand-text)]'
                  : 'bg-[var(--surface-elevated)] border-[var(--border)] text-[var(--text)] hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <MdMenuBook
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isSelected
                        ? 'text-[var(--hero-muted)]'
                        : 'text-[var(--text-muted)]'
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="text-[13px] font-medium truncate">{exam.name}</div>
                    <div
                      className={`text-[12px] truncate ${
                        isSelected
                          ? 'text-[var(--hero-muted)]'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {exam.authority.split('·')[0].trim()}
                    </div>
                  </div>
                </div>

                <span
                  className={`px-1.5 py-0.5 text-[12px] tabular-nums shrink-0 rounded-[6px] border ${
                    isSelected
                      ? 'border-[var(--hero-border)] bg-[var(--hero-surface)] text-[var(--brand-text)]'
                      : 'border-[var(--border)] text-[var(--text-muted)]'
                  }`}
                >
                  {examTotal}
                </span>
              </div>
            </button>
          );
        })
      )}
    </div>
  );

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 lg:py-6 lg:h-[calc(100dvh-3.5rem)] lg:overflow-hidden">
      {/* MOBILE LEFT TOGGLE DRAWER (< lg screens) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          mobileExamsOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileExamsOpen}
      >
        <div
          onClick={() => setMobileExamsOpen(false)}
          className="absolute inset-0 bg-[var(--scrim)]"
        />

        <aside
          aria-label="Mobile Exam Selector Sidebar"
          className={`relative h-full w-[310px] max-w-[88vw] bg-[var(--bg)] border-r border-[var(--border)] flex flex-col transition-transform duration-200 ease-out ${
            mobileExamsOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="h-14 px-4 bg-[var(--bg)] border-b border-[var(--border)] flex items-center justify-between shrink-0">
            <span className="text-[14px] font-semibold text-[var(--text)]">
              Select Govt Exam ({EXAM_CATALOG.length})
            </span>
            <button
              type="button"
              onClick={() => setMobileExamsOpen(false)}
              aria-label="Close exam selector"
              className="min-w-[40px] min-h-[40px] -mr-1.5 flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--surface)] cursor-pointer rounded-[6px]"
            >
              <MdClose className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3.5">{renderExamCardsStack()}</div>
        </aside>
      </div>

      {/* STRICT 2-COLUMN WORKSPACE: Left Toggleable Exams Column + Right Questions & Ads Column */}
      <div
        className={`grid grid-cols-1 gap-4 items-start lg:h-full ${
          leftSidebarOpen
            ? 'lg:grid-cols-[272px_1fr] xl:grid-cols-[288px_1fr]'
            : 'lg:grid-cols-[44px_1fr]'
        }`}
      >
        {/* COLUMN 1 (LEFT): TOGGLEABLE EXAMS COLUMN */}
        <aside className="hidden lg:flex lg:flex-col lg:h-full lg:min-h-0 border border-[var(--border)] bg-[var(--surface)] rounded-[12px] shadow-[var(--card-shadow)] overflow-hidden">
          {leftSidebarOpen ? (
            <>
              <div className="px-3.5 py-2.5 bg-[var(--surface-elevated)] border-b border-[var(--border)] flex items-center justify-between gap-2 shrink-0">
                <div className="text-[11px] font-semibold tracking-wider uppercase text-[var(--text-muted)]">
                  Exams ({EXAM_CATALOG.length})
                </div>
                <button
                  type="button"
                  onClick={() => setLeftSidebarOpen(false)}
                  aria-label="Close exams sidebar"
                  title="Close exams sidebar"
                  className="inline-flex items-center gap-1 px-2 py-1 text-[12px] font-medium border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)] text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer shrink-0 rounded-[6px]"
                >
                  <MdMenuOpen className="w-3.5 h-3.5" />
                  <span>Close</span>
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-3">
                {renderExamCardsStack()}
              </div>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setLeftSidebarOpen(true)}
              aria-label="Open exams sidebar"
              title="Open exam selector"
              className="w-full h-full py-3 flex flex-col items-center justify-start gap-3 bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer transition-colors"
            >
              <MdViewSidebar className="w-4 h-4 shrink-0" />
              <span className="text-[11px] font-semibold tracking-widest uppercase [writing-mode:vertical-rl] rotate-180">
                EXAMS ({EXAM_CATALOG.length})
              </span>
            </button>
          )}
        </aside>

        {/* COLUMN 2 (RIGHT): QUESTIONS WORKSPACE + ADS COLUMN */}
        <main className="min-w-0 w-full flex flex-col gap-3 lg:h-full lg:min-h-0">
          {/* Pinned Exam Toggle & Subject Bar + Search/Filter Toolbar */}
          <div className="shrink-0 space-y-2.5">
            {/* Mobile + Desktop Exam Toggle + Topic Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Mobile Toggle Button (< lg) */}
              <button
                type="button"
                onClick={() => setMobileExamsOpen(true)}
                className="lg:hidden min-h-[38px] px-3 bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-[var(--brand-text)] text-[13px] font-medium inline-flex items-center gap-2 cursor-pointer shrink-0 rounded-[6px]"
              >
                <MdViewSidebar className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate max-w-[170px]">
                  {selectedExam ? selectedExam.name : `All Exams (${EXAM_CATALOG.length})`}
                </span>
                <span className="opacity-80">▾</span>
              </button>

              {/* Desktop Left Column Toggle Button (lg+) */}
              <button
                type="button"
                onClick={() => setLeftSidebarOpen((prev) => !prev)}
                className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--border-strong)] text-[13px] font-medium text-[var(--text)] cursor-pointer shrink-0 rounded-[6px]"
              >
                {leftSidebarOpen ? (
                  <MdMenuOpen className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                ) : (
                  <MdViewSidebar className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                )}
                <span>
                  {leftSidebarOpen
                    ? 'Hide Exams'
                    : `Select Exam: ${selectedExam ? selectedExam.name : 'All Exams'}`}
                </span>
              </button>

              {/* Topic Filter Tabs: Neutral grey outline by default, solid navy ONLY when active */}
              <div className="flex-1 min-w-0 flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <button
                  type="button"
                  onClick={() => handleSelectSubject('All')}
                  className={`min-h-[36px] sm:min-h-0 px-3 py-1.5 border text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer rounded-[6px] ${
                    selectedSubject === 'All'
                      ? 'bg-[var(--brand)] border-[var(--brand)] text-[var(--brand-text)]'
                      : 'bg-[var(--surface-elevated)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  All Topics
                </button>

                {availableSubjects.map((subj) => {
                  const isActive = selectedSubject === subj;
                  return (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => handleSelectSubject(subj)}
                      className={`min-h-[36px] sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 border text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer rounded-[6px] ${
                        isActive
                          ? 'bg-[var(--brand)] border-[var(--brand)] text-[var(--brand-text)]'
                          : 'bg-[var(--surface-elevated)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {SUBJECT_ICON_MAP[subj] && (
                        <span
                          className={
                            isActive
                              ? 'text-[var(--brand-text)]'
                              : 'text-[var(--text-muted)]'
                          }
                        >
                          {SUBJECT_ICON_MAP[subj]}
                        </span>
                      )}
                      <span>{subj}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Search, Sort, Year & Random Picker Toolbar */}
            <div className="border border-[var(--border)] bg-[var(--card)] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-[12px] shadow-[var(--card-shadow)]">
              <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
                <div className="relative flex-1 min-w-[160px]">
                  <MdSearch className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={localSearch}
                    onChange={(e) => setLocalSearch(e.target.value)}
                    placeholder="Search questions or year..."
                    aria-label="Filter PYQ questions"
                    className="w-full min-h-[38px] sm:min-h-0 pl-8 pr-3 py-1.5 text-[13px] bg-[var(--surface-elevated)] border border-[var(--border)] focus:border-[var(--brand)] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors rounded-[6px]"
                  />
                </div>

                <button
                  type="button"
                  onClick={cycleSort}
                  title={`Sort by: ${sortMode}`}
                  className="min-h-[38px] sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--border-strong)] text-[13px] font-medium text-[var(--text)] cursor-pointer shrink-0 rounded-[6px]"
                >
                  <MdSwapVert className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  <span className="capitalize">{sortMode}</span>
                </button>

                <div className="relative shrink-0">
                  <MdTune className="w-3.5 h-3.5 text-current opacity-75 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={yearFilter === 'All' ? 'All' : String(yearFilter)}
                    onChange={(e) =>
                      setYearFilter(
                        e.target.value === 'All' ? 'All' : Number(e.target.value)
                      )
                    }
                    aria-label="Filter by exam year"
                    className={`min-h-[38px] sm:min-h-0 pl-8 pr-6 py-1.5 border text-[13px] font-medium cursor-pointer focus:outline-none rounded-[6px] ${
                      yearFilter !== 'All'
                        ? 'bg-[var(--brand)] border-[var(--brand)] text-[var(--brand-text)]'
                        : 'bg-[var(--surface-elevated)] border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--text)]'
                    }`}
                  >
                    <option value="All">All Years</option>
                    {availableYears.map((yr) => (
                      <option key={yr} value={yr}>
                        {yr}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                <span className="text-[13px] font-normal text-[var(--text-muted)] tabular-nums">
                  {filteredQuestions.length} Questions
                </span>
                <button
                  type="button"
                  onClick={handlePickRandom}
                  title="Practice a random PYQ"
                  className="min-h-[38px] sm:min-h-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] text-[13px] font-medium transition-colors cursor-pointer rounded-[6px]"
                >
                  <MdShuffle className="w-3.5 h-3.5" />
                  <span>Random PYQ</span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT WORKSPACE BODY: SCROLLABLE QUESTIONS + ADS COLUMN */}
          <div className="flex-1 lg:min-h-0 grid grid-cols-1 lg:grid-cols-[1fr_256px] xl:grid-cols-[1fr_296px] gap-4 items-start">
            {/* SCROLLABLE QUESTIONS PANE */}
            <div className="min-w-0 w-full lg:h-full lg:overflow-y-auto pr-0.5">
              {filteredQuestions.length === 0 ? (
                <div className="border border-[var(--border)] bg-[var(--card)] p-8 text-left rounded-[12px] shadow-[var(--card-shadow)]">
                  <p className="text-[14px] font-medium text-[var(--ink)]">
                    No PYQs match your active filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedExam(null);
                      setSelectedSubject('All');
                      setYearFilter('All');
                      setLocalSearch('');
                    }}
                    className="mt-3 min-h-[38px] sm:min-h-0 px-3.5 py-1.5 text-[13px] font-medium border border-[var(--border-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--ink)] cursor-pointer rounded-[6px]"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="border border-[var(--border)] overflow-hidden divide-y divide-[var(--row-divider)] bg-[var(--card)] rounded-[12px] shadow-[var(--card-shadow)]">
                  {filteredQuestions.map((q) => (
                    <div
                      key={q.id}
                      onClick={() => handleOpenInNewPage(q.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleOpenInNewPage(q.id);
                        }
                      }}
                      className="px-4 py-3.5 bg-[var(--surface-elevated)] hover:bg-[var(--surface-hover)] flex items-center gap-3 sm:gap-4 transition-colors cursor-pointer group"
                    >
                      <span className="w-7 text-[13px] font-normal text-[var(--text-muted)] tabular-nums shrink-0">
                        #{q.id}
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="font-serif-title text-[var(--text)] truncate">
                          {q.title}
                        </div>
                        <div className="text-[13px] text-[var(--text-muted)] mt-0.5 flex items-center gap-1.5 truncate">
                          <span className="truncate">{q.subject}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{q.examRef}</span>
                        </div>
                      </div>

                      <span className="hidden sm:inline-block w-14 text-right text-[13px] text-[var(--text-muted)] tabular-nums shrink-0">
                        {q.accuracy.toFixed(1)}%
                      </span>

                      <span
                        title={`Exam Year: ${q.year}`}
                        className="px-2 py-0.5 border border-[var(--border)] text-[var(--text-muted)] text-[12px] font-normal tabular-nums shrink-0 rounded-[6px]"
                      >
                        {q.year}
                      </span>

                      <div
                        title={`Exam repetition (${q.frequency}/6)`}
                        className="hidden sm:block w-14 h-[3px] bg-[var(--border)] rounded-[2px] overflow-hidden shrink-0"
                      >
                        <div
                          className="h-full bg-[var(--brand)] rounded-[2px]"
                          style={{ width: `${Math.round((q.frequency / 6) * 100)}%` }}
                        />
                      </div>

                      <span className="hidden md:inline-flex items-center text-[13px] font-medium text-[var(--text-muted)] group-hover:text-[var(--text)] transition-colors shrink-0">
                        Solve →
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ADS COLUMN INSIDE RIGHT WORKSPACE */}
            <aside
              aria-label="Sponsored"
              className="min-w-0 w-full space-y-4 lg:max-h-full lg:overflow-y-auto"
            >
              <AdSlot variant="rectangle" slotId="2222222222" />
              <AdSlot variant="rectangle" slotId="7777777777" />
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
};
