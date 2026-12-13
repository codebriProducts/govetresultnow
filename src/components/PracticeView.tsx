import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Landmark,
  Layers,
  Menu,
  Scale,
  Search,
  Shuffle,
  SlidersHorizontal,
  X,
  XCircle,
} from 'lucide-react';
import {
  ASSETS,
  EXAM_CATALOG,
  ExamInfo,
  PracticeQuestion,
  SubjectName,
} from '../data/examData';
import { AdSlot } from './AdSlot';
import { SponsorCarousel } from './SponsorCarousel';

interface PracticeViewProps {
  questions: PracticeQuestion[];
  initialExamId?: string | null;
  initialSubject?: SubjectName | null;
  initialQuestionId?: number | null;
  searchQuery: string;
}

type DiffFilter = 'All' | 'Easy' | 'Medium' | 'Hard';
type SortMode = 'id' | 'accuracy' | 'difficulty';

const SUBJECT_ICON_MAP: Partial<Record<SubjectName, React.ReactNode>> = {
  'Indian Polity': <Scale className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />,
  'Modern History': (
    <Landmark className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
  ),
  'Indian Economy': (
    <Layers className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
  ),
  Geography: <BookOpen className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />,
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
  const [showAllSubjectsRow, setShowAllSubjectsRow] = useState(false);
  const [mobileExamsOpen, setMobileExamsOpen] = useState(false);

  const [localSearch, setLocalSearch] = useState('');
  const [diffFilter, setDiffFilter] = useState<DiffFilter>('All');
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

  const availableSubjects = useMemo<SubjectName[]>(() => {
    if (selectedExam) return selectedExam.subjects;
    return Array.from(new Set(questions.map((q) => q.subject)));
  }, [selectedExam, questions]);

  const subjectCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const s of availableSubjects) {
      map[s] = questions.filter((q) => q.subject === s).length;
    }
    return map;
  }, [availableSubjects, questions]);

  const filteredQuestions = useMemo(() => {
    const combinedQuery = (localSearch || searchQuery).trim().toLowerCase();

    const list = questions.filter((q) => {
      const matchesExam =
        !selectedExam || selectedExam.subjects.includes(q.subject);
      const matchesSubject =
        selectedSubject === 'All' || q.subject === selectedSubject;
      const matchesDiff = diffFilter === 'All' || q.difficulty === diffFilter;
      const matchesSearch =
        !combinedQuery ||
        q.title.toLowerCase().includes(combinedQuery) ||
        q.question.toLowerCase().includes(combinedQuery) ||
        q.subject.toLowerCase().includes(combinedQuery) ||
        q.objective.toLowerCase().includes(combinedQuery) ||
        q.examRef.toLowerCase().includes(combinedQuery);

      return matchesExam && matchesSubject && matchesDiff && matchesSearch;
    });

    const diffRank: Record<PracticeQuestion['difficulty'], number> = {
      Easy: 1,
      Medium: 2,
      Hard: 3,
    };

    return [...list].sort((a, b) => {
      if (sortMode === 'accuracy') return b.accuracy - a.accuracy;
      if (sortMode === 'difficulty')
        return diffRank[a.difficulty] - diffRank[b.difficulty];
      return a.id - b.id;
    });
  }, [
    questions,
    selectedExam,
    selectedSubject,
    diffFilter,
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

  const cycleDifficulty = () => {
    const order: DiffFilter[] = ['All', 'Easy', 'Medium', 'Hard'];
    const next = order[(order.indexOf(diffFilter) + 1) % order.length];
    setDiffFilter(next);
  };

  const cycleSort = () => {
    const order: SortMode[] = ['id', 'accuracy', 'difficulty'];
    const next = order[(order.indexOf(sortMode) + 1) % order.length];
    setSortMode(next);
  };

  const difficultyLabel = (d: PracticeQuestion['difficulty']) =>
    d === 'Medium' ? 'Med.' : d;

  const difficultyColor = (d: PracticeQuestion['difficulty']) =>
    d === 'Easy'
      ? 'text-[#0D9488] dark:text-teal-400'
      : d === 'Medium'
        ? 'text-[#D97706] dark:text-amber-400'
        : 'text-[#DC2626] dark:text-rose-400';

  const visibleSubjectsInline = showAllSubjectsRow
    ? availableSubjects
    : availableSubjects.slice(0, 6);

  const formatTimer = (s: number) => {
    const m = String(Math.floor(s / 60)).padStart(2, '0');
    const sec = String(s % 60).padStart(2, '0');
    return `${m}:${sec}`;
  };

  const renderExamCardsStack = () => (
    <>
      {/* Interactive All Exams Master Card */}
      <button
        type="button"
        onClick={() => handleSelectExam(null)}
        className={`w-full rounded-lg border p-4 text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
          selectedExam === null
            ? 'bg-amber-400 dark:bg-amber-400 border-amber-500 text-slate-950 shadow-sm'
            : 'bg-white dark:bg-[#121824] border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 hover:border-amber-400'
        }`}
      >
        <div className="min-w-0">
          <div className="text-sm font-bold">All Exam PYQs</div>
          <div
            className={`text-[11px] mt-0.5 ${
              selectedExam === null
                ? 'text-slate-900/80'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            Combined question bank across all tracks
          </div>
        </div>
        <span
          className={`px-2.5 py-1 rounded-md font-mono-tabular text-xs font-bold shrink-0 ${
            selectedExam === null
              ? 'bg-slate-950 text-white'
              : 'bg-slate-100 dark:bg-[#0B0F17] text-slate-700 dark:text-slate-300'
          }`}
        >
          {questions.length}
        </span>
      </button>

      {/* Interactive Government Exam Cards */}
      <div className="space-y-2.5">
        <div className="px-1 text-xs font-bold text-slate-500 dark:text-slate-400">
          Select Government Exam
        </div>

        {EXAM_CATALOG.map((exam) => {
          const isSelected = selectedExam?.id === exam.id;
          const examTotal = questions.filter((q) =>
            exam.subjects.includes(q.subject)
          ).length;

          return (
            <button
              key={exam.id}
              type="button"
              onClick={() => handleSelectExam(exam)}
              className={`w-full rounded-lg border p-3.5 text-left transition-all cursor-pointer group ${
                isSelected
                  ? 'bg-slate-950 dark:bg-white border-slate-950 dark:border-white text-white dark:text-slate-950 shadow-sm'
                  : 'bg-white dark:bg-[#121824] border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 hover:border-indigo-500 dark:hover:border-amber-400 hover:-translate-y-0.5'
              }`}
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={ASSETS.officialEmblem}
                    alt={exam.name}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-md object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-bold truncate">
                      {exam.name}
                    </div>
                    <div
                      className={`text-[11px] truncate ${
                        isSelected
                          ? 'text-slate-300 dark:text-slate-600'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {exam.authority}
                    </div>
                  </div>
                </div>

                <span
                  className={`px-2 py-0.5 rounded-md font-mono-tabular text-[11px] font-bold shrink-0 ${
                    isSelected
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-slate-100 dark:bg-[#0B0F17] text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {examTotal} Qs
                </span>
              </div>

              <div
                className={`mt-2.5 pt-2 border-t flex items-center justify-between text-[11px] ${
                  isSelected
                    ? 'border-white/15 dark:border-slate-200 text-slate-200 dark:text-slate-700'
                    : 'border-slate-100 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                }`}
              >
                <span>{exam.subjects.length} subjects included</span>
                <span
                  className={`font-semibold inline-flex items-center gap-1 ${
                    isSelected
                      ? 'text-amber-300 dark:text-indigo-700'
                      : 'text-indigo-600 dark:text-amber-400 group-hover:underline'
                  }`}
                >
                  {isSelected ? 'Active' : 'Open'}
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </>
  );

  return (
    <div className="max-w-[1360px] mx-auto px-3 sm:px-6 py-4 sm:py-6">
      {/* MOBILE EXAM DRAWER (Left Slide-Out Sidebar for < lg screens) */}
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
          className="absolute inset-0 bg-black/60 backdrop-blur-xs"
        />

        <aside
          aria-label="Mobile Exam Selector Sidebar"
          className={`relative h-full w-[310px] max-w-[88vw] bg-[#F8FAFC] dark:bg-[#0B0F17] border-r border-slate-200 dark:border-slate-800 flex flex-col shadow-2xl transition-transform duration-200 ease-out ${
            mobileExamsOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="h-14 px-4 bg-white dark:bg-[#121824] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
            <span className="text-sm font-bold text-slate-950 dark:text-white">
              Government Exam Tracks
            </span>
            <button
              type="button"
              onClick={() => setMobileExamsOpen(false)}
              aria-label="Close exam selector"
              className="min-w-[44px] min-h-[44px] -mr-2 rounded-md flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {renderExamCardsStack()}
          </div>
        </aside>
      </div>

      {/* Clean 2-Column Layout: Left Exam Cards Sidebar (Desktop) + Right Interactive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-[310px_1fr] xl:grid-cols-[330px_1fr] gap-6 items-start">
        {/* DESKTOP LEFT SIDEBAR: Interactive Exam Cards + Display Ad */}
        <aside className="hidden lg:block space-y-4">
          {renderExamCardsStack()}
          <AdSlot variant="rectangle" slotId="7777777777" />
        </aside>

        {/* RIGHT MAIN WORKSPACE */}
        <main className="min-w-0 w-full space-y-4 sm:space-y-5">
          {/* Mobile Exam Selector Bar + Quick Horizontal Switcher (< lg) */}
          <div className="lg:hidden space-y-2.5">
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121824] p-2.5 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setMobileExamsOpen(true)}
                className="flex-1 min-h-[44px] px-3 rounded-md bg-slate-950 dark:bg-white text-white dark:text-slate-950 text-xs font-semibold flex items-center justify-between gap-2 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <Menu className="w-4 h-4 shrink-0" />
                  <span className="truncate">
                    {selectedExam ? selectedExam.name : 'All Exam PYQs'}
                  </span>
                </span>
                <span className="text-[11px] opacity-80 shrink-0">
                  Change Exam ▾
                </span>
              </button>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <button
                type="button"
                onClick={() => handleSelectExam(null)}
                className={`min-h-[38px] px-3 rounded-md border text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedExam === null
                    ? 'bg-amber-400 border-amber-500 text-slate-950 font-semibold'
                    : 'bg-white dark:bg-[#121824] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                All ({questions.length})
              </button>
              {EXAM_CATALOG.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => handleSelectExam(ex)}
                  className={`min-h-[38px] px-3 rounded-md border text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedExam?.id === ex.id
                      ? 'bg-slate-950 dark:bg-white border-slate-950 dark:border-white text-white dark:text-slate-950 font-semibold'
                      : 'bg-white dark:bg-[#121824] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {ex.name}
                </button>
              ))}
            </div>
          </div>

          {/* Top Horizontal Sponsor Banners Carousel */}
          <SponsorCarousel />

          {/* Active Exam Header Strip */}
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121824] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-indigo-600 dark:text-amber-400">
                {selectedExam ? selectedExam.authority : 'Complete Question Bank'}
              </div>
              <h1 className="text-base sm:text-xl font-bold text-slate-950 dark:text-white mt-0.5 truncate">
                {selectedExam
                  ? `${selectedExam.name} — Subject PYQs`
                  : 'All Government Exam PYQs'}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                {selectedExam
                  ? selectedExam.description
                  : 'Select an exam card on the left or filter by subject below to start solving previous year questions.'}
              </p>
            </div>

            {selectedExam && (
              <button
                type="button"
                onClick={() => handleSelectExam(null)}
                className="min-h-[40px] sm:min-h-0 px-3 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0B0F17] text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
              >
                Show All Exams
              </button>
            )}
          </div>

          {/* Subject Counts Inline Strip */}
          <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 text-xs text-slate-600 dark:text-slate-400">
            {visibleSubjectsInline.map((subj) => (
              <button
                key={subj}
                type="button"
                onClick={() => handleSelectSubject(subj)}
                className={`inline-flex items-center gap-1.5 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer py-0.5 ${
                  selectedSubject === subj
                    ? 'text-indigo-600 dark:text-amber-400 font-bold underline underline-offset-4'
                    : ''
                }`}
              >
                <span>{subj}</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-mono-tabular bg-slate-100 dark:bg-[#121824] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400">
                  {subjectCounts[subj] || 0}
                </span>
              </button>
            ))}
            {availableSubjects.length > 6 && (
              <button
                type="button"
                onClick={() => setShowAllSubjectsRow((prev) => !prev)}
                className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white cursor-pointer"
              >
                {showAllSubjectsRow ? 'Less' : 'Expand »'}
              </button>
            )}
          </div>

          {/* Small-Rounded Topic Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              type="button"
              onClick={() => handleSelectSubject('All')}
              className={`min-h-[40px] sm:min-h-0 px-3.5 py-1.5 rounded-md border text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedSubject === 'All'
                  ? 'bg-slate-950 dark:bg-white border-slate-950 dark:border-white text-white dark:text-slate-950 font-semibold'
                  : 'bg-white dark:bg-[#121824] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              All Topics
            </button>

            {availableSubjects.map((subj) => (
              <button
                key={subj}
                type="button"
                onClick={() => handleSelectSubject(subj)}
                className={`min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md border text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedSubject === subj
                    ? 'bg-slate-950 dark:bg-white border-slate-950 dark:border-white text-white dark:text-slate-950 font-semibold'
                    : 'bg-white dark:bg-[#121824] border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {selectedSubject !== subj && SUBJECT_ICON_MAP[subj]}
                {subj}
              </button>
            ))}
          </div>

          {/* Search, Sort, Difficulty & Random Picker Toolbar */}
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121824] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
              <div className="relative flex-1 min-w-[150px]">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="Search questions or year..."
                  aria-label="Filter PYQ questions"
                  className="w-full min-h-[40px] sm:min-h-0 pl-8 pr-3 py-1.5 rounded-md text-xs bg-slate-100 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-800 focus:bg-white dark:focus:bg-[#0B0F17] focus:border-indigo-600 dark:focus:border-amber-400 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none transition-colors"
                />
              </div>

              <button
                type="button"
                onClick={cycleSort}
                title={`Sort by: ${sortMode}`}
                className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B0F17] hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer shrink-0"
              >
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span className="capitalize">{sortMode}</span>
              </button>

              <button
                type="button"
                onClick={cycleDifficulty}
                title="Filter by difficulty"
                className={`min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-medium cursor-pointer shrink-0 ${
                  diffFilter !== 'All'
                    ? 'bg-indigo-600 dark:bg-amber-400 border-indigo-600 dark:border-amber-400 text-white dark:text-slate-950 font-semibold'
                    : 'bg-slate-50 dark:bg-[#0B0F17] border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{diffFilter === 'Medium' ? 'Med.' : diffFilter}</span>
              </button>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3 text-xs text-slate-600 dark:text-slate-400 shrink-0">
              <span className="font-mono-tabular font-medium">
                <strong className="text-slate-950 dark:text-white">
                  {filteredQuestions.length}
                </strong>{' '}
                Questions
              </span>
              <button
                type="button"
                onClick={handlePickRandom}
                title="Practice a random PYQ"
                className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-950 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-200 text-xs font-semibold transition-colors cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Random PYQ</span>
              </button>
            </div>
          </div>

          {/* RIGHT WORKSPACE BODY: Instant 4-MCQ Practice Solver OR Question Bank List */}
          {activeProblem ? (
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121824] p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2.5 pb-4 border-b border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setActiveProblemId(null)}
                  className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to Questions
                </button>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0B0F17] text-xs font-mono-tabular text-slate-700 dark:text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    {formatTimer(elapsedSeconds)}
                  </span>
                  <button
                    type="button"
                    disabled={currentIdx <= 0}
                    onClick={() =>
                      currentIdx > 0 &&
                      setActiveProblemId(filteredQuestions[currentIdx - 1].id)
                    }
                    className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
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
                    className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-mono-tabular font-semibold text-slate-950 dark:text-white">
                  #{activeProblem.id}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeProblem.subject}</span>
                <span aria-hidden="true">·</span>
                <span>{activeProblem.examRef}</span>
                <span aria-hidden="true">·</span>
                <span
                  className={`font-semibold ${difficultyColor(activeProblem.difficulty)}`}
                >
                  {difficultyLabel(activeProblem.difficulty)}
                </span>
              </div>

              <h2 className="text-base sm:text-lg font-bold text-slate-950 dark:text-white mt-2">
                {activeProblem.id}. {activeProblem.title}
              </h2>

              <div className="mt-3 px-3.5 py-2.5 rounded-md bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold text-slate-950 dark:text-white">
                  Exam Focus:{' '}
                </span>
                {activeProblem.objective}
              </div>

              <p className="text-sm sm:text-[15px] text-slate-900 dark:text-slate-100 leading-relaxed mt-4 font-medium">
                {activeProblem.question}
              </p>

              {activeProblem.statements && activeProblem.statements.length > 0 && (
                <ol className="mt-3 space-y-1.5 pl-5 list-decimal text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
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
                    'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B0F17] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200';
                  if (!isSubmitted && isSelected) {
                    style =
                      'border-indigo-600 dark:border-amber-400 bg-indigo-50 dark:bg-amber-950/30 text-indigo-950 dark:text-amber-100 font-semibold';
                  } else if (isSubmitted && isRight) {
                    style =
                      'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200 font-semibold';
                  } else if (isSubmitted && isSelected && !isRight) {
                    style =
                      'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-950 dark:text-rose-200';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isSubmitted}
                      onClick={() => setSelectedOption(optIdx)}
                      className={`w-full min-h-[46px] text-left px-4 py-3 rounded-md text-xs sm:text-sm border transition-colors flex items-start gap-3 cursor-pointer disabled:cursor-default ${style}`}
                    >
                      <span className="font-mono-tabular text-xs font-bold text-slate-500 dark:text-slate-400 mt-0.5">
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
                    className="min-h-[44px] sm:min-h-0 px-5 py-2.5 rounded-md text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-slate-950 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    Check Answer
                  </button>
                ) : (
                  <>
                    <div className="text-xs font-semibold">
                      {selectedOption === activeProblem.correctIndex ? (
                        <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="w-4 h-4" />
                          Correct Answer ({formatTimer(elapsedSeconds)})
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-rose-700 dark:text-rose-400">
                          <XCircle className="w-4 h-4" />
                          Incorrect — Correct option is (
                          {String.fromCharCode(65 + activeProblem.correctIndex)})
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handleResetQuestion}
                        className="min-h-[40px] sm:min-h-0 px-3 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        Try Again
                      </button>
                      {currentIdx >= 0 && currentIdx < filteredQuestions.length - 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setActiveProblemId(filteredQuestions[currentIdx + 1].id)
                          }
                          className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-md text-xs font-semibold bg-slate-950 dark:bg-white text-white dark:text-slate-950 cursor-pointer"
                        >
                          Next Question
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>

              {isSubmitted && (
                <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  <span className="font-semibold text-slate-950 dark:text-white">
                    Explanation:{' '}
                  </span>
                  {activeProblem.explanation}
                </div>
              )}
            </div>
          ) : (
            <div>
              {filteredQuestions.length === 0 ? (
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121824] p-8 text-center">
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    No PYQs match your active filters
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedExam(null);
                      setSelectedSubject('All');
                      setDiffFilter('All');
                      setLocalSearch('');
                    }}
                    className="mt-3 min-h-[44px] sm:min-h-0 px-4 py-2 rounded-md text-xs font-semibold bg-slate-950 dark:bg-white text-white dark:text-slate-950 cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-[#121824]">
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
                          ? 'bg-slate-50/60 dark:bg-[#121824] hover:bg-indigo-50/50 dark:hover:bg-[#182132]'
                          : 'bg-white dark:bg-[#0E131D] hover:bg-indigo-50/50 dark:hover:bg-[#182132]'
                      }`}
                    >
                      <span className="w-7 sm:w-8 font-mono-tabular text-xs font-semibold text-slate-400 dark:text-slate-500 shrink-0">
                        #{q.id}
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="text-[13px] sm:text-[13.5px] font-semibold text-slate-900 dark:text-slate-100 group-hover:text-indigo-700 dark:group-hover:text-amber-300 truncate">
                          {q.title}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1.5 truncate">
                          <span className="truncate">{q.subject}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{q.examRef}</span>
                        </div>
                      </div>

                      <span className="hidden sm:inline-block w-14 text-right text-xs font-mono-tabular text-slate-500 dark:text-slate-400 shrink-0">
                        {q.accuracy.toFixed(1)}%
                      </span>

                      <span
                        className={`w-10 sm:w-12 text-right text-xs font-semibold shrink-0 ${difficultyColor(
                          q.difficulty
                        )}`}
                      >
                        {difficultyLabel(q.difficulty)}
                      </span>

                      <div
                        title={`Exam repetition (${q.frequency}/6)`}
                        className="hidden sm:flex items-center gap-[2px] w-9 justify-end shrink-0"
                      >
                        {[1, 2, 3, 4, 5, 6].map((bar) => (
                          <span
                            key={bar}
                            className={`w-[2px] h-3 rounded-sm ${
                              bar <= q.frequency
                                ? 'bg-slate-500 dark:bg-slate-400'
                                : 'bg-slate-200 dark:bg-slate-800'
                            }`}
                          />
                        ))}
                      </div>

                      <span className="hidden md:inline-flex items-center text-xs font-semibold text-indigo-600 dark:text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                        Solve →
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Mobile-only Display Ad + Bottom In-Feed Ad */}
          <div className="lg:hidden">
            <AdSlot variant="rectangle" slotId="7777777777" />
          </div>

          <AdSlot variant="infeed" slotId="4444444444" />
        </main>
      </div>
    </div>
  );
};
