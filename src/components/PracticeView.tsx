import React, { useEffect, useMemo, useState } from 'react';
import {
  MdAccountBalance,
  MdArrowBack,
  MdArrowForward,
  MdBalance,
  MdCancel,
  MdCheckCircle,
  MdChevronLeft,
  MdChevronRight,
  MdClose,
  MdLayers,
  MdMenuBook,
  MdMenuOpen,
  MdSchedule,
  MdSearch,
  MdShuffle,
  MdSwapVert,
  MdTune,
  MdViewSidebar,
} from './MaterialIcons';
import {
  ASSETS,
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
  initialQuestionId?: number | null;
  searchQuery: string;
}

type YearFilter = 'All' | number;
type SortMode = 'id' | 'accuracy' | 'year';

const SUBJECT_ICON_MAP: Partial<Record<SubjectName, React.ReactNode>> = {
  'Indian Polity': <MdBalance className="w-3.5 h-3.5 text-[var(--accent)]" />,
  'Modern History': <MdAccountBalance className="w-3.5 h-3.5 text-[var(--accent)]" />,
  'Indian Economy': <MdLayers className="w-3.5 h-3.5 text-[var(--accent)]" />,
  Geography: <MdMenuBook className="w-3.5 h-3.5 text-[var(--accent)]" />,
};

export const PracticeView: React.FC<PracticeViewProps> = ({
  questions,
  initialExamId = null,
  initialSubject = null,
  initialQuestionId = null,
  searchQuery,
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

  const [activeProblemId, setActiveProblemId] = useState<number | null>(
    initialQuestionId ?? null
  );
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  useEffect(() => {
    if (!initialExamId) {
      setSelectedExam(null);
      setSelectedSubject(initialSubject ?? 'All');
      setActiveProblemId(initialQuestionId ?? null);
      return;
    }
    const found = EXAM_CATALOG.find((e) => e.id === initialExamId) ?? null;
    setSelectedExam(found);
    setSelectedSubject(initialSubject ?? 'All');
    setActiveProblemId(initialQuestionId ?? null);
  }, [initialExamId, initialSubject, initialQuestionId]);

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

  useEffect(() => {
    if (activeProblemId === null) return;
    setSelectedOption(null);
    setIsSubmitted(false);
    setElapsedSeconds(0);
  }, [activeProblemId]);

  useEffect(() => {
    if (activeProblemId === null || isSubmitted) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeProblemId, isSubmitted]);

  const handleSelectExam = (exam: ExamInfo | null) => {
    setSelectedExam(exam);
    setSelectedSubject('All');
    setActiveProblemId(null);
    setMobileExamsOpen(false);
  };

  const handleSelectSubject = (subj: SubjectName | 'All') => {
    setSelectedSubject(subj);
    setActiveProblemId(null);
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

  const activeProblem =
    activeProblemId !== null
      ? questions.find((q) => q.id === activeProblemId) ?? null
      : null;

  const currentIdx = activeProblem
    ? filteredQuestions.findIndex((q) => q.id === activeProblem.id)
    : -1;

  const handleSubmitQuestion = () => {
    if (selectedOption === null) return;
    setIsSubmitted(true);
  };

  const handleResetQuestion = () => {
    setSelectedOption(null);
    setIsSubmitted(false);
    setElapsedSeconds(0);
  };

  const handlePickRandom = () => {
    const pool = filteredQuestions.length > 0 ? filteredQuestions : questions;
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setActiveProblemId(pick.id);
  };

  const cycleSort = () => {
    const order: SortMode[] = ['id', 'year', 'accuracy'];
    const next = order[(order.indexOf(sortMode) + 1) % order.length];
    setSortMode(next);
  };

  const formatTimer = (s: number) => {
    const m = String(Math.floor(s / 60)).padStart(2, '0');
    const sec = String(s % 60).padStart(2, '0');
    return `${m}:${sec}`;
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
          className="w-full pl-8 pr-7 py-2 text-xs bg-[var(--surface-elevated)] border border-[var(--border)] focus:border-[var(--accent)] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none rounded-md"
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
        className={`w-full border p-3 text-left transition-colors cursor-pointer flex items-center justify-between gap-2.5 rounded-md ${
          selectedExam === null
            ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-text)]'
            : 'bg-[var(--surface-elevated)] border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)]'
        }`}
      >
        <div className="min-w-0">
          <div className="text-[13px] font-bold truncate">All Exam PYQs</div>
          <div
            className={`text-[11px] mt-0.5 truncate ${
              selectedExam === null ? 'opacity-85' : 'text-[var(--text-muted)]'
            }`}
          >
            Combined bank across all exams
          </div>
        </div>
        <span
          className={`px-2 py-0.5 font-mono-tabular text-[11px] font-bold shrink-0 rounded ${
            selectedExam === null
              ? 'bg-[var(--hero-bg)] text-[var(--hero-text)]'
              : 'bg-[var(--surface)] text-[var(--text)]'
          }`}
        >
          {questions.length}
        </span>
      </button>

      <div className="px-0.5 pt-1 flex items-center justify-between text-[11px] font-bold tracking-wider uppercase text-[var(--text-muted)]">
        <span>Indian Govt Exams</span>
        <span className="font-mono-tabular">{filteredExams.length}</span>
      </div>

      {filteredExams.length === 0 ? (
        <div className="border border-[var(--border)] bg-[var(--surface-elevated)] p-3 text-xs text-[var(--text-muted)] rounded-md">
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
              className={`w-full border p-2.5 text-left transition-colors cursor-pointer group rounded-md ${
                isSelected
                  ? 'bg-[var(--hero-bg)] border-[var(--accent)] text-[var(--hero-text)]'
                  : 'bg-[var(--surface-elevated)] border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <img
                    src={ASSETS.officialEmblem}
                    alt={exam.name}
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 object-cover border border-[var(--border)] shrink-0 rounded"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold truncate">{exam.name}</div>
                    <div
                      className={`text-[10px] truncate ${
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
                  className={`px-1.5 py-0.5 font-mono-tabular text-[11px] font-bold shrink-0 rounded ${
                    isSelected
                      ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                      : 'bg-[var(--surface)] text-[var(--text)]'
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
    <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-4 lg:py-5 lg:h-[calc(100dvh-3.5rem)] lg:overflow-hidden">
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
          <div className="h-14 px-4 bg-[var(--surface-elevated)] border-b border-[var(--border)] flex items-center justify-between shrink-0">
            <span className="text-sm font-bold text-[var(--text)]">
              Select Govt Exam ({EXAM_CATALOG.length})
            </span>
            <button
              type="button"
              onClick={() => setMobileExamsOpen(false)}
              aria-label="Close exam selector"
              className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--surface)] cursor-pointer rounded-md"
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
            ? 'lg:grid-cols-[270px_1fr] xl:grid-cols-[290px_1fr]'
            : 'lg:grid-cols-[44px_1fr]'
        }`}
      >
        {/* COLUMN 1 (LEFT): TOGGLEABLE EXAMS COLUMN */}
        <aside className="hidden lg:flex lg:flex-col lg:h-full lg:min-h-0 border border-[var(--border)] bg-[var(--surface)] rounded-md overflow-hidden">
          {leftSidebarOpen ? (
            <>
              <div className="px-3 py-2.5 bg-[var(--surface-elevated)] border-b border-[var(--border)] flex items-center justify-between gap-2 shrink-0">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold tracking-wider uppercase text-[var(--accent)]">
                    EXAMS ({EXAM_CATALOG.length})
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setLeftSidebarOpen(false)}
                  aria-label="Close exams sidebar"
                  title="Close exams sidebar"
                  className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--text)] cursor-pointer shrink-0 rounded"
                >
                  <MdMenuOpen className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>Close</span>
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-2.5">
                {renderExamCardsStack()}
              </div>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setLeftSidebarOpen(true)}
              aria-label="Open exams sidebar"
              title="Open exam selector"
              className="w-full h-full py-3 flex flex-col items-center justify-start gap-3 bg-[var(--surface-elevated)] hover:bg-[var(--accent-soft)] text-[var(--text)] cursor-pointer transition-colors"
            >
              <MdViewSidebar className="w-4 h-4 text-[var(--accent)] shrink-0" />
              <span className="text-[10px] font-bold tracking-widest uppercase text-[var(--text-muted)] [writing-mode:vertical-rl] rotate-180">
                EXAMS ({EXAM_CATALOG.length})
              </span>
            </button>
          )}
        </aside>

        {/* COLUMN 2 (RIGHT): QUESTIONS WORKSPACE + ADS COLUMN */}
        <main className="min-w-0 w-full flex flex-col gap-3 lg:h-full lg:min-h-0">
          {/* Pinned Exam Toggle & Subject Bar + Search/Filter Toolbar */}
          <div className="shrink-0 space-y-2.5">
            {/* Mobile + Desktop Exam Toggle + Subject Chips */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Mobile Toggle Button (< lg) */}
              <button
                type="button"
                onClick={() => setMobileExamsOpen(true)}
                className="lg:hidden min-h-[40px] px-3 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] text-xs font-semibold inline-flex items-center gap-2 cursor-pointer shrink-0 rounded-md"
              >
                <MdViewSidebar className="w-4 h-4 shrink-0" />
                <span className="truncate max-w-[170px]">
                  {selectedExam ? selectedExam.name : `All Exams (${EXAM_CATALOG.length})`}
                </span>
                <span className="opacity-85">▾</span>
              </button>

              {/* Desktop Left Column Toggle Button (lg+) */}
              <button
                type="button"
                onClick={() => setLeftSidebarOpen((prev) => !prev)}
                className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--accent)] text-xs font-semibold text-[var(--text)] cursor-pointer shrink-0 rounded-md"
              >
                {leftSidebarOpen ? (
                  <MdMenuOpen className="w-3.5 h-3.5 text-[var(--accent)]" />
                ) : (
                  <MdViewSidebar className="w-3.5 h-3.5 text-[var(--accent)]" />
                )}
                <span>
                  {leftSidebarOpen
                    ? 'Hide Exams'
                    : `Select Exam: ${selectedExam ? selectedExam.name : 'All Exams'}`}
                </span>
              </button>

              {/* Subject Filter Chips */}
              <div className="flex-1 min-w-0 flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <button
                  type="button"
                  onClick={() => handleSelectSubject('All')}
                  className={`min-h-[38px] sm:min-h-0 px-3 py-1.5 border text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer rounded-md ${
                    selectedSubject === 'All'
                      ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-text)] font-semibold'
                      : 'bg-[var(--surface-elevated)] border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)]'
                  }`}
                >
                  All Topics
                </button>

                {availableSubjects.map((subj) => (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => handleSelectSubject(subj)}
                    className={`min-h-[38px] sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 border text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer rounded-md ${
                      selectedSubject === subj
                        ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-text)] font-semibold'
                        : 'bg-[var(--surface-elevated)] border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)]'
                    }`}
                  >
                    {selectedSubject !== subj && SUBJECT_ICON_MAP[subj]}
                    {subj}
                  </button>
                ))}
              </div>
            </div>

            {/* Search, Sort, Year & Random Picker Toolbar */}
            <div className="border border-[var(--border)] bg-[var(--surface-elevated)] p-2.5 sm:p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 rounded-md">
              <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
                <div className="relative flex-1 min-w-[150px]">
                  <MdSearch className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={localSearch}
                    onChange={(e) => setLocalSearch(e.target.value)}
                    placeholder="Search questions or year..."
                    aria-label="Filter PYQ questions"
                    className="w-full min-h-[40px] sm:min-h-0 pl-8 pr-3 py-1.5 text-xs bg-[var(--surface)] border border-[var(--border)] focus:bg-[var(--surface-elevated)] focus:border-[var(--accent)] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none transition-colors rounded-md"
                  />
                </div>

                <button
                  type="button"
                  onClick={cycleSort}
                  title={`Sort by: ${sortMode}`}
                  className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-xs font-medium text-[var(--text)] cursor-pointer shrink-0 rounded-md"
                >
                  <MdSwapVert className="w-3.5 h-3.5" />
                  <span className="capitalize">{sortMode}</span>
                </button>

                <div className="relative shrink-0">
                  <MdTune className="w-3.5 h-3.5 text-current opacity-80 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    value={yearFilter === 'All' ? 'All' : String(yearFilter)}
                    onChange={(e) =>
                      setYearFilter(
                        e.target.value === 'All' ? 'All' : Number(e.target.value)
                      )
                    }
                    aria-label="Filter by exam year"
                    className={`min-h-[40px] sm:min-h-0 pl-8 pr-6 py-1.5 border text-xs font-medium cursor-pointer focus:outline-none rounded-md ${
                      yearFilter !== 'All'
                        ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-text)] font-semibold'
                        : 'bg-[var(--surface)] border-[var(--border)] hover:border-[var(--accent)] text-[var(--text)]'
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

              <div className="flex items-center justify-between sm:justify-end gap-3 text-xs text-[var(--text-muted)] shrink-0">
                <span className="font-mono-tabular font-medium">
                  <strong className="text-[var(--text)]">
                    {filteredQuestions.length}
                  </strong>{' '}
                  Questions
                </span>
                <button
                  type="button"
                  onClick={handlePickRandom}
                  title="Practice a random PYQ"
                  className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] text-xs font-semibold transition-colors cursor-pointer rounded-md"
                >
                  <MdShuffle className="w-3.5 h-3.5" />
                  <span>Random PYQ</span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT WORKSPACE BODY: SCROLLABLE QUESTIONS + ADS COLUMN */}
          <div className="flex-1 lg:min-h-0 grid grid-cols-1 lg:grid-cols-[1fr_250px] xl:grid-cols-[1fr_300px] gap-4 items-start">
            {/* SCROLLABLE QUESTIONS PANE */}
            <div className="min-w-0 w-full lg:h-full lg:overflow-y-auto pr-0.5">
              {activeProblem ? (
                <div className="border border-[var(--border)] bg-[var(--surface-elevated)] p-4 sm:p-6 rounded-md">
                  <div className="flex flex-wrap items-center justify-between gap-2.5 pb-4 border-b border-[var(--border)]">
                    <button
                      type="button"
                      onClick={() => setActiveProblemId(null)}
                      className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
                    >
                      <MdArrowBack className="w-3.5 h-3.5" />
                      Back to Questions
                    </button>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[var(--border)] bg-[var(--surface)] text-xs font-mono-tabular text-[var(--text)] rounded">
                        <MdSchedule className="w-3.5 h-3.5 text-[var(--accent)]" />
                        {formatTimer(elapsedSeconds)}
                      </span>
                      <button
                        type="button"
                        disabled={currentIdx <= 0}
                        onClick={() =>
                          currentIdx > 0 &&
                          setActiveProblemId(filteredQuestions[currentIdx - 1].id)
                        }
                        className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer rounded"
                      >
                        <MdChevronLeft className="w-3.5 h-3.5" />
                        Prev
                      </button>
                      <button
                        type="button"
                        disabled={
                          currentIdx === -1 || currentIdx >= filteredQuestions.length - 1
                        }
                        onClick={() =>
                          currentIdx >= 0 &&
                          currentIdx < filteredQuestions.length - 1 &&
                          setActiveProblemId(filteredQuestions[currentIdx + 1].id)
                        }
                        className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer rounded"
                      >
                        Next
                        <MdChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                    <span className="font-mono-tabular font-semibold text-[var(--text)]">
                      #{activeProblem.id}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeProblem.subject}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeProblem.examRef}</span>
                    <span aria-hidden="true">·</span>
                    <span className="px-2 py-0.5 bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--border)] font-mono-tabular font-semibold rounded">
                      Year: {activeProblem.year}
                    </span>
                  </div>

                  <h2 className="text-base sm:text-lg font-bold text-[var(--text)] mt-2">
                    {activeProblem.id}. {activeProblem.title}
                  </h2>

                  <div className="mt-3 px-3.5 py-2.5 bg-[var(--surface)] border border-[var(--border)] text-xs text-[var(--text-muted)] rounded-md">
                    <span className="font-semibold text-[var(--text)]">Exam Focus: </span>
                    {activeProblem.objective}
                  </div>

                  {activeProblem.hasFigureNote && (
                    <div className="mt-2.5 px-3.5 py-2 bg-[var(--warning-soft)] border border-[var(--warning-border)] text-[11px] text-[var(--warning)] rounded-md">
                      Visual / diagram-based official SSC question (ID:{' '}
                      <span className="font-mono-tabular font-semibold">
                        {activeProblem.questionId}
                      </span>
                      ). Use the official answer key below to verify your choice.
                    </div>
                  )}

                  <p className="text-sm sm:text-[15px] text-[var(--text)] leading-relaxed mt-4 font-medium">
                    {activeProblem.question}
                  </p>

                  {activeProblem.statements && activeProblem.statements.length > 0 && (
                    <ol className="mt-3 space-y-1.5 pl-5 list-decimal text-sm text-[var(--text)] leading-relaxed">
                      {activeProblem.statements.map((stmt, sIdx) => (
                        <li key={sIdx}>{stmt}</li>
                      ))}
                    </ol>
                  )}

                  <div className="mt-5 space-y-2.5">
                    {activeProblem.options.map((opt, optIdx) => {
                      const isSelected = selectedOption === optIdx;
                      const isRight = optIdx === activeProblem.correctIndex;

                      let style =
                        'border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--surface)] text-[var(--text)]';
                      if (!isSubmitted && isSelected) {
                        style =
                          'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)] font-semibold';
                      } else if (isSubmitted && isRight) {
                        style =
                          'border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--success)] font-semibold';
                      } else if (isSubmitted && isSelected && !isRight) {
                        style =
                          'border-[var(--error-border)] bg-[var(--error-soft)] text-[var(--error)]';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={isSubmitted}
                          onClick={() => setSelectedOption(optIdx)}
                          className={`w-full min-h-[46px] text-left px-4 py-3 text-xs sm:text-sm border transition-colors flex items-start gap-3 cursor-pointer disabled:cursor-default rounded-md ${style}`}
                        >
                          <span className="font-mono-tabular text-xs font-bold opacity-80 mt-0.5">
                            ({String.fromCharCode(65 + optIdx)})
                          </span>
                          <span className="flex-1 leading-snug">{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    {!isSubmitted ? (
                      <button
                        type="button"
                        disabled={selectedOption === null}
                        onClick={handleSubmitQuestion}
                        className="min-h-[44px] sm:min-h-0 px-5 py-2.5 text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer rounded-md"
                      >
                        Check Answer
                      </button>
                    ) : (
                      <>
                        <div className="text-xs font-semibold">
                          {selectedOption === activeProblem.correctIndex ? (
                            <span className="inline-flex items-center gap-1.5 text-[var(--success)]">
                              <MdCheckCircle className="w-4 h-4" />
                              Correct Answer ({formatTimer(elapsedSeconds)})
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-[var(--error)]">
                              <MdCancel className="w-4 h-4" />
                              Incorrect — Correct option is (
                              {String.fromCharCode(65 + activeProblem.correctIndex)})
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={handleResetQuestion}
                            className="min-h-[40px] sm:min-h-0 px-3 py-1.5 border border-[var(--border)] bg-[var(--surface)] text-xs font-medium text-[var(--text)] hover:border-[var(--accent)] cursor-pointer rounded-md"
                          >
                            Try Again
                          </button>
                          {currentIdx >= 0 && currentIdx < filteredQuestions.length - 1 && (
                            <button
                              type="button"
                              onClick={() =>
                                setActiveProblemId(filteredQuestions[currentIdx + 1].id)
                              }
                              className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] cursor-pointer rounded-md"
                            >
                              Next Question
                              <MdArrowForward className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </>
                    )}
                  </div>

                  {isSubmitted && (
                    <div className="mt-5 pt-4 border-t border-[var(--border)] text-xs text-[var(--text-muted)] leading-relaxed">
                      <span className="font-semibold text-[var(--text)]">
                        Explanation:{' '}
                      </span>
                      {activeProblem.explanation}
                    </div>
                  )}
                </div>
              ) : filteredQuestions.length === 0 ? (
                <div className="border border-[var(--border)] bg-[var(--surface-elevated)] p-8 text-center rounded-md">
                  <p className="text-sm font-medium text-[var(--text)]">
                    No PYQs match your active filters
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedExam(null);
                      setSelectedSubject('All');
                      setYearFilter('All');
                      setLocalSearch('');
                    }}
                    className="mt-3 min-h-[44px] sm:min-h-0 px-4 py-2 text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] cursor-pointer rounded-md"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="border border-[var(--border)] overflow-hidden divide-y divide-[var(--border)] bg-[var(--surface-elevated)] rounded-md">
                  {filteredQuestions.map((q, idx) => (
                    <div
                      key={q.id}
                      onClick={() => setActiveProblemId(q.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveProblemId(q.id);
                        }
                      }}
                      className={`px-3.5 sm:px-4 py-3.5 min-h-[56px] flex items-center gap-2.5 sm:gap-3.5 transition-colors cursor-pointer group ${
                        idx % 2 === 0
                          ? 'bg-[var(--surface-elevated)] hover:bg-[var(--accent-soft)]'
                          : 'bg-[var(--surface)] hover:bg-[var(--accent-soft)]'
                      }`}
                    >
                      <span className="w-7 sm:w-8 font-mono-tabular text-xs font-semibold text-[var(--text-muted)] shrink-0">
                        #{q.id}
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="text-[13px] sm:text-[13.5px] font-semibold text-[var(--text)] group-hover:text-[var(--accent)] truncate">
                          {q.title}
                        </div>
                        <div className="text-[11px] text-[var(--text-muted)] mt-0.5 flex items-center gap-1.5 truncate">
                          <span className="truncate">{q.subject}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{q.examRef}</span>
                        </div>
                      </div>

                      <span className="hidden sm:inline-block w-14 text-right text-xs font-mono-tabular text-[var(--text-muted)] shrink-0">
                        {q.accuracy.toFixed(1)}%
                      </span>

                      <span
                        title={`Exam Year: ${q.year}`}
                        className="px-2 py-0.5 bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--border)] font-mono-tabular text-[11px] font-semibold shrink-0 rounded"
                      >
                        {q.year}
                      </span>

                      <div
                        title={`Exam repetition (${q.frequency}/6)`}
                        className="hidden sm:flex items-center gap-[2px] w-9 justify-end shrink-0"
                      >
                        {[1, 2, 3, 4, 5, 6].map((bar) => (
                          <span
                            key={bar}
                            className={`w-[2px] h-3 ${
                              bar <= q.frequency
                                ? 'bg-[var(--text-muted)]'
                                : 'bg-[var(--border)]'
                            }`}
                          />
                        ))}
                      </div>

                      <span className="hidden md:inline-flex items-center text-xs font-semibold text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                        Solve →
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* ADS COLUMN INSIDE RIGHT WORKSPACE */}
            <aside
              aria-label="Practice Ads Column"
              className="min-w-0 w-full space-y-4 lg:max-h-full lg:overflow-y-auto"
            >
              <AdSlot variant="rectangle" slotId="2222222222" dismissible />
              <AdSlot variant="rectangle" slotId="7777777777" dismissible />
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
};
