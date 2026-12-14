import React, { useMemo, useState } from 'react';
import {
  MdAdd,
  MdArrowForward,
  MdCalendarToday,
  MdDescription,
  MdLayers,
  MdMenuBook,
  MdRemove,
  MdSearch,
  MdShuffle,
  MdTimer,
} from './MaterialIcons';
import {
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

const ARCHIVE_COVERAGE_ROWS = [
  { label: 'UPSC CSE & CAPF', detail: 'GS Prelims, Polity, History & Economy' },
  { label: 'SSC CGL, CHSL & CPO', detail: 'Official Shift-I & Shift-II Solved Papers' },
  { label: 'IBPS, SBI & RBI Grade B', detail: 'Quant, Reasoning & Banking Awareness' },
  { label: 'RRB NTPC, ALP & State PCS', detail: 'General Science, NCERT & State GK' },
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
    a: 'Yes, 100% free. The platform is supported by quiet, clearly labeled educational sponsorships so aspirants never face paywalls or locked questions.',
  },
  {
    q: 'How can I practice questions from a single subject like Indian Polity?',
    a: 'Click any subject tile under "Core subjects" on this page, or use the left exam & subject navigator inside Previous Year Papers to filter instantly.',
  },
];

export const FeedView: React.FC<FeedViewProps> = ({
  upcomingMocks,
  notices,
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

  const subjectCounts = useMemo(() => {
    const map = new Map<SubjectName, number>();
    for (const q of questions) {
      map.set(q.subject, (map.get(q.subject) ?? 0) + 1);
    }
    return map;
  }, [questions]);

  const recentQuestions = useMemo(() => questions.slice(0, 5), [questions]);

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
      {/* SECTION 1: FULL-VIEWPORT HERO BAND (Warm Espresso #1C1510) */}
      <section className="bg-[var(--hero-bg)] text-[var(--hero-text)] border-b border-[var(--hero-border)] min-h-[calc(100svh-3.5rem)] flex items-center">
        <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy & Search */}
            <div className="lg:col-span-7 min-w-0 space-y-5">
              <div className="text-[12px] font-medium text-[var(--hero-muted)]">
                Open Access · PYQs for UPSC, SSC, Banking &amp; Railways — No Sign-Up Required
              </div>

              <h1 className="text-[28px] sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.14]">
                Practice previous year questions for UPSC, SSC, Banking, and State PCS.
              </h1>

              <p className="text-[14px] sm:text-[15px] text-[var(--hero-muted)] leading-relaxed max-w-xl">
                Structured question banks across {EXAM_CATALOG.length} national recruitment tracks, official shift papers, and timed mini-mocks with verified explanations.
              </p>

              {/* Search Bar */}
              <form
                onSubmit={handleHeroSearchSubmit}
                className="flex items-center bg-[var(--bg)] border border-[var(--border)] p-1 w-full max-w-lg rounded-[6px]"
              >
                <MdSearch className="w-4 h-4 text-[var(--text-muted)] ml-2.5 shrink-0" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Search any question, Article, or exam"
                  aria-label="Search any PYQ or exam"
                  className="flex-1 min-w-0 px-2.5 py-2 text-[13px] text-[var(--text)] placeholder:text-[var(--text-muted)] bg-transparent focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 text-[13px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] transition-colors shrink-0 cursor-pointer rounded-[6px]"
                >
                  Search
                </button>
              </form>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onStartCrashCourse}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[40px] text-[13px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] transition-colors cursor-pointer whitespace-nowrap rounded-[6px]"
                >
                  Browse PYQ Bank
                  <MdArrowForward className="w-4 h-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={onOpenMocks}
                  className="inline-flex items-center justify-center px-4 py-2.5 min-h-[40px] text-[13px] font-medium bg-[var(--hero-surface)] hover:border-[var(--hero-muted)] border border-[var(--hero-border)] text-[var(--hero-text)] transition-colors cursor-pointer whitespace-nowrap rounded-[6px]"
                >
                  Timed Mini-Mocks
                </button>
              </div>

              {/* Clean Bottom Stats Row */}
              <div className="pt-2 flex flex-wrap items-center gap-x-8 gap-y-2 text-[13px] text-[var(--hero-muted)] tabular-nums">
                <div>
                  <span className="font-semibold text-[var(--hero-text)]">
                    {questions.length}+
                  </span>{' '}
                  official PYQs
                </div>
                <div>
                  <span className="font-semibold text-[var(--hero-text)]">
                    {EXAM_CATALOG.length}
                  </span>{' '}
                  exam tracks
                </div>
                <div>
                  <span className="font-semibold text-[var(--hero-text)]">
                    {subjectCounts.size}
                  </span>{' '}
                  core subjects
                </div>
              </div>
            </div>

            {/* Right Static Archive Coverage Panel (No Clickable Cards) */}
            <div className="lg:col-span-5 min-w-0">
              <div className="border border-[var(--hero-border)] bg-[var(--hero-surface)] p-5 sm:p-6 rounded-[10px]">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--hero-border)]">
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-[var(--hero-muted)]">
                    Archive Coverage
                  </span>
                  <span className="text-[12px] tabular-nums text-[var(--hero-muted)]">
                    2020–2024 Papers
                  </span>
                </div>

                <h2 className="mt-4 text-[18px] font-semibold text-[var(--hero-text)] leading-snug">
                  Official Exam Papers &amp; Verified Keys
                </h2>
                <p className="text-[13px] text-[var(--hero-muted)] mt-1.5 leading-relaxed">
                  Organized by recruitment commission, subject, and official shift year.
                </p>

                <div className="mt-4 divide-y divide-[var(--hero-border)] border-t border-[var(--hero-border)]">
                  {ARCHIVE_COVERAGE_ROWS.map((row) => (
                    <div key={row.label} className="py-3">
                      <div className="text-[13px] font-medium text-[var(--hero-text)]">
                        {row.label}
                      </div>
                      <div className="text-[12px] text-[var(--hero-muted)] mt-0.5">
                        {row.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: EXAM DIRECTORY & CORE SUBJECTS */}
      <section className="py-12 bg-[var(--bg)] border-b border-[var(--border)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <AdSlot variant="leaderboard" slotId="1111111111" />
          </div>

          <div className="pb-4 mb-6 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-wider uppercase text-[var(--text-muted)]">
                Exam Directory
              </p>
              <h2 className="mt-1 text-[20px] sm:text-[22px] font-semibold tracking-tight text-[var(--text)]">
                Choose an exam track or core subject
              </h2>
              <p className="mt-1 text-[13px] text-[var(--text-muted)]">
                Open any national recruitment board directly into filtered previous year papers and solutions.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartCrashCourse}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text)] hover:underline shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Open all {EXAM_CATALOG.length} exams
              <MdArrowForward className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EXAM_CATALOG.slice(0, 6).map((exam) => {
              const count = questions.filter((q) =>
                exam.subjects.includes(q.subject)
              ).length;
              return (
                <div
                  key={exam.id}
                  className="border border-[var(--border)] bg-[var(--surface-elevated)] p-5 text-left flex flex-col justify-between gap-4 min-w-0 rounded-[10px] shadow-[var(--card-shadow)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-medium text-[var(--text-muted)] truncate">
                        {exam.authority.split('·')[0].trim()}
                      </span>
                      <span className="px-2 py-0.5 text-[12px] tabular-nums border border-[var(--border)] text-[var(--text-muted)] shrink-0 rounded-[6px]">
                        {count} PYQs
                      </span>
                    </div>
                    <h3 className="mt-2 text-[16px] font-semibold text-[var(--text)]">
                      {exam.name}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[var(--text-muted)] leading-relaxed line-clamp-2">
                      {exam.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2 text-[12px]">
                    <span className="text-[var(--text-muted)] truncate">
                      {exam.subjects.slice(0, 3).join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenExamPractice(exam.id)}
                      className="font-medium text-[var(--text)] hover:text-[var(--accent)] inline-flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      Practice
                      <MdArrowForward className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Subject Links */}
          <div className="mt-8 pt-6 border-t border-[var(--border)]">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[11px] font-semibold tracking-wider uppercase text-[var(--text-muted)]">
                Core Subjects
              </span>
              <span className="text-[12px] tabular-nums text-[var(--text-muted)]">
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
                    className="border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-elevated)] hover:border-[var(--border-strong)] px-3.5 py-3 text-left flex flex-col justify-between gap-1.5 transition-colors cursor-pointer min-w-0 rounded-[6px]"
                  >
                    <span className="text-[13px] font-medium text-[var(--text)] leading-snug line-clamp-1">
                      {subj}
                    </span>
                    <span className="text-[12px] tabular-nums text-[var(--text-muted)]">
                      {count} Questions →
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: RECENT PYQ INDEX & UPCOMING SCHEDULE (No Inline Quiz) */}
      <section className="py-12 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="pb-4 mb-6 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-wider uppercase text-[var(--text-muted)]">
                Recent Additions
              </p>
              <h2 className="mt-1 text-[20px] sm:text-[22px] font-semibold tracking-tight text-[var(--text)]">
                Latest previous year questions &amp; mock schedule
              </h2>
              <p className="mt-1 text-[13px] text-[var(--text-muted)]">
                Select any question to open the dedicated continuous solver, or check upcoming national mock dates.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartCrashCourse}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text)] hover:underline shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Browse full question bank
              <MdArrowForward className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Clean Question Index List + In-Feed Ad */}
            <div className="lg:col-span-8 min-w-0 space-y-5">
              <div className="border border-[var(--border)] bg-[var(--surface-elevated)] divide-y divide-[var(--border)] rounded-[10px] shadow-[var(--card-shadow)] overflow-hidden">
                {recentQuestions.map((q) => (
                  <div
                    key={q.id}
                    onClick={() => onOpenQuestionPractice(q.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onOpenQuestionPractice(q.id);
                      }
                    }}
                    className="px-4 sm:px-5 py-3.5 bg-[var(--surface-elevated)] hover:bg-[var(--surface-hover)] flex items-center gap-3 sm:gap-4 transition-colors cursor-pointer group"
                  >
                    <span className="w-7 text-[13px] text-[var(--text-muted)] tabular-nums shrink-0">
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

                    <span className="px-2 py-0.5 border border-[var(--border)] text-[var(--text-muted)] text-[12px] tabular-nums shrink-0 rounded-[6px]">
                      {q.year}
                    </span>

                    <span className="hidden sm:inline-flex items-center text-[13px] font-medium text-[var(--text-muted)] group-hover:text-[var(--text)] transition-colors shrink-0">
                      Solve →
                    </span>
                  </div>
                ))}
              </div>

              <AdSlot variant="infeed" slotId="3333333333" />
            </div>

            {/* Right: Display Ad + Upcoming Mock Schedule + Official Notices */}
            <aside className="lg:col-span-4 min-w-0 space-y-5">
              <AdSlot variant="rectangle" slotId="2222222222" />

              <div className="border border-[var(--border)] bg-[var(--surface-elevated)] p-5 rounded-[10px] shadow-[var(--card-shadow)]">
                <div className="flex items-center justify-between pb-3 border-b border-[var(--border)]">
                  <h3 className="text-[14px] font-semibold text-[var(--text)]">
                    Upcoming Mock Schedule
                  </h3>
                  <button
                    type="button"
                    onClick={onOpenMocks}
                    className="text-[13px] font-medium text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
                  >
                    Open →
                  </button>
                </div>
                <div className="divide-y divide-[var(--border)] mt-1">
                  {upcomingMocks.slice(0, 3).map((m) => (
                    <div key={m.id} className="py-3">
                      <div className="text-[12px] tabular-nums text-[var(--text-muted)]">
                        {m.inDaysText} · {m.exam}
                      </div>
                      <div className="text-[13px] font-medium text-[var(--text)] mt-0.5">
                        {m.title}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {notices.length > 0 && (
                <div className="border border-[var(--border)] bg-[var(--surface-elevated)] p-5 rounded-[10px] shadow-[var(--card-shadow)]">
                  <div className="pb-3 border-b border-[var(--border)]">
                    <h3 className="text-[14px] font-semibold text-[var(--text)]">
                      Exam Reference Updates
                    </h3>
                  </div>
                  <div className="divide-y divide-[var(--border)] mt-1">
                    {notices.slice(0, 2).map((n) => (
                      <div key={n.id} className="py-3">
                        <div className="text-[12px] text-[var(--text-muted)]">
                          {n.examLabel} · {n.windowLabel}
                        </div>
                        <div className="text-[13px] font-medium text-[var(--text)] mt-0.5">
                          {n.title}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* SECTION 4: PLATFORM WORKFLOW */}
      <section className="py-12 bg-[var(--bg)] border-b border-[var(--border)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="pb-4 mb-6 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-wider uppercase text-[var(--text-muted)]">
                Platform Workflow
              </p>
              <h2 className="mt-1 text-[20px] sm:text-[22px] font-semibold tracking-tight text-[var(--text)]">
                Everything you need to prepare
              </h2>
              <p className="mt-1 text-[13px] text-[var(--text-muted)]">
                Consistent tools from your first subject drill to full timed mock practice.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenRandomPractice}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[var(--text)] hover:underline shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Launch random PYQ
              <MdArrowForward className="w-3.5 h-3.5 text-[var(--text-muted)]" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {platformFeatures.map((feat) => (
              <div
                key={feat.title}
                className="border border-[var(--border)] bg-[var(--surface-elevated)] p-5 flex flex-col justify-between gap-4 rounded-[10px] shadow-[var(--card-shadow)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
                    <span className="inline-flex items-center gap-2 text-[var(--text-muted)]">
                      {feat.icon}
                      <span className="text-[12px] tabular-nums font-medium">
                        {feat.index}
                      </span>
                    </span>
                    <span className="text-[12px] text-[var(--text-muted)]">
                      Open Tool
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-[15px] font-semibold text-[var(--text)]">
                    {feat.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[var(--text-muted)] leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={feat.action}
                    className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--text)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    <span>{feat.cta}</span>
                    <MdArrowForward className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: COMMON QUESTIONS & DIRECT PRACTICE CTA */}
      <section className="py-12 bg-[var(--surface)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 min-w-0 space-y-5">
              <div className="pb-4 border-b border-[var(--border)]">
                <p className="text-[11px] font-semibold tracking-wider uppercase text-[var(--text-muted)]">
                  About GovResultNow
                </p>
                <h2 className="mt-1 text-[20px] sm:text-[22px] font-semibold tracking-tight text-[var(--text)]">
                  Questions aspirants ask
                </h2>
                <p className="mt-1.5 text-[13px] text-[var(--text-muted)] leading-relaxed">
                  Everything on GovResultNow runs openly in your browser — official papers, year filters, and timed mock arenas with zero sign-up.
                </p>
              </div>

              <div className="border border-[var(--border)] bg-[var(--surface-elevated)] p-5 space-y-4 rounded-[10px] shadow-[var(--card-shadow)]">
                <div>
                  <div className="text-[14px] font-semibold text-[var(--text)]">
                    Ready to start solving?
                  </div>
                  <p className="mt-1 text-[13px] text-[var(--text-muted)] leading-relaxed">
                    Jump directly into {questions.length}+ official PYQs across {EXAM_CATALOG.length} recruitment tracks or open a 5-minute mock test.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={onStartCrashCourse}
                    className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] text-[13px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] transition-colors cursor-pointer rounded-[6px]"
                  >
                    Open Practice Bank
                    <MdArrowForward className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenMocks}
                    className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[38px] text-[13px] font-medium bg-[var(--surface)] hover:border-[var(--border-strong)] border border-[var(--border)] text-[var(--text)] transition-colors cursor-pointer rounded-[6px]"
                  >
                    Mock Arena
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0 border border-[var(--border)] bg-[var(--surface-elevated)] divide-y divide-[var(--border)] rounded-[10px] shadow-[var(--card-shadow)] overflow-hidden">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 min-h-[50px] text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[var(--surface-hover)] transition-colors"
                    >
                      <span className="text-[14px] font-medium text-[var(--text)]">
                        {item.q}
                      </span>
                      <span className="w-6 h-6 border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] flex items-center justify-center shrink-0 rounded-[6px]">
                        {isOpen ? (
                          <MdRemove className="w-3.5 h-3.5" />
                        ) : (
                          <MdAdd className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-3 text-[13px] text-[var(--text-muted)] leading-relaxed bg-[var(--surface)] border-t border-[var(--border)]">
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
