import React, { useMemo, useState } from 'react';
import {
  MdAdd,
  MdArrowForward,
  MdCalendarToday,
  MdCancel,
  MdCheckCircle,
  MdChevronLeft,
  MdChevronRight,
  MdDescription,
  MdLayers,
  MdMenuBook,
  MdRemove,
  MdSearch,
  MdShuffle,
  MdTimer,
} from './MaterialIcons';
import {
  ASSETS,
  EXAM_CATALOG,
  OfficialNotice,
  PracticeQuestion,
  SubjectName,
  UpcomingMock,
} from '../data/examData';
import { AdSlot } from './AdSlot';

interface FeedViewProps {
  upcomingMocks: UpcomingMock[];
  notices: OfficialNotice[];
  questions: PracticeQuestion[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenExamPractice: (examId: string, subject?: SubjectName) => void;
  onOpenSubjectPractice: (subject: SubjectName) => void;
  onOpenQuestionPractice: (questionId: number) => void;
  onOpenRandomPractice: () => void;
  onStartCrashCourse: () => void;
  onOpenMocks: () => void;
}

const FEATURED_HERO_EXAMS = [
  { id: 'upsc-cse', label: 'UPSC CSE', tag: 'GS-I & CSAT' },
  { id: 'ssc-cgl', label: 'SSC CGL', tag: '100+ Shift PYQs' },
  { id: 'ibps-po', label: 'IBPS & SBI PO', tag: 'Mains & RBI' },
];

const QUICK_SUBJECTS: SubjectName[] = [
  'Indian Polity',
  'Modern History',
  'Quantitative Aptitude',
  'General Awareness',
  'Reasoning Ability',
  'General Science',
];

const FAQ_ITEMS = [
  {
    q: 'What is GovResultNow?',
    a: 'GovResultNow is an open Indian government examination practice portal for UPSC CSE, SSC CGL, IBPS & SBI PO, RRB NTPC & ALP, NDA & CDS, and State PCS aspirants. You can search previous year questions (PYQs), filter by subject, and take timed mini-mocks directly.',
  },
  {
    q: 'Do I need to sign in or create a student account?',
    a: 'No. Every question bank, subject filter, answer check, explanation, and 5-minute timed mini-mock works immediately without login, registration, or progress tracking.',
  },
  {
    q: 'Which government exams and subjects are covered?',
    a: 'We cover 20 popular Indian government exam tracks — including UPSC CSE & CAPF, SSC CGL/CHSL/CPO/MTS, IBPS & SBI PO/Clerk, RBI Grade B, LIC AAO, RRB NTPC/Group D, NDA & CDS, AFCAT, State PCS, Police SI, CTET, EPFO, and UGC NET — across 11 core subjects.',
  },
  {
    q: 'Are the PYQ practice sets and mini-mocks completely free?',
    a: 'Yes, 100% free. The platform is supported by non-intrusive educational ads and partner exam banners so aspirants never face paywalls or locked questions.',
  },
  {
    q: 'How can I practice questions from a single subject like Indian Polity?',
    a: 'Click any subject tile under "Core subjects" on this page, or use the left exam & subject navigator inside Previous Year Papers to filter instantly.',
  },
];

export const FeedView: React.FC<FeedViewProps> = ({
  upcomingMocks,
  questions,
  onSearchChange,
  onOpenExamPractice,
  onOpenSubjectPractice,
  onOpenQuestionPractice,
  onOpenRandomPractice,
  onStartCrashCourse,
  onOpenMocks,
}) => {
  const [heroSearch, setHeroSearch] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const [demoIdx, setDemoIdx] = useState(0);
  const [demoChoice, setDemoChoice] = useState<number | null>(null);
  const [demoChecked, setDemoChecked] = useState(false);

  const subjectCounts = useMemo(() => {
    const map = new Map<SubjectName, number>();
    for (const q of questions) {
      map.set(q.subject, (map.get(q.subject) ?? 0) + 1);
    }
    return map;
  }, [questions]);

  const activeDemo = questions[demoIdx % questions.length];

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange(heroSearch.trim());
    onStartCrashCourse();
  };

  const platformFeatures = [
    {
      index: '01',
      title: 'Timed Mini-Mocks',
      desc: 'Full 5-minute countdown tests on latest exam patterns with instant accuracy scores and answer reviews.',
      cta: 'Browse tests',
      icon: <MdTimer className="w-4 h-4" />,
      action: onOpenMocks,
    },
    {
      index: '02',
      title: 'Previous Year Papers',
      desc: 'Official UPSC, SSC CGL, IBPS PO, RRB NTPC, and State PCS previous questions filterable by subject and year.',
      cta: 'See the papers',
      icon: <MdDescription className="w-4 h-4" />,
      action: onStartCrashCourse,
    },
    {
      index: '03',
      title: 'Subject-Wise Sets',
      desc: 'Switch seamlessly across 11 core subjects including Polity, History, Economy, Geography, Quant, and Science.',
      cta: 'Explore subjects',
      icon: <MdLayers className="w-4 h-4" />,
      action: () => onOpenSubjectPractice('Indian Polity'),
    },
    {
      index: '04',
      title: 'Random Rapid-Fire',
      desc: 'Launch an instant random MCQ from the full bank with a built-in per-question pacing stopwatch.',
      cta: 'Try random PYQ',
      icon: <MdShuffle className="w-4 h-4" />,
      action: onOpenRandomPractice,
    },
    {
      index: '05',
      title: 'Exam Target Schedule',
      desc: 'View upcoming biweekly UPSC, SSC Tier-II, IBPS PO, and RRB CBT-2 national mock test calendars.',
      cta: 'View schedule',
      icon: <MdCalendarToday className="w-4 h-4" />,
      action: onOpenMocks,
    },
    {
      index: '06',
      title: 'Verified Explanations',
      desc: 'Every single MCQ includes detailed statutory articles, mathematical shortcuts, and NCERT-backed notes.',
      cta: 'Open study bank',
      icon: <MdMenuBook className="w-4 h-4" />,
      action: onStartCrashCourse,
    },
  ];

  return (
    <div className="bg-[var(--bg)] text-[var(--text)]">
      {/* SECTION 1: HERO BAND (Full-viewport warm espresso opening) */}
      <section className="relative overflow-hidden bg-[var(--hero-bg)] text-[var(--hero-text)] border-b border-[var(--hero-border)] min-h-[calc(100svh-3.5rem)] flex items-center">
        <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 py-7 sm:py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left Copy & Search */}
            <div className="lg:col-span-6 min-w-0 space-y-4 sm:space-y-5">
              <button
                type="button"
                onClick={onStartCrashCourse}
                className="inline-flex max-w-full min-w-0 items-center gap-2 sm:gap-2.5 px-3 py-1.5 bg-[var(--hero-surface)] hover:border-[var(--accent)] border border-[var(--hero-border)] text-[11px] sm:text-xs text-[var(--hero-text)] transition-colors cursor-pointer text-left rounded-md"
              >
                <span className="px-1.5 py-0.5 bg-[var(--accent)] text-[10px] font-bold text-[var(--accent-text)] shrink-0 rounded">
                  FREE
                </span>
                <span className="truncate min-w-0">
                  Direct PYQs for UPSC, SSC, Banking &amp; Railways — Zero Login
                </span>
                <MdArrowForward className="w-3.5 h-3.5 shrink-0 opacity-80" />
              </button>

              <h1 className="text-[26px] sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] [text-wrap:balance]">
                Practise for UPSC, SSC, Banking and State PCS on{' '}
                <span className="text-[var(--accent)]">real exam-style tests</span>
              </h1>

              <p className="text-xs sm:text-base text-[var(--hero-muted)] leading-relaxed max-w-xl">
                Full subject and exam question banks, previous year papers across {EXAM_CATALOG.length} national recruitment tracks, and timed mini-mocks with verified explanations.
              </p>

              {/* Search Bar */}
              <form
                onSubmit={handleHeroSearchSubmit}
                className="flex items-center bg-[var(--surface-elevated)] border border-[var(--border)] p-1 sm:p-1.5 w-full max-w-lg rounded-md"
              >
                <MdSearch className="w-4 h-4 text-[var(--text-muted)] ml-2 sm:ml-2.5 shrink-0" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Search any question, Article, or exam"
                  aria-label="Search any PYQ or exam"
                  className="flex-1 min-w-0 px-2.5 sm:px-3 py-2 text-xs sm:text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] bg-transparent focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] transition-colors shrink-0 cursor-pointer min-h-[38px] rounded"
                >
                  Search
                </button>
              </form>

              {/* Primary & Secondary CTAs */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                <button
                  type="button"
                  onClick={onOpenMocks}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] transition-colors cursor-pointer whitespace-nowrap rounded-md"
                >
                  Start a mock test
                  <MdArrowForward className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={onStartCrashCourse}
                  className="inline-flex items-center justify-center px-3 sm:px-5 py-2.5 min-h-[44px] text-xs sm:text-sm font-semibold bg-[var(--hero-surface)] hover:border-[var(--accent)] border border-[var(--hero-border)] text-[var(--hero-text)] transition-colors cursor-pointer whitespace-nowrap rounded-md"
                >
                  Practice PYQs
                </button>
              </div>

              {/* Clean Bottom Stats Row */}
              <div className="pt-2 sm:pt-4 grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-3 sm:gap-x-8 text-[11px] sm:text-xs text-[var(--hero-muted)]">
                <div>
                  <span className="font-mono-tabular font-bold text-[var(--hero-text)] text-xs sm:text-sm block sm:inline">
                    {questions.length}+
                  </span>{' '}
                  official PYQs
                </div>
                <div>
                  <span className="font-mono-tabular font-bold text-[var(--hero-text)] text-xs sm:text-sm block sm:inline">
                    {EXAM_CATALOG.length}
                  </span>{' '}
                  exam tracks
                </div>
                <div>
                  <span className="font-mono-tabular font-bold text-[var(--hero-text)] text-xs sm:text-sm block sm:inline">
                    {subjectCounts.size}
                  </span>{' '}
                  core subjects
                </div>
              </div>
            </div>

            {/* Right Static Exam Spotlight Panel */}
            <div className="lg:col-span-6 min-w-0">
              <div className="border border-[var(--hero-border)] bg-[var(--hero-surface)] p-2 sm:p-2.5 rounded-md">
                <div className="relative overflow-hidden min-h-[240px] sm:min-h-[280px] flex rounded">
                  <img
                    src={ASSETS.heroExamLibrary}
                    alt="Indian Government Exam PYQ Archive"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[var(--hero-bg)]/85" />
                  <div className="relative w-full p-4 sm:p-7 flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 bg-[var(--accent)] text-[10px] font-bold tracking-wide text-[var(--accent-text)] rounded">
                        OFFICIAL PYQ ARCHIVE
                      </span>
                      <span className="text-[11px] font-mono-tabular text-[var(--hero-muted)]">
                        {questions.length} Questions
                      </span>
                    </div>

                    <div className="max-w-md">
                      <h2 className="text-lg sm:text-2xl font-bold text-[var(--hero-text)] leading-tight">
                        UPSC CSE, SSC CGL &amp; Banking Solved Papers
                      </h2>
                      <p className="text-xs text-[var(--hero-muted)] mt-1.5 leading-relaxed">
                        Filter instantly by exam track, subject, and exam year — including full SSC CGL Shift-2 sets with official solutions.
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {FEATURED_HERO_EXAMS.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => onOpenExamPractice(item.id)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] text-xs font-semibold bg-[var(--hero-bg)] hover:border-[var(--accent)] border border-[var(--hero-border)] text-[var(--hero-text)] transition-colors cursor-pointer rounded-md"
                          >
                            <span>{item.label}</span>
                            <span className="text-[10px] text-[var(--accent)] font-mono-tabular">
                              {item.tag}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between px-1">
                <span className="text-xs text-[var(--hero-muted)]">
                  Updated with 2020–2024 Official Exam Papers
                </span>
                <button
                  type="button"
                  onClick={onStartCrashCourse}
                  className="text-xs font-medium text-[var(--hero-muted)] hover:text-[var(--hero-text)] cursor-pointer"
                >
                  All exam banks →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: EXAM DIRECTORY & CORE SUBJECTS (Unified --bg Band) */}
      <section className="py-12 sm:py-14 bg-[var(--bg)] border-b border-[var(--border)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          {/* Top Leaderboard Ad neatly integrated inside container */}
          <div className="mb-10">
            <AdSlot variant="leaderboard" slotId="1111111111" dismissible />
          </div>

          {/* Unified Section Header */}
          <div className="pb-5 mb-7 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--accent)]">
                EXAM DIRECTORY
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[var(--text)]">
                Choose an exam track or core subject
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)]">
                Open any national recruitment board directly into filtered previous year papers and solutions.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartCrashCourse}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Open all {EXAM_CATALOG.length} exams
              <MdArrowForward className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 6 Featured Exam Track Cards — Consistent Architectural Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EXAM_CATALOG.slice(0, 6).map((exam) => {
              const count = questions.filter((q) =>
                exam.subjects.includes(q.subject)
              ).length;
              return (
                <button
                  key={exam.id}
                  type="button"
                  onClick={() => onOpenExamPractice(exam.id)}
                  className="border border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--accent)] p-5 text-left flex flex-col justify-between gap-4 transition-colors cursor-pointer group min-w-0 rounded-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-[var(--accent)] truncate">
                        {exam.authority.split('·')[0].trim()}
                      </span>
                      <span className="px-2 py-0.5 text-[11px] font-mono-tabular font-bold bg-[var(--accent-soft)] text-[var(--accent)] shrink-0 rounded">
                        {count} PYQs
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                      {exam.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-[var(--text-muted)] leading-relaxed line-clamp-2">
                      {exam.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2 text-xs">
                    <span className="text-[11px] text-[var(--text-muted)] truncate">
                      {exam.subjects.slice(0, 3).join(' · ')}
                    </span>
                    <span className="font-semibold text-[var(--accent)] inline-flex items-center gap-1 shrink-0">
                      Practice
                      <MdArrowForward className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Quick Subject Filter Row — Same Card Language */}
          <div className="mt-8 pt-6 border-t border-[var(--border)]">
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <span className="text-[11px] font-bold tracking-wider uppercase text-[var(--text-muted)]">
                CORE SUBJECTS
              </span>
              <span className="text-[11px] font-mono-tabular text-[var(--text-muted)]">
                {subjectCounts.size} Subjects Active
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {QUICK_SUBJECTS.map((subj) => {
                const count = subjectCounts.get(subj) ?? 0;
                return (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => onOpenSubjectPractice(subj)}
                    className="border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] hover:bg-[var(--surface-elevated)] px-3.5 py-3 min-h-[44px] text-left flex flex-col justify-between gap-1.5 transition-colors cursor-pointer min-w-0 rounded-md"
                  >
                    <span className="text-xs font-bold text-[var(--text)] leading-snug line-clamp-1">
                      {subj}
                    </span>
                    <span className="text-[11px] font-mono-tabular text-[var(--accent)] font-semibold">
                      {count} Qs →
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: LIVE PYQ SOLVER & MOCK SCHEDULE (Unified --surface Band) */}
      <section className="py-12 sm:py-14 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          {/* Unified Section Header */}
          <div className="pb-5 mb-7 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--accent)]">
                LIVE PRACTICE WORKSPACE
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[var(--text)]">
                Solve a real question &amp; check upcoming mocks
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)]">
                Test an official MCQ with instant verification, or jump straight into timed 5-minute mock papers.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenMocks}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline shrink-0 cursor-pointer self-start sm:self-auto"
            >
              View all mock tests
              <MdArrowForward className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Live Interactive Sample Question + In-Feed Ad */}
            <div className="lg:col-span-8 min-w-0 space-y-5">
              {activeDemo && (
                <div className="border border-[var(--border)] bg-[var(--surface-elevated)] p-5 sm:p-6 rounded-md">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <span className="font-bold tracking-wider uppercase text-[var(--accent)]">
                          {activeDemo.subject}
                        </span>
                        <span className="text-[var(--text-muted)]" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-mono-tabular text-[var(--text-muted)]">
                          {activeDemo.year}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-[var(--text)] mt-0.5 truncate">
                        {activeDemo.examRef}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setDemoIdx(
                            (prev) => (prev - 1 + questions.length) % questions.length
                          );
                          setDemoChoice(null);
                          setDemoChecked(false);
                        }}
                        aria-label="Previous question"
                        className="min-w-[36px] min-h-[36px] flex items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)] cursor-pointer rounded"
                      >
                        <MdChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDemoIdx((prev) => (prev + 1) % questions.length);
                          setDemoChoice(null);
                          setDemoChecked(false);
                        }}
                        aria-label="Next question"
                        className="min-w-[36px] min-h-[36px] flex items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)] cursor-pointer rounded"
                      >
                        <MdChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-4 text-sm sm:text-[15px] font-semibold text-[var(--text)] leading-relaxed">
                    {activeDemo.question}
                  </p>

                  {activeDemo.statements && activeDemo.statements.length > 0 && (
                    <ol className="mt-2.5 pl-5 list-decimal space-y-1 text-xs sm:text-sm text-[var(--text-muted)]">
                      {activeDemo.statements.map((st, idx) => (
                        <li key={idx}>{st}</li>
                      ))}
                    </ol>
                  )}

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeDemo.options.map((opt, idx) => {
                      const isSel = demoChoice === idx;
                      const isRight = idx === activeDemo.correctIndex;
                      let cls =
                        'border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--accent)]';
                      if (!demoChecked && isSel) {
                        cls =
                          'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)] font-semibold';
                      } else if (demoChecked && isRight) {
                        cls =
                          'border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--success)] font-semibold';
                      } else if (demoChecked && isSel && !isRight) {
                        cls =
                          'border-[var(--error-border)] bg-[var(--error-soft)] text-[var(--error)]';
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={demoChecked}
                          onClick={() => setDemoChoice(idx)}
                          className={`text-left px-3.5 py-2.5 min-h-[44px] text-xs sm:text-[13px] border transition-colors flex items-start gap-2 cursor-pointer disabled:cursor-default rounded-md ${cls}`}
                        >
                          <span className="font-mono-tabular font-bold shrink-0">
                            ({String.fromCharCode(65 + idx)})
                          </span>
                          <span className="leading-snug">{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                    {!demoChecked ? (
                      <button
                        type="button"
                        disabled={demoChoice === null}
                        onClick={() => setDemoChecked(true)}
                        className="px-4 py-2 min-h-[38px] text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed rounded-md"
                      >
                        Check Answer
                      </button>
                    ) : (
                      <div className="flex items-center gap-3">
                        {demoChoice === activeDemo.correctIndex ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--success)]">
                            <MdCheckCircle className="w-4 h-4" />
                            Correct Answer
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--error)]">
                            <MdCancel className="w-4 h-4" />
                            Correct: ({String.fromCharCode(65 + activeDemo.correctIndex)})
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setDemoIdx((prev) => (prev + 1) % questions.length);
                            setDemoChoice(null);
                            setDemoChecked(false);
                          }}
                          className="text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                        >
                          Next PYQ →
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => onOpenQuestionPractice(activeDemo.id)}
                      className="text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
                    >
                      Open in Full Solver →
                    </button>
                  </div>

                  {demoChecked && (
                    <p className="mt-3 p-3 bg-[var(--surface)] border border-[var(--border)] text-xs text-[var(--text-muted)] leading-relaxed rounded-md">
                      <span className="font-semibold text-[var(--text)]">
                        Explanation:{' '}
                      </span>
                      {activeDemo.explanation}
                    </p>
                  )}
                </div>
              )}

              <AdSlot variant="infeed" slotId="3333333333" />
            </div>

            {/* Right: 300x250 Display Ad + Upcoming Mock Schedule */}
            <aside className="lg:col-span-4 min-w-0 space-y-5">
              <AdSlot variant="rectangle" slotId="2222222222" />

              <div className="border border-[var(--border)] bg-[var(--surface-elevated)] p-5 rounded-md">
                <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                  <h3 className="text-sm font-bold text-[var(--text)]">
                    Upcoming Mock Schedule
                  </h3>
                  <button
                    type="button"
                    onClick={onOpenMocks}
                    className="text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    Open →
                  </button>
                </div>
                <div className="divide-y divide-[var(--border)] mt-1">
                  {upcomingMocks.slice(0, 3).map((m) => (
                    <div key={m.id} className="py-3">
                      <div className="text-[11px] font-mono-tabular text-[var(--text-muted)]">
                        {m.inDaysText} · {m.exam}
                      </div>
                      <button
                        type="button"
                        onClick={onOpenMocks}
                        className="text-xs font-semibold text-[var(--text)] hover:text-[var(--accent)] text-left mt-0.5 cursor-pointer"
                      >
                        {m.title}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 4: PLATFORM WORKFLOW (Unified --bg Band) */}
      <section className="py-12 sm:py-14 bg-[var(--bg)] border-b border-[var(--border)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          {/* Unified Section Header */}
          <div className="pb-5 mb-7 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--accent)]">
                PLATFORM WORKFLOW
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[var(--text)]">
                Everything you need to prepare
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)]">
                Consistent tools from your first subject drill to full timed mock practice.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenRandomPractice}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] hover:underline shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Launch random PYQ
              <MdArrowForward className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {platformFeatures.map((feat) => (
              <div
                key={feat.title}
                className="border border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--accent)] p-5 flex flex-col justify-between gap-5 transition-colors rounded-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
                    <span className="inline-flex items-center gap-2 text-[var(--accent)]">
                      {feat.icon}
                      <span className="text-[11px] font-mono-tabular font-bold">
                        {feat.index}
                      </span>
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)] font-medium">
                      Free Tool
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-[var(--text)]">
                    {feat.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[var(--text-muted)] leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={feat.action}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    <span>{feat.cta}</span>
                    <MdArrowForward className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: COMMON QUESTIONS & DIRECT PRACTICE CTA (Unified --surface Band) */}
      <section className="py-12 sm:py-14 bg-[var(--surface)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Unified Header + Action Summary Card */}
            <div className="lg:col-span-5 min-w-0 space-y-5">
              <div className="pb-5 border-b border-[var(--border)]">
                <p className="text-[11px] font-bold tracking-wider uppercase text-[var(--accent)]">
                  ABOUT GOVRESULTNOW
                </p>
                <h2 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-[var(--text)]">
                  Questions aspirants ask
                </h2>
                <p className="mt-1.5 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  Everything on GovResultNow runs openly in your browser — official papers, year filters, and timed mock arenas with zero sign-up.
                </p>
              </div>

              <div className="border border-[var(--border)] bg-[var(--surface-elevated)] p-5 space-y-4 rounded-md">
                <div>
                  <div className="text-sm font-bold text-[var(--text)]">
                    Ready to start solving?
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-muted)] leading-relaxed">
                    Jump directly into {questions.length}+ official PYQs across {EXAM_CATALOG.length} recruitment tracks or open a 5-minute mock test.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={onStartCrashCourse}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] transition-colors cursor-pointer rounded-md"
                  >
                    Open Practice Bank
                    <MdArrowForward className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenMocks}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[42px] text-xs font-semibold bg-[var(--surface)] hover:border-[var(--accent)] border border-[var(--border)] text-[var(--text)] transition-colors cursor-pointer rounded-md"
                  >
                    Mock Arena
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Clean Divided FAQ Accordion List */}
            <div className="lg:col-span-7 min-w-0 border border-[var(--border)] bg-[var(--surface-elevated)] divide-y divide-[var(--border)] rounded-md overflow-hidden">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 min-h-[52px] text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[var(--bg)] transition-colors"
                    >
                      <span className="text-xs sm:text-sm font-semibold text-[var(--text)]">
                        {item.q}
                      </span>
                      <span className="w-6 h-6 bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0 rounded">
                        {isOpen ? (
                          <MdRemove className="w-3.5 h-3.5" />
                        ) : (
                          <MdAdd className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-3 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed bg-[var(--bg)] border-t border-[var(--border)]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
