import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpDown,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Landmark,
  Layers,
  Scale,
  Search,
  Shuffle,
  SlidersHorizontal,
  Star,
  XCircle,
} from 'lucide-react';
import {
  EXAM_CATALOG,
  ExamInfo,
  PracticeQuestion,
  SubjectName,
} from '../data/examData';
import { AdSlot } from './AdSlot';
import { SponsorCarousel } from './SponsorCarousel';

interface PracticeViewProps {
  questions: PracticeQuestion[];
  solvedIds: number[];
  starredIds: number[];
  initialExamId?: string | null;
  onToggleStar: (questionId: number) => void;
  onMarkSolved: (questionId: number, isCorrect: boolean) => void;
  searchQuery: string;
}

type DiffFilter = 'All' | 'Easy' | 'Medium' | 'Hard';
type SortMode = 'id' | 'accuracy' | 'difficulty';

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
// December 2026 starts on Tuesday (index 2) and has 31 days
const DEC_2026_CELLS: (number | null)[] = [
  null,
  null,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
  31,
  null,
  null,
];

const SUBJECT_ICON_MAP: Partial<Record<SubjectName, React.ReactNode>> = {
  'Indian Polity': <Scale className="w-3.5 h-3.5 text-amber-600" />,
  'Modern History': <Landmark className="w-3.5 h-3.5 text-orange-600" />,
  'Indian Economy': <Layers className="w-3.5 h-3.5 text-emerald-600" />,
  Geography: <BookOpen className="w-3.5 h-3.5 text-sky-600" />,
};

export const PracticeView: React.FC<PracticeViewProps> = ({
  questions,
  solvedIds,
  starredIds,
  initialExamId = null,
  onToggleStar,
  onMarkSolved,
  searchQuery,
}) => {
  const [selectedExam, setSelectedExam] = useState<ExamInfo | null>(() =>
    initialExamId ? EXAM_CATALOG.find((e) => e.id === initialExamId) ?? null : null
  );
  const [selectedSubject, setSelectedSubject] = useState<SubjectName | 'All'>('All');
  const [starredOnly, setStarredOnly] = useState(false);
  const [showAllSubjectsRow, setShowAllSubjectsRow] = useState(false);

  const [localSearch, setLocalSearch] = useState('');
  const [diffFilter, setDiffFilter] = useState<DiffFilter>('All');
  const [sortMode, setSortMode] = useState<SortMode>('id');

  const [activeProblemId, setActiveProblemId] = useState<number | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<Record<number, number>>({});
  const [submittedIds, setSubmittedIds] = useState<number[]>([]);

  const [examWidgetSearch, setExamWidgetSearch] = useState('');
  const [examWidgetPage, setExamWidgetPage] = useState(0);

  useEffect(() => {
    if (!initialExamId) {
      setSelectedExam(null);
      setSelectedSubject('All');
      setActiveProblemId(null);
      return;
    }
    const found = EXAM_CATALOG.find((e) => e.id === initialExamId) ?? null;
    setSelectedExam(found);
    setSelectedSubject(found?.subjects[0] ?? 'All');
    setStarredOnly(false);
    setActiveProblemId(null);
  }, [initialExamId]);

  const handleSelectExam = (exam: ExamInfo | null) => {
    setSelectedExam(exam);
    setSelectedSubject('All');
    setStarredOnly(false);
    setActiveProblemId(null);
  };

  const handleSelectSubject = (subj: SubjectName | 'All') => {
    setSelectedSubject(subj);
    setStarredOnly(false);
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
      const matchesStar = !starredOnly || starredIds.includes(q.id);
      const matchesDiff = diffFilter === 'All' || q.difficulty === diffFilter;
      const matchesSearch =
        !combinedQuery ||
        q.title.toLowerCase().includes(combinedQuery) ||
        q.question.toLowerCase().includes(combinedQuery) ||
        q.subject.toLowerCase().includes(combinedQuery) ||
        q.objective.toLowerCase().includes(combinedQuery) ||
        q.examRef.toLowerCase().includes(combinedQuery);

      return (
        matchesExam &&
        matchesSubject &&
        matchesStar &&
        matchesDiff &&
        matchesSearch
      );
    });

    const diffRank: Record<PracticeQuestion['difficulty'], number> = {
      Easy: 1,
      Medium: 2,
      Hard: 3,
    };

    return [...list].sort((a, b) => {
      if (sortMode === 'accuracy') return b.accuracy - a.accuracy;
      if (sortMode === 'difficulty') return diffRank[a.difficulty] - diffRank[b.difficulty];
      return a.id - b.id;
    });
  }, [
    questions,
    selectedExam,
    selectedSubject,
    starredOnly,
    starredIds,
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

  const handleSelectOption = (questionId: number, optionIdx: number) => {
    if (submittedIds.includes(questionId)) return;
    setSelectedOptions((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleSubmitQuestion = (question: PracticeQuestion) => {
    const chosen = selectedOptions[question.id];
    if (chosen === undefined) return;
    if (!submittedIds.includes(question.id)) {
      setSubmittedIds((prev) => [...prev, question.id]);
    }
    onMarkSolved(question.id, chosen === question.correctIndex);
  };

  const handleResetQuestion = (questionId: number) => {
    setSubmittedIds((prev) => prev.filter((id) => id !== questionId));
    setSelectedOptions((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const handlePickRandom = () => {
    const pool = filteredQuestions.length > 0 ? filteredQuestions : questions;
    const unsolved = pool.filter((q) => !solvedIds.includes(q.id));
    const source = unsolved.length > 0 ? unsolved : pool;
    if (source.length === 0) return;
    const pick = source[Math.floor(Math.random() * source.length)];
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
      ? 'text-[#0D9488]'
      : d === 'Medium'
        ? 'text-[#D97706]'
        : 'text-[#DC2626]';

  // Right widget filtered exams
  const widgetExams = useMemo(() => {
    const q = examWidgetSearch.trim().toLowerCase();
    return EXAM_CATALOG.filter(
      (ex) =>
        !q ||
        ex.name.toLowerCase().includes(q) ||
        ex.authority.toLowerCase().includes(q)
    );
  }, [examWidgetSearch]);

  const pageCount = Math.max(1, Math.ceil(widgetExams.length / 4));
  const pagedExams = widgetExams.slice(
    (examWidgetPage % pageCount) * 4,
    (examWidgetPage % pageCount) * 4 + 4
  );

  const visibleSubjectsInline = showAllSubjectsRow
    ? availableSubjects
    : availableSubjects.slice(0, 6);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-6">
      <div className="flex flex-col lg:flex-row gap-7 items-start">
        {/* LEFT SIDEBAR: Exam Tracks & Subjects */}
        <aside className="w-full lg:w-[210px] shrink-0 lg:border-r lg:border-neutral-200 lg:pr-5">
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => handleSelectExam(null)}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                selectedExam === null && !starredOnly
                  ? 'bg-neutral-100 text-neutral-900'
                  : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
              }`}
            >
              <span>All Exam PYQs</span>
              <span className="font-mono-tabular text-[11px] text-neutral-400">
                {questions.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedExam(null);
                setSelectedSubject('All');
                setStarredOnly(true);
                setActiveProblemId(null);
              }}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                starredOnly
                  ? 'bg-amber-50 text-amber-900 font-semibold'
                  : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Star className="w-3.5 h-3.5 text-amber-500" />
                Saved Starred
              </span>
              <span className="font-mono-tabular text-[11px] text-neutral-400">
                {starredIds.length}
              </span>
            </button>
          </div>

          <div className="mt-5 pt-4 border-t border-neutral-200">
            <div className="px-3 text-[11px] font-semibold text-neutral-400 mb-2">
              Government Exams
            </div>
            <div className="space-y-1">
              {EXAM_CATALOG.map((exam) => {
                const isSelected = selectedExam?.id === exam.id;
                return (
                  <div key={exam.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectExam(exam)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-neutral-900 text-white font-semibold'
                          : 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900'
                      }`}
                    >
                      <span className="truncate">{exam.name}</span>
                      <span
                        className={`font-mono-tabular text-[11px] ${
                          isSelected ? 'text-neutral-300' : 'text-neutral-400'
                        }`}
                      >
                        {exam.subjects.length}
                      </span>
                    </button>

                    {/* Subjects nested under active exam in Left Sidebar */}
                    {isSelected && (
                      <div className="mt-1 ml-2 pl-2.5 border-l border-neutral-200 space-y-0.5 py-1">
                        <button
                          type="button"
                          onClick={() => handleSelectSubject('All')}
                          className={`w-full text-left px-2.5 py-1.5 rounded text-[11px] font-medium cursor-pointer ${
                            selectedSubject === 'All'
                              ? 'bg-neutral-100 text-neutral-900 font-semibold'
                              : 'text-neutral-500 hover:text-neutral-900'
                          }`}
                        >
                          All {exam.name} Subjects
                        </button>
                        {exam.subjects.map((sub) => (
                          <button
                            key={sub}
                            type="button"
                            onClick={() => handleSelectSubject(sub)}
                            className={`w-full text-left px-2.5 py-1.5 rounded text-[11px] flex items-center justify-between gap-1 cursor-pointer ${
                              selectedSubject === sub
                                ? 'bg-neutral-100 text-neutral-900 font-semibold'
                                : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
                            }`}
                          >
                            <span className="truncate">{sub}</span>
                            <span className="font-mono-tabular text-[10px] text-neutral-400">
                              {subjectCounts[sub] || 0}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* CENTER MAIN WORKSPACE */}
        <main className="flex-1 min-w-0 w-full space-y-5">
          {/* Top Horizontal Sponsor Banners Carousel (Matching Image 2) */}
          <SponsorCarousel />

          {/* Subject Counts Inline Row (Matching Image 1) */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-600 pt-1">
            {visibleSubjectsInline.map((subj) => (
              <button
                key={subj}
                type="button"
                onClick={() => handleSelectSubject(subj)}
                className={`inline-flex items-center gap-1.5 hover:text-neutral-900 transition-colors cursor-pointer ${
                  selectedSubject === subj ? 'text-neutral-900 font-semibold' : ''
                }`}
              >
                <span>{subj}</span>
                <span className="px-1.5 py-0.5 text-[10px] font-mono-tabular bg-neutral-100 text-neutral-500 rounded-full">
                  {subjectCounts[subj] || 0}
                </span>
              </button>
            ))}
            {availableSubjects.length > 6 && (
              <button
                type="button"
                onClick={() => setShowAllSubjectsRow((prev) => !prev)}
                className="text-xs font-medium text-neutral-500 hover:text-neutral-900 cursor-pointer"
              >
                {showAllSubjectsRow ? 'Less' : 'Expand »'}
              </button>
            )}
          </div>

          {/* Interactive Topic / Subject Pills Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              type="button"
              onClick={() => handleSelectSubject('All')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedSubject === 'All' && !starredOnly
                  ? 'bg-neutral-900 text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              All Topics
            </button>

            {availableSubjects.map((subj) => (
              <button
                key={subj}
                type="button"
                onClick={() => handleSelectSubject(subj)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  selectedSubject === subj
                    ? 'bg-neutral-900 text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                {selectedSubject !== subj && SUBJECT_ICON_MAP[subj]}
                {subj}
              </button>
            ))}
          </div>

          {/* Search, Filter & Progress Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-1 min-w-[220px]">
              <div className="relative flex-1 max-w-[260px]">
                <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="Search questions"
                  aria-label="Filter PYQ questions"
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-neutral-100 hover:bg-neutral-200/70 focus:bg-white border border-transparent focus:border-neutral-300 rounded-full text-neutral-800 placeholder:text-neutral-500 focus:outline-none transition-colors"
                />
              </div>

              <button
                type="button"
                onClick={cycleSort}
                title={`Sort by: ${sortMode}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-xs font-medium text-neutral-700 cursor-pointer"
              >
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span className="hidden sm:inline capitalize">{sortMode}</span>
              </button>

              <button
                type="button"
                onClick={cycleDifficulty}
                title="Filter by difficulty"
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium cursor-pointer ${
                  diffFilter !== 'All'
                    ? 'bg-neutral-900 text-white'
                    : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>{diffFilter === 'Medium' ? 'Med.' : diffFilter}</span>
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs text-neutral-600">
              <span className="font-mono-tabular">
                <span className="font-semibold text-neutral-900">
                  {solvedIds.length}
                </span>
                /{questions.length} Solved
              </span>
              <button
                type="button"
                onClick={handlePickRandom}
                title="Pick a random PYQ"
                className="p-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* CENTER BODY: Either Active 4-MCQ + Objective Solver OR Compact Problem List */}
          {activeProblem ? (
            <div className="border border-neutral-200 rounded-lg bg-white p-6">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-neutral-200">
                <button
                  type="button"
                  onClick={() => setActiveProblemId(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 hover:text-neutral-900 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to Problem List
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentIdx <= 0}
                    onClick={() =>
                      currentIdx > 0 &&
                      setActiveProblemId(filteredQuestions[currentIdx - 1].id)
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium border border-neutral-200 rounded hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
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
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium border border-neutral-200 rounded hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-neutral-500">
                  <span className="font-mono-tabular font-semibold text-neutral-900">
                    #{activeProblem.id}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProblem.subject}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProblem.examRef}</span>
                  <span aria-hidden="true">·</span>
                  <span className={`font-semibold ${difficultyColor(activeProblem.difficulty)}`}>
                    {difficultyLabel(activeProblem.difficulty)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleStar(activeProblem.id)}
                  className="inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-amber-600 cursor-pointer"
                >
                  <Star
                    className={`w-4 h-4 ${
                      starredIds.includes(activeProblem.id)
                        ? 'fill-amber-400 text-amber-500'
                        : 'text-neutral-400'
                    }`}
                  />
                  {starredIds.includes(activeProblem.id) ? 'Saved' : 'Save'}
                </button>
              </div>

              <h2 className="text-base font-bold text-neutral-900 mt-2">
                {activeProblem.id}. {activeProblem.title}
              </h2>

              <div className="mt-3 px-3.5 py-2.5 rounded-md bg-neutral-50 border border-neutral-200 text-xs text-neutral-700">
                <span className="font-semibold text-neutral-900">Objective: </span>
                {activeProblem.objective}
              </div>

              <p className="text-sm text-neutral-900 leading-relaxed mt-4 font-medium">
                {activeProblem.question}
              </p>

              {activeProblem.statements && activeProblem.statements.length > 0 && (
                <ol className="mt-3 space-y-1.5 pl-5 list-decimal text-sm text-neutral-800 leading-relaxed">
                  {activeProblem.statements.map((stmt, sIdx) => (
                    <li key={sIdx}>{stmt}</li>
                  ))}
                </ol>
              )}

              <div className="mt-5 space-y-2.5">
                {activeProblem.options.map((opt, optIdx) => {
                  const chosen = selectedOptions[activeProblem.id];
                  const isSubmitted = submittedIds.includes(activeProblem.id);
                  const isSelected = chosen === optIdx;
                  const isRight = optIdx === activeProblem.correctIndex;

                  let style =
                    'border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-800';
                  if (!isSubmitted && isSelected) {
                    style = 'border-neutral-900 bg-neutral-50 text-neutral-900 font-medium';
                  } else if (isSubmitted && isRight) {
                    style =
                      'border-emerald-500 bg-emerald-50/70 text-emerald-950 font-medium';
                  } else if (isSubmitted && isSelected && !isRight) {
                    style = 'border-rose-400 bg-rose-50/70 text-rose-950';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isSubmitted}
                      onClick={() => handleSelectOption(activeProblem.id, optIdx)}
                      className={`w-full text-left px-4 py-3 text-sm rounded-md border transition-colors flex items-start gap-3 cursor-pointer disabled:cursor-default ${style}`}
                    >
                      <span className="font-mono-tabular text-xs font-semibold text-neutral-500 mt-0.5">
                        ({String.fromCharCode(65 + optIdx)})
                      </span>
                      <span className="flex-1 leading-snug">{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                {!submittedIds.includes(activeProblem.id) ? (
                  <button
                    type="button"
                    disabled={selectedOptions[activeProblem.id] === undefined}
                    onClick={() => handleSubmitQuestion(activeProblem)}
                    className="px-5 py-2 text-xs font-semibold bg-neutral-900 text-white rounded-md hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    Submit Answer
                  </button>
                ) : (
                  <>
                    <div className="text-xs font-semibold">
                      {selectedOptions[activeProblem.id] === activeProblem.correctIndex ? (
                        <span className="inline-flex items-center gap-1.5 text-emerald-700">
                          <CheckCircle2 className="w-4 h-4" />
                          Correct Answer
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-rose-700">
                          <XCircle className="w-4 h-4" />
                          Incorrect — Correct option is ({String.fromCharCode(65 + activeProblem.correctIndex)})
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleResetQuestion(activeProblem.id)}
                      className="text-xs font-medium text-neutral-500 hover:text-neutral-900 cursor-pointer"
                    >
                      Retry Question
                    </button>
                  </>
                )}
              </div>

              {submittedIds.includes(activeProblem.id) && (
                <div className="mt-5 pt-4 border-t border-neutral-200 text-xs text-neutral-700 leading-relaxed">
                  <span className="font-semibold text-neutral-900">Explanation: </span>
                  {activeProblem.explanation}
                </div>
              )}
            </div>
          ) : (
            <div>
              {/* Daily Featured PYQ Row + Problem List */}
              {filteredQuestions.length === 0 ? (
                <div className="border border-neutral-200 rounded-lg p-8 text-center">
                  <p className="text-sm font-medium text-neutral-800">
                    No PYQs match your active filters
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedExam(null);
                      setSelectedSubject('All');
                      setStarredOnly(false);
                      setDiffFilter('All');
                      setLocalSearch('');
                    }}
                    className="mt-3 px-4 py-1.5 text-xs font-medium bg-neutral-900 text-white rounded cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredQuestions.map((q, idx) => {
                    const isSolved = solvedIds.includes(q.id);
                    const isStarred = starredIds.includes(q.id);
                    const isDailyPick = idx === 0 && !starredOnly && diffFilter === 'All';

                    return (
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
                        className={`px-4 py-3 rounded-md flex items-center gap-3.5 transition-colors cursor-pointer ${
                          idx % 2 === 0
                            ? 'bg-[#F7F8FA] hover:bg-[#EEF1F5]'
                            : 'bg-white hover:bg-[#F3F4F6]'
                        }`}
                      >
                        <span className="w-5 shrink-0 flex items-center justify-center">
                          {isSolved ? (
                            <Check className="w-4 h-4 text-[#16A34A]" strokeWidth={2.5} />
                          ) : isDailyPick ? (
                            <CalendarDays className="w-4 h-4 text-[#0A84FF]" />
                          ) : null}
                        </span>

                        <div className="flex-1 min-w-0 flex items-center gap-2.5">
                          <span className="text-[13.5px] font-medium text-neutral-900 truncate">
                            <span className="font-mono-tabular">{q.id}.</span> {q.title}
                          </span>
                          <span className="hidden xl:inline text-[11px] text-neutral-400 shrink-0">
                            {q.examRef}
                          </span>
                        </div>

                        <span className="w-14 text-right text-xs font-mono-tabular text-neutral-500 shrink-0">
                          {q.accuracy.toFixed(1)}%
                        </span>

                        <span
                          className={`w-12 text-right text-xs font-medium shrink-0 ${difficultyColor(
                            q.difficulty
                          )}`}
                        >
                          {difficultyLabel(q.difficulty)}
                        </span>

                        <div
                          title={`Asked frequently (${q.frequency}/6)`}
                          className="hidden sm:flex items-center gap-[2px] w-9 justify-end shrink-0"
                        >
                          {[1, 2, 3, 4, 5, 6].map((bar) => (
                            <span
                              key={bar}
                              className={`w-[2px] h-3 rounded-full ${
                                bar <= q.frequency ? 'bg-neutral-500' : 'bg-neutral-200'
                              }`}
                            />
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleStar(q.id);
                          }}
                          aria-label={isStarred ? 'Remove star' : 'Star question'}
                          className="w-6 flex items-center justify-end shrink-0 cursor-pointer"
                        >
                          <Star
                            className={`w-4 h-4 transition-colors ${
                              isStarred
                                ? 'fill-amber-400 text-amber-500'
                                : 'text-neutral-300 hover:text-amber-400'
                            }`}
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </main>

        {/* RIGHT SIDEBAR: Study Calendar + Google AdSense + Exam Weightage */}
        <aside className="w-full lg:w-[270px] shrink-0 space-y-5">
          {/* Monthly Study Calendar Widget */}
          <div className="border border-neutral-200 rounded-xl p-4 bg-white">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold text-neutral-900">
                Day 13 · Dec 2026
              </div>
              <button
                type="button"
                onClick={() => setActiveProblemId(questions[0]?.id ?? null)}
                className="text-[11px] font-semibold text-[#16A34A] hover:underline cursor-pointer"
              >
                Daily PYQ →
              </button>
            </div>

            <div className="mt-3 grid grid-cols-7 gap-y-1.5 text-center text-[11px]">
              {WEEKDAYS.map((wd, i) => (
                <div key={i} className="text-neutral-400 font-medium">
                  {wd}
                </div>
              ))}
              {DEC_2026_CELLS.map((day, i) => {
                const isToday = day === 13;
                return (
                  <div key={i} className="flex items-center justify-center h-6">
                    {day !== null && (
                      <button
                        type="button"
                        onClick={() => {
                          const pick = questions[(day - 1) % questions.length];
                          if (pick) setActiveProblemId(pick.id);
                        }}
                        className={`w-6 h-6 rounded-full text-[11px] font-mono-tabular flex items-center justify-center transition-colors cursor-pointer ${
                          isToday
                            ? 'bg-[#10B981] text-white font-bold'
                            : 'text-neutral-600 hover:bg-neutral-100'
                        }`}
                      >
                        {day}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Google AdSense Display Unit */}
          <AdSlot variant="rectangle" slotId="7777777777" />

          {/* Exam Boards & Question Counts Widget (Replacing Trending Companies) */}
          <div className="border border-neutral-200 rounded-xl p-4 bg-white">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-bold text-neutral-900">
                Top Govt Exam Banks
              </h3>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setExamWidgetPage((prev) => (prev - 1 + pageCount) % pageCount)
                  }
                  aria-label="Previous exams"
                  className="p-1 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-600 cursor-pointer"
                >
                  <ChevronLeft className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => setExamWidgetPage((prev) => (prev + 1) % pageCount)}
                  aria-label="Next exams"
                  className="p-1 rounded bg-neutral-100 hover:bg-neutral-200 text-neutral-600 cursor-pointer"
                >
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            <div className="relative mt-2.5">
              <Search className="w-3 h-3 text-neutral-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={examWidgetSearch}
                onChange={(e) => {
                  setExamWidgetSearch(e.target.value);
                  setExamWidgetPage(0);
                }}
                placeholder="Search an exam..."
                className="w-full pl-7 pr-2.5 py-1.5 text-[11px] bg-neutral-100 rounded-md text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-neutral-300"
              />
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {pagedExams.map((ex) => {
                const count = questions.filter((q) =>
                  ex.subjects.includes(q.subject)
                ).length;
                const active = selectedExam?.id === ex.id;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => handleSelectExam(ex)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-neutral-900 border-neutral-900 text-white'
                        : 'bg-neutral-50 border-neutral-200 text-neutral-700 hover:bg-neutral-100'
                    }`}
                  >
                    <span>{ex.name}</span>
                    <span
                      className={`font-mono-tabular text-[10px] ${
                        active ? 'text-amber-300' : 'text-amber-600 font-semibold'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
