import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  ChevronRight,
  Delete,
  Download,
  ExternalLink,
  Flag,
  Layers,
  Maximize2,
  Printer,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
  XCircle,
} from 'lucide-react';
import {
  EXAM_CATALOG,
  ExamInfo,
  PracticeQuestion,
  SubjectName,
} from '../data/examData';
import {
  DirectoryExamItem,
  EXAM_DIRECTORY_CATEGORIES,
} from '../data/examDirectory';
import { MdArrowBack } from './MaterialIcons';

export interface PracticeViewProps {
  questions: PracticeQuestion[];
  initialExamId?: string | null;
  initialSubject?: SubjectName | null;
  initialMode?: 'chapter' | 'paper';
  searchQuery: string;
  onOpenQuestion: (
    questionId: number,
    queue: PracticeQuestion[],
    contextLabel: string
  ) => void;
  onSelectExamRoute?: (examId: string | null) => void;
  onBackHome?: () => void;
  onOpenMocks?: () => void;
}

type QuestionTypeFilter = 'all' | 'numerical' | 'mcq';

interface AttemptRecord {
  status: 'correct' | 'incorrect';
  submittedValue: string;
  selectedIndex?: number;
}

const BOOKMARKS_STORAGE_KEY = 'govresultnow_bookmarks_v1';
const PAGE_SIZE = 20;

function loadBookmarks(): number[] {
  try {
    const raw = window.localStorage.getItem(BOOKMARKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id) => typeof id === 'number')
      : [];
  } catch {
    return [];
  }
}

function getExamDirectoryMeta(examId: string | null): {
  item: DirectoryExamItem | null;
  categoryLabel: string | null;
} {
  if (!examId) return { item: null, categoryLabel: null };
  for (const cat of EXAM_DIRECTORY_CATEGORIES) {
    const found = cat.exams.find((e) => e.catalogExamId === examId);
    if (found) return { item: found, categoryLabel: cat.shortLabel };
  }
  return { item: null, categoryLabel: null };
}

export function getIsolatedExamQuestions(
  questions: PracticeQuestion[],
  exam: ExamInfo | null
): PracticeQuestion[] {
  if (!exam) return questions;
  const exact = questions.filter((q) => q.examId === exam.id);
  if (exact.length > 0) return exact;
  return questions.filter((q) => exam.subjects.includes(q.subject));
}

function getQuestionType(q: PracticeQuestion): 'numerical' | 'mcq' {
  return q.questionType === 'numerical' ? 'numerical' : 'mcq';
}

function getQuestionSection(q: PracticeQuestion): string {
  return q.section?.trim() || q.subject;
}

function getQuestionChapter(q: PracticeQuestion): string {
  return (
    q.chapter?.trim() ||
    q.objective.split('&')[0].split('—')[0].trim() ||
    q.subject
  );
}

function getMarks(q: PracticeQuestion): { positive: number; negative: number } {
  if (q.marks) return q.marks;
  if (q.examId === 'jee-main' || q.examId === 'jee-advanced' || q.examId === 'neet') {
    return { positive: 4, negative: 1 };
  }
  if (q.examId === 'upsc-cse') return { positive: 2, negative: 0.66 };
  if (q.examId === 'ssc-cgl' || q.examId === 'ssc-chsl') {
    return { positive: 2, negative: 0.5 };
  }
  return { positive: 1, negative: 0.25 };
}

function isNumericalCorrect(input: string, expected: string): boolean {
  const cleanInput = input.trim();
  const cleanExpected = expected.trim();
  if (!cleanInput || !cleanExpected) return false;
  if (cleanInput === cleanExpected) return true;
  const a = Number(cleanInput);
  const b = Number(cleanExpected);
  if (Number.isFinite(a) && Number.isFinite(b)) {
    return Math.abs(a - b) <= 1e-4;
  }
  return false;
}

const KEYPAD_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '-'];

export const PracticeView: React.FC<PracticeViewProps> = ({
  questions,
  initialExamId = null,
  initialSubject = null,
  initialMode = 'chapter',
  searchQuery,
  onOpenQuestion,
  onSelectExamRoute,
  onBackHome,
  onOpenMocks,
}) => {
  const selectedExam = useMemo<ExamInfo | null>(() => {
    if (!initialExamId) return null;
    return EXAM_CATALOG.find((e) => e.id === initialExamId) ?? null;
  }, [initialExamId]);

  const { item: directoryExam, categoryLabel } = useMemo(
    () => getExamDirectoryMeta(selectedExam?.id ?? null),
    [selectedExam]
  );

  const [mode, setMode] = useState<'chapter' | 'paper'>(initialMode);
  const [selectedSubject, setSelectedSubject] = useState<SubjectName | 'All'>(
    initialSubject ?? 'All'
  );
  const [selectedChapter, setSelectedChapter] = useState<string | null>(null);
  const [selectedTypeFilter, setSelectedTypeFilter] =
    useState<QuestionTypeFilter>('all');
  const [selectedPaperRef, setSelectedPaperRef] = useState<string | null>(null);
  const [localSearch, setLocalSearch] = useState('');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [bookmarks, setBookmarks] = useState<number[]>(loadBookmarks);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [printSheetOpen, setPrintSheetOpen] = useState(false);
  const [printIncludeAnswers, setPrintIncludeAnswers] = useState(true);
  const mainScrollRef = useRef<HTMLElement | null>(null);

  // Per-question inline interaction states
  const [numericalInputs, setNumericalInputs] = useState<Record<number, string>>({});
  const [selectedOptions, setSelectedOptions] = useState<Record<number, number>>({});
  const [attempts, setAttempts] = useState<Record<number, AttemptRecord>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<number, boolean>>({});

  // Sync route changes cleanly & reset exam-specific sub-filters
  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    setSelectedSubject(initialSubject ?? 'All');
    setSelectedChapter(null);
    setSelectedTypeFilter('all');
    setSelectedPaperRef(null);
    setBookmarkedOnly(false);
    setLocalSearch('');
    setVisibleCount(PAGE_SIZE);
    mainScrollRef.current?.scrollTo({ top: 0 });
  }, [initialExamId, initialSubject]);

  useEffect(() => {
    mainScrollRef.current?.scrollTo({ top: 0 });
  }, [mode, selectedSubject, selectedChapter, selectedTypeFilter, selectedPaperRef]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage errors
    }
  }, [bookmarks]);

  useEffect(() => {
    if (!mobileDrawerOpen && !printSheetOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileDrawerOpen(false);
        setPrintSheetOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileDrawerOpen, printSheetOpen]);

  // 1. Strict Exam Pool (ONLY this exam's questions)
  const examPool = useMemo(
    () => getIsolatedExamQuestions(questions, selectedExam),
    [questions, selectedExam]
  );

  // 2. Subjects belonging strictly to this exam's pool
  const availableSubjects = useMemo<SubjectName[]>(() => {
    const present = Array.from(new Set(examPool.map((q) => q.subject)));
    if (!selectedExam) return present;
    const ordered = selectedExam.subjects.filter((s) => present.includes(s));
    const extras = present.filter((s) => !ordered.includes(s));
    return [...ordered, ...extras];
  }, [examPool, selectedExam]);

  // Ensure selectedSubject stays valid for this exam
  const effectiveSubject: SubjectName | 'All' = useMemo(() => {
    if (selectedSubject === 'All') return 'All';
    return availableSubjects.includes(selectedSubject) ? selectedSubject : 'All';
  }, [selectedSubject, availableSubjects]);

  // 3. Subject-scoped pool (for building Left Sidebar Chapters & Papers)
  const subjectPool = useMemo(() => {
    if (effectiveSubject === 'All') return examPool;
    return examPool.filter((q) => q.subject === effectiveSubject);
  }, [examPool, effectiveSubject]);

  // 4. Build hierarchical Chapter tree: Section -> Chapter -> Types present
  const chapterTree = useMemo(() => {
    const sectionMap = new Map<
      string,
      Map<
        string,
        {
          count: number;
          hasNumerical: boolean;
          hasMcq: boolean;
        }
      >
    >();

    for (const q of subjectPool) {
      const sec = getQuestionSection(q);
      const chap = getQuestionChapter(q);
      let chapMap = sectionMap.get(sec);
      if (!chapMap) {
        chapMap = new Map();
        sectionMap.set(sec, chapMap);
      }
      const existing = chapMap.get(chap) ?? {
        count: 0,
        hasNumerical: false,
        hasMcq: false,
      };
      existing.count += 1;
      if (getQuestionType(q) === 'numerical') existing.hasNumerical = true;
      else existing.hasMcq = true;
      chapMap.set(chap, existing);
    }

    return Array.from(sectionMap.entries()).map(([section, chapMap]) => ({
      section,
      chapters: Array.from(chapMap.entries()).map(([chapter, meta]) => ({
        chapter,
        ...meta,
      })),
    }));
  }, [subjectPool]);

  // 5. Build Year -> Paper/Shift tree for Paper-wise mode
  const paperTree = useMemo(() => {
    const yearMap = new Map<number, Map<string, number>>();
    for (const q of subjectPool) {
      let refMap = yearMap.get(q.year);
      if (!refMap) {
        refMap = new Map();
        yearMap.set(q.year, refMap);
      }
      refMap.set(q.examRef, (refMap.get(q.examRef) ?? 0) + 1);
    }
    return Array.from(yearMap.entries())
      .sort((a, b) => b[0] - a[0])
      .map(([year, refMap]) => ({
        year,
        papers: Array.from(refMap.entries()).map(([examRef, count]) => ({
          examRef,
          count,
        })),
      }));
  }, [subjectPool]);

  // 6. Final Filtered Center Feed
  const filteredQuestions = useMemo(() => {
    const qStr = (localSearch || searchQuery).trim().toLowerCase();
    return subjectPool
      .filter((q) => {
        if (mode === 'chapter') {
          if (selectedChapter && getQuestionChapter(q) !== selectedChapter) {
            return false;
          }
          if (selectedTypeFilter !== 'all' && getQuestionType(q) !== selectedTypeFilter) {
            return false;
          }
        } else {
          if (selectedPaperRef && q.examRef !== selectedPaperRef) {
            return false;
          }
        }
        if (bookmarkedOnly && !bookmarks.includes(q.id)) {
          return false;
        }
        if (!qStr) return true;
        return (
          q.title.toLowerCase().includes(qStr) ||
          q.question.toLowerCase().includes(qStr) ||
          q.examRef.toLowerCase().includes(qStr) ||
          getQuestionChapter(q).toLowerCase().includes(qStr) ||
          q.subject.toLowerCase().includes(qStr) ||
          String(q.year).includes(qStr)
        );
      })
      .sort((a, b) => b.year - a.year || a.id - b.id);
  }, [
    subjectPool,
    mode,
    selectedChapter,
    selectedTypeFilter,
    selectedPaperRef,
    bookmarkedOnly,
    bookmarks,
    localSearch,
    searchQuery,
  ]);

  const displayedQuestions = useMemo(
    () => filteredQuestions.slice(0, visibleCount),
    [filteredQuestions, visibleCount]
  );

  // Live session score across the currently opened exam pool
  const sessionStats = useMemo(() => {
    const examIds = new Set(examPool.map((q) => q.id));
    let attempted = 0;
    let correct = 0;
    let score = 0;
    for (const [idStr, rec] of Object.entries(attempts)) {
      const id = Number(idStr);
      if (!examIds.has(id)) continue;
      const q = examPool.find((item) => item.id === id);
      if (!q) continue;
      const marks = getMarks(q);
      attempted += 1;
      if (rec.status === 'correct') {
        correct += 1;
        score += marks.positive;
      } else {
        score -= marks.negative;
      }
    }
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    return { attempted, correct, score, accuracy };
  }, [attempts, examPool]);

  const examBookmarkedCount = useMemo(
    () => examPool.filter((q) => bookmarks.includes(q.id)).length,
    [examPool, bookmarks]
  );

  const examDisplayName =
    directoryExam?.name ?? selectedExam?.name ?? 'All Exam PYQs';

  const contextLabel = `${examDisplayName} · ${
    effectiveSubject === 'All' ? 'All Subjects' : effectiveSubject
  }${selectedChapter ? ` · ${selectedChapter}` : ''}`;

  const activePdfLabel =
    selectedChapter ??
    (effectiveSubject === 'All' ? examDisplayName : effectiveSubject);

  const activePaperForPdf =
    selectedPaperRef ??
    filteredQuestions[0]?.examRef ??
    `${examDisplayName} Full Paper Set`;

  // Handlers
  const handleSelectSubject = (subj: SubjectName | 'All') => {
    setSelectedSubject(subj);
    setSelectedChapter(null);
    setSelectedTypeFilter('all');
    setSelectedPaperRef(null);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSelectChapter = (
    chapter: string | null,
    typeFilter: QuestionTypeFilter = 'all'
  ) => {
    setMode('chapter');
    setSelectedChapter(chapter);
    setSelectedTypeFilter(typeFilter);
    setVisibleCount(PAGE_SIZE);
    setMobileDrawerOpen(false);
  };

  const handleSelectPaper = (examRef: string | null) => {
    setMode('paper');
    setSelectedPaperRef(examRef);
    setVisibleCount(PAGE_SIZE);
    setMobileDrawerOpen(false);
  };

  const toggleBookmark = (questionId: number) => {
    setBookmarks((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  };

  const handleKeypadPress = (questionId: number, key: string) => {
    setNumericalInputs((prev) => {
      const curr = prev[questionId] ?? '';
      if (key === '-' && curr.length > 0) return prev;
      if (key === '.' && curr.includes('.')) return prev;
      if (curr.length >= 12) return prev;
      return { ...prev, [questionId]: curr + key };
    });
  };

  const handleKeypadBackspace = (questionId: number) => {
    setNumericalInputs((prev) => {
      const curr = prev[questionId] ?? '';
      return { ...prev, [questionId]: curr.slice(0, -1) };
    });
  };

  const handleCheckNumerical = (q: PracticeQuestion) => {
    const val = (numericalInputs[q.id] ?? '').trim();
    if (!val) return;
    const expected = q.numericalAnswer ?? q.options[q.correctIndex] ?? '';
    const ok = isNumericalCorrect(val, expected);
    setAttempts((prev) => ({
      ...prev,
      [q.id]: {
        status: ok ? 'correct' : 'incorrect',
        submittedValue: val,
      },
    }));
    setRevealedSolutions((prev) => ({ ...prev, [q.id]: true }));
  };

  const handleCheckMcq = (q: PracticeQuestion) => {
    const sel = selectedOptions[q.id];
    if (sel === undefined) return;
    const ok = sel === q.correctIndex;
    setAttempts((prev) => ({
      ...prev,
      [q.id]: {
        status: ok ? 'correct' : 'incorrect',
        submittedValue: q.options[sel],
        selectedIndex: sel,
      },
    }));
    setRevealedSolutions((prev) => ({ ...prev, [q.id]: true }));
  };

  const handleResetQuestion = (questionId: number) => {
    setAttempts((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
    setRevealedSolutions((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
    setNumericalInputs((prev) => ({ ...prev, [questionId]: '' }));
    setSelectedOptions((prev) => {
      const next = { ...prev };
      delete next[questionId];
      return next;
    });
  };

  const handleResetSession = () => {
    const examIds = new Set(examPool.map((q) => q.id));
    setAttempts((prev) => {
      const next: Record<number, AttemptRecord> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (!examIds.has(Number(k))) next[Number(k)] = v;
      }
      return next;
    });
    setRevealedSolutions({});
    setNumericalInputs({});
    setSelectedOptions({});
  };

  // Left Sidebar Contents (reused on desktop sticky pane + mobile drawer)
  const renderSidebarNavigation = () => (
    <div className="space-y-4">
      {mode === 'chapter' ? (
        <>
          <div className="pb-2 border-b border-[var(--divider)]">
            <div className="text-[11px] font-semibold tracking-[0.07em] uppercase text-[var(--muted)]">
              CHAPTERS
            </div>
            <div className="mt-0.5 text-[15px] font-semibold text-[var(--ink)] truncate">
              {effectiveSubject === 'All' ? 'All Subjects' : effectiveSubject}
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleSelectChapter(null, 'all')}
            className={`w-full text-left px-3 py-2 rounded-[8px] text-[13px] font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${
              selectedChapter === null
                ? 'bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#1E3A8A]/40 dark:text-[#93C5FD]'
                : 'text-[var(--body)] hover:bg-[var(--bg-alt)] hover:text-[var(--ink)]'
            }`}
          >
            <span>All Chapters</span>
            <span className="text-[11.5px] tabular-nums opacity-75">
              {subjectPool.length}
            </span>
          </button>

          {chapterTree.map((group) => (
            <div key={group.section} className="space-y-2.5">
              <div className="px-1 text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[var(--muted)]">
                {group.section}
              </div>

              <div className="space-y-2">
                {group.chapters.map((ch) => {
                  const isChapActive = selectedChapter === ch.chapter;
                  const showTypeChildren = ch.hasNumerical && ch.hasMcq;
                  return (
                    <div key={ch.chapter} className="space-y-0.5">
                      <button
                        type="button"
                        onClick={() => handleSelectChapter(ch.chapter, 'all')}
                        className={`w-full text-left px-2.5 py-1.5 rounded-[7px] text-[13.5px] font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isChapActive && selectedTypeFilter === 'all'
                            ? 'bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#1E3A8A]/40 dark:text-[#93C5FD]'
                            : 'text-[var(--ink)] hover:bg-[var(--bg-alt)]'
                        }`}
                      >
                        <span className="truncate">{ch.chapter}</span>
                        <span className="text-[11px] font-medium text-[var(--muted)] tabular-nums shrink-0">
                          {ch.count}
                        </span>
                      </button>

                      {/* Sub-items matching screenshot: Numerical / MCQ (Single Correct Answer) */}
                      <div className="pl-2 space-y-0.5">
                        {ch.hasNumerical && (
                          <button
                            type="button"
                            onClick={() =>
                              handleSelectChapter(ch.chapter, 'numerical')
                            }
                            className={`w-full text-left px-2.5 py-1.5 rounded-[7px] text-[12.5px] font-medium transition-colors cursor-pointer ${
                              isChapActive && selectedTypeFilter === 'numerical'
                                ? 'bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#1E3A8A]/40 dark:text-[#93C5FD]'
                                : 'text-[var(--body)] hover:bg-[var(--bg-alt)] hover:text-[var(--ink)]'
                            }`}
                          >
                            Numerical
                          </button>
                        )}
                        {ch.hasMcq && (
                          <button
                            type="button"
                            onClick={() => handleSelectChapter(ch.chapter, 'mcq')}
                            className={`w-full text-left px-2.5 py-1.5 rounded-[7px] text-[12.5px] font-medium transition-colors cursor-pointer ${
                              isChapActive &&
                              (selectedTypeFilter === 'mcq' ||
                                (!showTypeChildren && isChapActive))
                                ? 'bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#1E3A8A]/40 dark:text-[#93C5FD]'
                                : 'text-[var(--body)] hover:bg-[var(--bg-alt)] hover:text-[var(--ink)]'
                            }`}
                          >
                            MCQ (Single Correct Answer)
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </>
      ) : (
        <>
          <div className="pb-2 border-b border-[var(--divider)]">
            <div className="text-[11px] font-semibold tracking-[0.07em] uppercase text-[var(--muted)]">
              PAPERS &amp; SHIFTS
            </div>
            <div className="mt-0.5 text-[15px] font-semibold text-[var(--ink)] truncate">
              {examDisplayName}
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleSelectPaper(null)}
            className={`w-full text-left px-3 py-2 rounded-[8px] text-[13px] font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${
              selectedPaperRef === null
                ? 'bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#1E3A8A]/40 dark:text-[#93C5FD]'
                : 'text-[var(--body)] hover:bg-[var(--bg-alt)] hover:text-[var(--ink)]'
            }`}
          >
            <span>All Papers &amp; Shifts</span>
            <span className="text-[11.5px] tabular-nums opacity-75">
              {subjectPool.length}
            </span>
          </button>

          {paperTree.map((group) => (
            <div key={group.year} className="space-y-1.5">
              <div className="px-1 text-[10.5px] font-semibold tracking-[0.08em] uppercase text-[var(--muted)] tabular-nums">
                {group.year} Papers
              </div>
              <div className="space-y-1">
                {group.papers.map((p) => {
                  const active = selectedPaperRef === p.examRef;
                  return (
                    <button
                      key={p.examRef}
                      type="button"
                      onClick={() => handleSelectPaper(p.examRef)}
                      className={`w-full text-left px-2.5 py-2 rounded-[7px] text-[12.5px] font-medium flex items-start justify-between gap-2 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#1E3A8A]/40 dark:text-[#93C5FD]'
                          : 'text-[var(--body)] hover:bg-[var(--bg-alt)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span className="leading-snug">{p.examRef}</span>
                      <span className="text-[11px] tabular-nums shrink-0 opacity-75">
                        {p.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );

  return (
    <div className="bg-[var(--bg-alt)] text-[var(--text)] min-h-[calc(100vh-3.5rem)] lg:h-[calc(100dvh-3.5rem)] lg:flex lg:flex-col lg:overflow-hidden print:h-auto print:overflow-visible print:bg-white">
      {/* Mobile Left Sidebar Drawer (< lg) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 print:hidden ${
          mobileDrawerOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileDrawerOpen}
      >
        <div
          onClick={() => setMobileDrawerOpen(false)}
          className="absolute inset-0 bg-[var(--scrim)]"
        />
        <aside className="relative h-full w-[300px] max-w-[86vw] bg-[var(--card)] border-r border-[var(--border)] flex flex-col">
          <div className="h-14 px-4 border-b border-[var(--border)] flex items-center justify-between shrink-0">
            <span className="text-[14px] font-semibold text-[var(--ink)]">
              {mode === 'chapter' ? 'Select Chapter' : 'Select Paper'}
            </span>
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(false)}
              aria-label="Close sidebar"
              className="w-8 h-8 flex items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] rounded-[6px] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            {renderSidebarNavigation()}
          </div>
        </aside>
      </div>

      {/* Printable Study Sheet / PDF Preview Modal */}
      {printSheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 print:static print:p-0 print:block"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-sheet-title"
        >
          <div
            onClick={() => setPrintSheetOpen(false)}
            className="absolute inset-0 bg-[var(--scrim)] print:hidden"
          />
          <div className="relative w-full max-w-[780px] max-h-[88vh] bg-[var(--card)] border border-[var(--border)] rounded-[12px] shadow-[var(--float-shadow)] flex flex-col overflow-hidden print:max-h-none print:border-0 print:shadow-none">
            <div className="px-5 py-4 border-b border-[var(--border)] flex items-center justify-between gap-3 print:hidden">
              <div>
                <h2
                  id="pdf-sheet-title"
                  className="text-[16px] font-semibold text-[var(--ink)]"
                >
                  {examDisplayName} · Printable PYQ Study Sheet
                </h2>
                <p className="text-[12px] text-[var(--muted)] mt-0.5">
                  {filteredQuestions.length} questions ·{' '}
                  {selectedChapter ?? activePdfLabel}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <label className="inline-flex items-center gap-1.5 text-[12px] text-[var(--body)] cursor-pointer select-none px-2.5 py-1.5 border border-[var(--border)] rounded-[6px] bg-[var(--bg-alt)]">
                  <input
                    type="checkbox"
                    checked={printIncludeAnswers}
                    onChange={(e) => setPrintIncludeAnswers(e.target.checked)}
                    className="accent-[#2563EB]"
                  />
                  <span>Include Answer Key</span>
                </label>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[12.5px] font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-[6px] cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPrintSheetOpen(false)}
                  aria-label="Close print preview"
                  className="w-8 h-8 flex items-center justify-center text-[var(--muted)] hover:text-[var(--ink)] rounded-[6px] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-5 bg-white text-stone-900 print:overflow-visible print:p-0">
              <div className="pb-3 border-b border-stone-200 flex items-baseline justify-between gap-4">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                    GovResultNow · Verified PYQ Archive
                  </div>
                  <h3 className="text-[18px] font-bold text-stone-900 mt-0.5">
                    {examDisplayName} — {activePdfLabel}
                  </h3>
                </div>
                <span className="text-[12px] text-stone-600 tabular-nums">
                  {filteredQuestions.length} Questions
                </span>
              </div>

              <div className="space-y-4">
                {filteredQuestions.slice(0, 30).map((q, idx) => (
                  <div
                    key={q.id}
                    className="pb-4 border-b border-stone-200 last:border-b-0 break-inside-avoid"
                  >
                    <div className="text-[11px] font-semibold text-stone-500 mb-1">
                      Q{idx + 1}. [{q.examRef}] · {getQuestionChapter(q)}
                    </div>
                    <p className="text-[13.5px] font-medium text-stone-900 leading-relaxed">
                      {q.question}
                    </p>
                    {getQuestionType(q) === 'mcq' && (
                      <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[12.5px] text-stone-700">
                        {q.options.map((opt, oi) => (
                          <div key={oi}>
                            ({String.fromCharCode(65 + oi)}) {opt}
                          </div>
                        ))}
                      </div>
                    )}
                    {printIncludeAnswers && (
                      <div className="mt-2 p-2.5 bg-stone-50 border border-stone-200 rounded-[6px] text-[12px] text-stone-700">
                        <span className="font-semibold text-emerald-700">
                          Answer:{' '}
                          {getQuestionType(q) === 'numerical'
                            ? q.numericalAnswer ?? q.options[q.correctIndex]
                            : `(${String.fromCharCode(65 + q.correctIndex)}) ${
                                q.options[q.correctIndex]
                              }`}
                        </span>
                        <span className="block mt-1 text-stone-600">
                          {q.explanation}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TOP EXAM ISOLATION CONTEXT BAR */}
      <div className="shrink-0 bg-[var(--card)] border-b border-[var(--border)] print:hidden">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-3 space-y-3">
          {/* Row 1: Exam Identity + Back Home + Mode Switch */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() =>
                  onBackHome ? onBackHome() : onSelectExamRoute?.(null)
                }
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[12.5px] font-medium border border-[var(--border)] bg-[var(--bg-alt)] hover:bg-[var(--card-hover)] hover:border-[var(--border-strong)] text-[var(--ink)] rounded-[7px] transition-colors cursor-pointer shrink-0"
              >
                <MdArrowBack className="w-3.5 h-3.5 text-[var(--muted)]" />
                <span className="hidden sm:inline">All Exams</span>
              </button>

              <div className="flex items-center gap-2.5 min-w-0">
                {directoryExam && (
                  <div className="w-9 h-9 rounded-[8px] border border-[var(--border)] bg-white p-1 flex items-center justify-center shrink-0">
                    <img
                      src={directoryExam.iconUrl}
                      alt={`${examDisplayName} icon`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h1 className="text-[17px] sm:text-[19px] font-bold tracking-tight text-[var(--ink)] truncate">
                      {examDisplayName}
                    </h1>
                    {categoryLabel && (
                      <span className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-semibold bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#1E3A8A]/40 dark:text-[#93C5FD] rounded-[5px] shrink-0">
                        {categoryLabel}
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-[var(--muted)] truncate tabular-nums">
                    {selectedExam
                      ? `${selectedExam.authority} · ${examPool.length} verified PYQs`
                      : `Combined archive across all ${EXAM_CATALOG.length} exams (${examPool.length} questions)`}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Controls: Search + Chapter-wise / Paper-wise Toggle */}
            <div className="flex flex-wrap items-center gap-2">
              {!selectedExam && (
                <select
                  value=""
                  onChange={(e) => {
                    if (e.target.value) onSelectExamRoute?.(e.target.value);
                  }}
                  aria-label="Open specific exam dashboard"
                  className="px-2.5 py-1.5 text-[12.5px] font-medium border border-[var(--border)] bg-[var(--bg-alt)] text-[var(--ink)] rounded-[7px] cursor-pointer"
                >
                  <option value="">Jump to Exam Dashboard...</option>
                  {EXAM_CATALOG.map((ex) => (
                    <option key={ex.id} value={ex.id}>
                      {ex.name}
                    </option>
                  ))}
                </select>
              )}

              <div className="relative w-44 sm:w-56">
                <Search className="w-3.5 h-3.5 text-[var(--muted)] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder={`Search in ${directoryExam?.shortTag ?? 'PYQs'}...`}
                  aria-label="Search within exam questions"
                  className="w-full pl-8 pr-7 py-1.5 text-[12.5px] bg-[var(--bg-alt)] border border-[var(--border)] focus:border-[#2563EB] text-[var(--ink)] placeholder:text-[var(--muted)] rounded-[7px] focus:outline-none"
                />
                {localSearch && (
                  <button
                    type="button"
                    onClick={() => setLocalSearch('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="inline-flex p-0.5 bg-[var(--bg-alt)] border border-[var(--border)] rounded-[8px]">
                <button
                  type="button"
                  onClick={() => {
                    setMode('chapter');
                    setSelectedPaperRef(null);
                  }}
                  className={`px-3 py-1 text-[12px] font-semibold rounded-[6px] transition-colors cursor-pointer ${
                    mode === 'chapter'
                      ? 'bg-[var(--card)] text-[#2563EB] dark:text-[#60A5FA] shadow-xs'
                      : 'text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  Chapter-wise
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('paper');
                    setSelectedChapter(null);
                    setSelectedTypeFilter('all');
                  }}
                  className={`px-3 py-1 text-[12px] font-semibold rounded-[6px] transition-colors cursor-pointer ${
                    mode === 'paper'
                      ? 'bg-[var(--card)] text-[#2563EB] dark:text-[#60A5FA] shadow-xs'
                      : 'text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  Paper-wise
                </button>
              </div>
            </div>
          </div>

          {/* Row 2: Subject Tabs strictly belonging to this Exam */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              type="button"
              onClick={() => handleSelectSubject('All')}
              className={`px-3 py-1.5 text-[12.5px] font-semibold rounded-[7px] whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                effectiveSubject === 'All'
                  ? 'bg-[#2563EB] border-[#2563EB] text-white'
                  : 'bg-[var(--bg-alt)] border-[var(--border)] text-[var(--body)] hover:text-[var(--ink)] hover:border-[var(--border-strong)]'
              }`}
            >
              All Subjects ({examPool.length})
            </button>

            {availableSubjects.map((subj) => {
              const count = examPool.filter((q) => q.subject === subj).length;
              const active = effectiveSubject === subj;
              return (
                <button
                  key={subj}
                  type="button"
                  onClick={() => handleSelectSubject(subj)}
                  className={`px-3 py-1.5 text-[12.5px] font-semibold rounded-[7px] whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#2563EB] border-[#2563EB] text-white'
                      : 'bg-[var(--bg-alt)] border-[var(--border)] text-[var(--body)] hover:text-[var(--ink)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {subj}{' '}
                  <span
                    className={`ml-1 text-[11px] tabular-nums ${
                      active ? 'text-blue-100' : 'text-[var(--muted)]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3-COLUMN EXAM WORKSPACE: Left & Right fit content; ONLY Center Questions scroll */}
      <div className="w-full max-w-[1380px] mx-auto px-4 sm:px-6 py-4 lg:py-5 lg:flex-1 lg:min-h-0 lg:overflow-hidden print:hidden">
        {/* Mobile Chapter/Paper Trigger */}
        <div className="lg:hidden mb-3 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-[13px] font-semibold bg-[var(--card)] border border-[var(--border)] rounded-[8px] text-[var(--ink)] cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>
              {mode === 'chapter'
                ? selectedChapter ?? 'All Chapters'
                : selectedPaperRef ?? 'All Papers'}
            </span>
          </button>

          <span className="text-[12.5px] text-[var(--muted)] tabular-nums">
            {filteredQuestions.length} Questions
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)_272px] xl:grid-cols-[268px_minmax(0,1fr)_300px] gap-4 xl:gap-5 items-start lg:h-full">
          {/* LEFT SIDEBAR: Fits strictly its content height */}
          <aside
            aria-label={mode === 'chapter' ? 'Chapters navigation' : 'Papers navigation'}
            className="hidden lg:block h-fit lg:max-h-full lg:overflow-y-auto bg-[var(--card)] border border-[var(--border)] rounded-[12px] p-3.5"
          >
            {renderSidebarNavigation()}
          </aside>

          {/* CENTER FEED: ONLY THIS QUESTIONS SECTION SCROLLS ON DESKTOP */}
          <main
            ref={mainScrollRef}
            className="min-w-0 space-y-4 lg:h-full lg:overflow-y-auto lg:pr-1 lg:pb-6"
          >
            {/* Active filter chips bar (only shown when sub-filter active) */}
            {(selectedChapter || selectedPaperRef || bookmarkedOnly || localSearch) && (
              <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 bg-[var(--card)] border border-[var(--border)] rounded-[10px] text-[12.5px]">
                <div className="flex flex-wrap items-center gap-2 text-[var(--body)]">
                  <span className="font-medium text-[var(--muted)]">Showing:</span>
                  {selectedChapter && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[5px] bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#1E3A8A]/40 dark:text-[#93C5FD] font-semibold">
                      {selectedChapter}
                      {selectedTypeFilter !== 'all' && (
                        <span>
                          · {selectedTypeFilter === 'numerical' ? 'Numerical' : 'MCQ'}
                        </span>
                      )}
                    </span>
                  )}
                  {selectedPaperRef && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[5px] bg-[#EFF6FF] text-[#1D4ED8] dark:bg-[#1E3A8A]/40 dark:text-[#93C5FD] font-semibold">
                      {selectedPaperRef}
                    </span>
                  )}
                  {bookmarkedOnly && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[5px] bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300 font-semibold">
                      Bookmarked Only
                    </span>
                  )}
                  <span className="tabular-nums text-[var(--muted)]">
                    ({filteredQuestions.length} matching)
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedChapter(null);
                    setSelectedTypeFilter('all');
                    setSelectedPaperRef(null);
                    setBookmarkedOnly(false);
                    setLocalSearch('');
                  }}
                  className="text-[12px] font-semibold text-[#2563EB] hover:underline cursor-pointer"
                >
                  Clear filters
                </button>
              </div>
            )}

            {filteredQuestions.length === 0 ? (
              <div className="bg-[var(--card)] border border-[var(--border)] rounded-[12px] p-8 text-center space-y-3">
                <p className="text-[15px] font-semibold text-[var(--ink)]">
                  No questions match your active filters in {examDisplayName}.
                </p>
                <p className="text-[13px] text-[var(--muted)]">
                  Try clearing the search query or switching back to all chapters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSubject('All');
                    setSelectedChapter(null);
                    setSelectedTypeFilter('all');
                    setSelectedPaperRef(null);
                    setBookmarkedOnly(false);
                    setLocalSearch('');
                  }}
                  className="px-4 py-2 text-[13px] font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-[8px] cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <>
                {displayedQuestions.map((q, index) => {
                  const qType = getQuestionType(q);
                  const marks = getMarks(q);
                  const isBookmarked = bookmarks.includes(q.id);
                  const attempt = attempts[q.id];
                  const showSol = Boolean(revealedSolutions[q.id]);
                  const numVal = numericalInputs[q.id] ?? '';
                  const selectedOpt = selectedOptions[q.id];

                  return (
                    <article
                      key={q.id}
                      className="bg-[var(--card)] border border-[var(--border)] rounded-[12px] p-5 sm:p-6 space-y-4"
                    >
                      {/* Top Header Row: Index Box + Paper Title + Right Action Icons */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <span className="w-7 h-7 rounded-[6px] border border-[var(--border)] bg-[var(--bg-alt)] text-[13px] font-semibold text-[var(--ink)] tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                            {index + 1}
                          </span>
                          <div className="min-w-0">
                            <h2 className="text-[14.5px] font-semibold text-[var(--ink)] leading-snug">
                              {q.examRef}
                            </h2>
                            {/* Question Type + Marking Badges Row */}
                            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                              <span className="px-2 py-0.5 text-[11.5px] font-medium bg-[var(--bg-alt)] border border-[var(--border)] text-[var(--muted)] rounded-[5px]">
                                {qType === 'numerical'
                                  ? 'Numerical'
                                  : 'MCQ (Single Correct)'}
                              </span>
                              <span className="px-1.5 py-0.5 text-[11.5px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60 rounded-[5px] tabular-nums">
                                +{marks.positive}
                              </span>
                              <span className="px-1.5 py-0.5 text-[11.5px] font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/60 rounded-[5px] tabular-nums">
                                {marks.negative > 0 ? `-${marks.negative}` : '0'}
                              </span>
                              <span className="text-[11.5px] text-[var(--muted)] px-1.5 truncate max-w-[220px]">
                                · {getQuestionChapter(q)}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Right Action Icons (Focus Mode + Bookmark Flag) */}
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              onOpenQuestion(q.id, filteredQuestions, contextLabel)
                            }
                            title="Open in full-screen solver"
                            aria-label="Open in full-screen solver"
                            className="w-8 h-8 flex items-center justify-center rounded-[6px] text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bg-alt)] transition-colors cursor-pointer"
                          >
                            <Maximize2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleBookmark(q.id)}
                            title={
                              isBookmarked ? 'Remove bookmark' : 'Bookmark question'
                            }
                            aria-label={
                              isBookmarked ? 'Remove bookmark' : 'Bookmark question'
                            }
                            className={`w-8 h-8 flex items-center justify-center rounded-[6px] transition-colors cursor-pointer ${
                              isBookmarked
                                ? 'text-amber-600 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-300'
                                : 'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--bg-alt)]'
                            }`}
                          >
                            <Flag className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Question Stem */}
                      <div className="space-y-2.5 text-[15px] leading-[1.68] text-[var(--ink)]">
                        <p>{q.question}</p>
                        {q.statements && q.statements.length > 0 && (
                          <ul className="space-y-1.5 pl-4 list-disc text-[14px] text-[var(--body)]">
                            {q.statements.map((st, si) => (
                              <li key={si}>{st}</li>
                            ))}
                          </ul>
                        )}
                      </div>

                      {/* Interactive Answer Section */}
                      {qType === 'numerical' ? (
                        <div className="space-y-3 pt-1">
                          {/* YOUR ANSWER Display Box */}
                          <div className="max-w-[260px] flex items-center justify-between gap-2 px-3 py-2 bg-[var(--bg-alt)] border border-[var(--border)] rounded-[8px]">
                            <span className="text-[10.5px] font-semibold tracking-wider uppercase text-[var(--muted)] shrink-0">
                              YOUR ANSWER
                            </span>
                            <div className="flex items-center gap-1.5 min-w-0">
                              <input
                                type="text"
                                inputMode="decimal"
                                value={numVal}
                                onChange={(e) => {
                                  const next = e.target.value.replace(
                                    /[^0-9.-]/g,
                                    ''
                                  );
                                  setNumericalInputs((prev) => ({
                                    ...prev,
                                    [q.id]: next,
                                  }));
                                }}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handleCheckNumerical(q);
                                }}
                                placeholder="____"
                                aria-label="Numerical answer input"
                                className="w-20 text-right bg-transparent text-[15px] font-semibold text-[var(--ink)] placeholder:text-[var(--faint)] tabular-nums focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={() => handleKeypadBackspace(q.id)}
                                aria-label="Backspace"
                                className="p-1 text-[var(--muted)] hover:text-[var(--ink)] rounded cursor-pointer"
                              >
                                <Delete className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* 3x4 Calculator Keypad matching screenshot */}
                          <div className="max-w-[260px] grid grid-cols-3 gap-2">
                            {KEYPAD_KEYS.map((key) => (
                              <button
                                key={key}
                                type="button"
                                onClick={() => handleKeypadPress(q.id, key)}
                                className="h-10 border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--bg-alt)] active:scale-[0.98] rounded-[8px] text-[15px] font-medium text-[var(--ink)] tabular-nums transition-all cursor-pointer"
                              >
                                {key}
                              </button>
                            ))}
                          </div>

                          <div className="flex items-center gap-3 pt-0.5">
                            <button
                              type="button"
                              onClick={() => handleCheckNumerical(q)}
                              disabled={!numVal.trim()}
                              className="px-4 py-2 text-[13px] font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-45 disabled:cursor-not-allowed text-white rounded-[8px] transition-colors cursor-pointer"
                            >
                              Check answer
                            </button>
                            {attempt && (
                              <button
                                type="button"
                                onClick={() => handleResetQuestion(q.id)}
                                className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                <span>Reset</span>
                              </button>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3 pt-1">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {q.options.map((opt, optIdx) => {
                              const letter = String.fromCharCode(65 + optIdx);
                              const isSelected = selectedOpt === optIdx;
                              const isChecked = Boolean(attempt);
                              const isRightOption = optIdx === q.correctIndex;
                              const isWrongSelected =
                                isChecked &&
                                attempt?.selectedIndex === optIdx &&
                                !isRightOption;

                              let cardStyle =
                                'border-[var(--border)] bg-[var(--card)] hover:bg-[var(--bg-alt)] hover:border-[var(--border-strong)] text-[var(--ink)]';
                              let badgeStyle =
                                'border-[var(--border)] bg-[var(--bg-alt)] text-[var(--muted)]';

                              if (isChecked && isRightOption) {
                                cardStyle =
                                  'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/35 text-emerald-950 dark:text-emerald-100';
                                badgeStyle =
                                  'border-emerald-600 bg-emerald-600 text-white';
                              } else if (isWrongSelected) {
                                cardStyle =
                                  'border-rose-500 bg-rose-50/70 dark:bg-rose-950/35 text-rose-950 dark:text-rose-100';
                                badgeStyle =
                                  'border-rose-600 bg-rose-600 text-white';
                              } else if (isSelected) {
                                cardStyle =
                                  'border-[#2563EB] bg-[#EFF6FF] dark:bg-[#1E3A8A]/35 text-[var(--ink)]';
                                badgeStyle =
                                  'border-[#2563EB] bg-[#2563EB] text-white';
                              }

                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  onClick={() => {
                                    setSelectedOptions((prev) => ({
                                      ...prev,
                                      [q.id]: optIdx,
                                    }));
                                  }}
                                  className={`px-3.5 py-2.5 border rounded-[8px] text-left text-[13.5px] flex items-start gap-2.5 transition-colors cursor-pointer ${cardStyle}`}
                                >
                                  <span
                                    className={`w-6 h-6 rounded-[6px] border text-[12px] font-semibold flex items-center justify-center shrink-0 mt-0.5 ${badgeStyle}`}
                                  >
                                    {letter}
                                  </span>
                                  <span className="leading-snug flex-1">{opt}</span>
                                </button>
                              );
                            })}
                          </div>

                          <div className="flex flex-wrap items-center gap-3 pt-0.5">
                            <button
                              type="button"
                              onClick={() => handleCheckMcq(q)}
                              disabled={selectedOpt === undefined}
                              className="px-4 py-2 text-[13px] font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-45 disabled:cursor-not-allowed text-white rounded-[8px] transition-colors cursor-pointer"
                            >
                              Check answer
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setRevealedSolutions((prev) => ({
                                  ...prev,
                                  [q.id]: !prev[q.id],
                                }))
                              }
                              className="text-[12.5px] font-medium text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                            >
                              {showSol ? 'Hide Solution' : 'View Solution'}
                            </button>

                            {attempt && (
                              <button
                                type="button"
                                onClick={() => handleResetQuestion(q.id)}
                                className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                <span>Reset</span>
                              </button>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Inline Verification & Explanation Banner */}
                      {(attempt || showSol) && (
                        <div
                          className={`p-3.5 rounded-[8px] border text-[13px] space-y-1.5 ${
                            attempt?.status === 'correct'
                              ? 'bg-emerald-50/70 border-emerald-200 dark:bg-emerald-950/30 dark:border-emerald-800/60'
                              : attempt?.status === 'incorrect'
                              ? 'bg-rose-50/70 border-rose-200 dark:bg-rose-950/30 dark:border-rose-800/60'
                              : 'bg-[var(--bg-alt)] border-[var(--border)]'
                          }`}
                        >
                          {attempt ? (
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5 font-semibold">
                                {attempt.status === 'correct' ? (
                                  <>
                                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                    <span className="text-emerald-800 dark:text-emerald-200">
                                      Correct! +{marks.positive} marks
                                    </span>
                                  </>
                                ) : (
                                  <>
                                    <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                                    <span className="text-rose-800 dark:text-rose-200">
                                      Incorrect ({marks.negative > 0 ? `-${marks.negative}` : '0'} marks) · Correct Answer:{' '}
                                      {qType === 'numerical'
                                        ? q.numericalAnswer ??
                                          q.options[q.correctIndex]
                                        : `(${String.fromCharCode(65 + q.correctIndex)}) ${
                                            q.options[q.correctIndex]
                                          }`}
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                          ) : (
                            <div className="font-semibold text-emerald-700 dark:text-emerald-300">
                              Answer:{' '}
                              {qType === 'numerical'
                                ? q.numericalAnswer ?? q.options[q.correctIndex]
                                : `(${String.fromCharCode(65 + q.correctIndex)}) ${
                                    q.options[q.correctIndex]
                                  }`}
                            </div>
                          )}

                          <p className="text-[var(--body)] leading-relaxed">
                            {q.explanation}
                          </p>
                        </div>
                      )}
                    </article>
                  );
                })}

                {/* Load More Pagination for large banks (e.g. SSC CGL 110 PYQs) */}
                {filteredQuestions.length > displayedQuestions.length && (
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 bg-[var(--card)] border border-[var(--border)] rounded-[12px] px-5 py-3.5">
                    <span className="text-[13px] text-[var(--muted)] tabular-nums">
                      Showing {displayedQuestions.length} of{' '}
                      {filteredQuestions.length} questions
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setVisibleCount((prev) => prev + PAGE_SIZE)
                        }
                        className="px-4 py-1.5 text-[13px] font-semibold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-[7px] cursor-pointer"
                      >
                        Load {Math.min(PAGE_SIZE, filteredQuestions.length - displayedQuestions.length)} more
                      </button>
                      <button
                        type="button"
                        onClick={() => setVisibleCount(filteredQuestions.length)}
                        className="px-3.5 py-1.5 text-[13px] font-medium border border-[var(--border)] bg-[var(--bg-alt)] hover:bg-[var(--card-hover)] text-[var(--ink)] rounded-[7px] cursor-pointer"
                      >
                        Show all
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </main>

          {/* RIGHT UTILITY SIDEBAR: Fits strictly its own content height */}
          <aside className="h-fit lg:max-h-full lg:overflow-y-auto space-y-3">
            {/* 1. Discover More Card */}
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-[12px] overflow-hidden">
              <div className="px-4 py-2.5 border-b border-[var(--divider)] text-[14px] font-semibold text-[var(--ink)]">
                Discover more
              </div>
              <div className="divide-y divide-[var(--divider)]">
                <button
                  type="button"
                  onClick={() => onOpenMocks?.()}
                  className="w-full px-4 py-2.5 text-left flex items-center justify-between gap-2 text-[13px] font-medium text-[var(--body)] hover:bg-[var(--bg-alt)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                >
                  <span>Timed Mini-Mock Tests</span>
                  <ChevronRight className="w-4 h-4 text-[var(--muted)] shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setMode((prev) => (prev === 'chapter' ? 'paper' : 'chapter'))
                  }
                  className="w-full px-4 py-2.5 text-left flex items-center justify-between gap-2 text-[13px] font-medium text-[var(--body)] hover:bg-[var(--bg-alt)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                >
                  <span>
                    Browse{' '}
                    {mode === 'chapter'
                      ? 'Paper-wise Shifts'
                      : 'Chapter-wise Topics'}
                  </span>
                  <ChevronRight className="w-4 h-4 text-[var(--muted)] shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => setBookmarkedOnly((prev) => !prev)}
                  className="w-full px-4 py-2.5 text-left flex items-center justify-between gap-2 text-[13px] font-medium text-[var(--body)] hover:bg-[var(--bg-alt)] hover:text-[var(--ink)] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Bookmark className="w-3.5 h-3.5 text-amber-500" />
                    <span>
                      {bookmarkedOnly
                        ? 'Show All Questions'
                        : `Bookmarked (${examBookmarkedCount})`}
                    </span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-[var(--muted)] shrink-0" />
                </button>
              </div>
            </div>

            {/* 2. Download as PDF Card */}
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-[12px] p-3.5 space-y-2.5">
              <div className="flex items-start gap-3">
                <div className="w-9 h-10 rounded-[7px] border border-rose-200 dark:border-rose-800/70 bg-rose-50 dark:bg-rose-950/40 flex flex-col items-center justify-center shrink-0">
                  <span className="text-[10px] font-bold tracking-tight text-rose-600 dark:text-rose-300">
                    PDF
                  </span>
                </div>
                <div className="min-w-0">
                  <h3 className="text-[14px] font-semibold text-[var(--ink)]">
                    Download as PDF
                  </h3>
                  <p className="text-[11.5px] text-[var(--muted)] leading-snug mt-0.5">
                    Free, with answer key. Print it or study offline.
                  </p>
                </div>
              </div>

              <div className="space-y-1.5 pt-0.5">
                <button
                  type="button"
                  onClick={() => setPrintSheetOpen(true)}
                  className="w-full text-left flex items-start gap-2.5 p-2 -mx-2 rounded-[8px] hover:bg-[var(--bg-alt)] transition-colors cursor-pointer group"
                >
                  <Download className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-[12.5px] font-semibold text-[var(--ink)] group-hover:text-[#2563EB] transition-colors truncate">
                      {activePdfLabel} PYQs
                    </div>
                    <div className="text-[11px] text-[var(--muted)] leading-snug">
                      Every {examDisplayName} question in this view
                    </div>
                  </div>
                </button>

                {directoryExam?.pdfAssetUrl ? (
                  <a
                    href={directoryExam.pdfAssetUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full text-left flex items-start gap-2.5 p-2 -mx-2 rounded-[8px] hover:bg-[var(--bg-alt)] transition-colors group"
                  >
                    <Download className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                    <div className="min-w-0 flex-1">
                      <div className="text-[12.5px] font-semibold text-[var(--ink)] group-hover:text-[#2563EB] transition-colors flex items-center gap-1">
                        <span className="truncate">
                          {examDisplayName} 5-Year E-Book
                        </span>
                        <ExternalLink className="w-3 h-3 shrink-0 text-[var(--muted)]" />
                      </div>
                      <div className="text-[11px] text-[var(--muted)] leading-snug">
                        Official multi-shift full question paper PDF
                      </div>
                    </div>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setPrintIncludeAnswers(false);
                      setPrintSheetOpen(true);
                    }}
                    className="w-full text-left flex items-start gap-2.5 p-2 -mx-2 rounded-[8px] hover:bg-[var(--bg-alt)] transition-colors cursor-pointer group"
                  >
                    <Download className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <div className="text-[12.5px] font-semibold text-[var(--ink)] group-hover:text-[#2563EB] transition-colors line-clamp-2">
                        {activePaperForPdf}
                      </div>
                      <div className="text-[11px] text-[var(--muted)] leading-snug">
                        Clean question paper print sheet
                      </div>
                    </div>
                  </button>
                )}
              </div>
            </div>

            {/* 3. Recommended / Live Session Card (Royal Blue matching screenshot) */}
            <div className="bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white rounded-[12px] p-4 space-y-3">
              <span className="inline-block px-2 py-0.5 text-[10px] font-bold tracking-[0.08em] uppercase bg-white/15 text-white rounded-[4px]">
                RECOMMENDED
              </span>

              <h3 className="text-[16px] font-bold leading-snug">
                Master Your {examDisplayName} Preparation
              </h3>

              <ul className="space-y-1.5 text-[12px] text-blue-50">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-blue-200 shrink-0 mt-0.5" />
                  <span>Chapter-wise, Topic-wise &amp; Paper-wise</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-blue-200 shrink-0 mt-0.5" />
                  <span>Verified Keys &amp; Step Solutions</span>
                </li>
                <li className="flex items-start gap-2">
                  <Layers className="w-4 h-4 text-blue-200 shrink-0 mt-0.5" />
                  <span className="tabular-nums">
                    {sessionStats.attempted > 0
                      ? `Live Score: ${sessionStats.score >= 0 ? '+' : ''}${Number(
                          sessionStats.score.toFixed(2)
                        )} (${sessionStats.correct}/${sessionStats.attempted} · ${
                          sessionStats.accuracy
                        }%)`
                      : `${examPool.length} isolated ${examDisplayName} PYQs`}
                  </span>
                </li>
              </ul>

              <div className="pt-1 space-y-2">
                <button
                  type="button"
                  onClick={() => onOpenMocks?.()}
                  className="w-full py-2 px-3 bg-white hover:bg-blue-50 text-[#1E40AF] text-[13px] font-semibold rounded-[8px] transition-colors cursor-pointer"
                >
                  Attempt Timed Mock Test
                </button>
                {sessionStats.attempted > 0 && (
                  <button
                    type="button"
                    onClick={handleResetSession}
                    className="w-full py-1 text-[12px] font-medium text-blue-100 hover:text-white transition-colors cursor-pointer"
                  >
                    Reset {examDisplayName} session score
                  </button>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
