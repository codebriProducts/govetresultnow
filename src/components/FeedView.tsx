import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Layers,
  Minus,
  Plus,
  Search,
  Shuffle,
  Target,
  Timer,
  XCircle,
} from 'lucide-react';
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

interface HeroSlide {
  id: string;
  examId: string;
  kicker: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  image: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-upsc',
    examId: 'upsc-cse',
    kicker: 'NEW PATTERN PYQS',
    title: 'UPSC CSE PRELIMS GS-I PRACTICE',
    subtitle: 'Indian Polity, Modern History, Economy & Environment',
    ctaLabel: 'Explore Track',
    image: ASSETS.heroExamLibrary,
  },
  {
    id: 'slide-ssc',
    examId: 'ssc-cgl',
    kicker: 'TIER-I & TIER-II',
    title: 'SSC CGL QUANT & REASONING DRILL',
    subtitle: 'High-frequency arithmetic, algebra, grammar & static GK',
    ctaLabel: 'Practice Now',
    image: ASSETS.featureExamBooks,
  },
  {
    id: 'slide-ibps',
    examId: 'ibps-po',
    kicker: 'BANKING SPECIAL',
    title: 'IBPS & SBI PO MAINS CAPSULE',
    subtitle: 'RBI Monetary Policy, PSL norms & Data Interpretation',
    ctaLabel: 'Start Set',
    image: ASSETS.promoCrashCourse,
  },
];

interface ExamTile {
  label: string;
  code: string;
  action: () => void;
}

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
    a: 'We cover 6 major tracks — UPSC CSE, SSC CGL, IBPS & SBI PO, RRB NTPC & ALP, NDA & CDS, and State PCS — across 11 core subjects including Indian Polity, Modern History, Economy, Geography, Quantitative Aptitude, Reasoning, English, Banking Awareness, and General Science.',
  },
  {
    q: 'Are the PYQ practice sets and mini-mocks completely free?',
    a: 'Yes, 100% free. The platform is supported by non-intrusive educational ads and partner exam banners so aspirants never face paywalls or locked questions.',
  },
  {
    q: 'How can I practice questions from a single subject like Indian Polity?',
    a: 'Click any subject tile under "Choose your exam or subject" on this page, or use the left exam & subject navigator inside Previous Year Papers to filter instantly.',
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
  const [slideIdx, setSlideIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const [demoIdx, setDemoIdx] = useState(0);
  const [demoChoice, setDemoChoice] = useState<number | null>(null);
  const [demoChecked, setDemoChecked] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  const subjectCounts = useMemo(() => {
    const map = new Map<SubjectName, number>();
    for (const q of questions) {
      map.set(q.subject, (map.get(q.subject) ?? 0) + 1);
    }
    return Array.from(map.entries()).map(([subject, count]) => ({
      subject,
      count,
    }));
  }, [questions]);

  const currentSlide = HERO_SLIDES[slideIdx % HERO_SLIDES.length];
  const activeDemo = questions[demoIdx % questions.length];

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange(heroSearch.trim());
    onStartCrashCourse();
  };

  const examTiles: ExamTile[] = [
    { label: 'UPSC CSE', code: 'IAS', action: () => onOpenExamPractice('upsc-cse') },
    { label: 'SSC CGL', code: 'SSC', action: () => onOpenExamPractice('ssc-cgl') },
    { label: 'IBPS & SBI PO', code: 'PO', action: () => onOpenExamPractice('ibps-po') },
    { label: 'RRB NTPC & ALP', code: 'RRB', action: () => onOpenExamPractice('rrb-ntpc') },
    { label: 'NDA & CDS', code: 'CDS', action: () => onOpenExamPractice('nda-cds') },
    { label: 'State PCS', code: 'PCS', action: () => onOpenExamPractice('state-psc') },
    {
      label: 'Indian Polity',
      code: 'POL',
      action: () => onOpenSubjectPractice('Indian Polity'),
    },
    {
      label: 'Quant & Maths',
      code: 'QNT',
      action: () => onOpenSubjectPractice('Quantitative Aptitude'),
    },
    {
      label: 'Modern History',
      code: 'HIS',
      action: () => onOpenSubjectPractice('Modern History'),
    },
    {
      label: 'General Science',
      code: 'SCI',
      action: () => onOpenSubjectPractice('General Science'),
    },
  ];

  const platformFeatures = [
    {
      title: 'Timed Mini-Mocks',
      desc: 'Full 5-minute countdown tests on latest exam patterns with instant accuracy scores and answer reviews.',
      cta: 'Browse tests →',
      icon: <Timer className="w-4 h-4" />,
      action: onOpenMocks,
    },
    {
      title: 'Previous Year Papers',
      desc: 'Official UPSC, SSC CGL, IBPS PO, RRB NTPC, and State PCS previous questions filterable by subject and year.',
      cta: 'See the papers →',
      icon: <FileText className="w-4 h-4" />,
      action: onStartCrashCourse,
    },
    {
      title: 'Subject-Wise Sets',
      desc: 'Switch seamlessly across 11 core subjects including Polity, History, Economy, Geography, Quant, and Science.',
      cta: 'Explore subjects →',
      icon: <Layers className="w-4 h-4" />,
      action: () => onOpenSubjectPractice('Indian Polity'),
    },
    {
      title: 'Random Rapid-Fire',
      desc: 'Launch an instant random MCQ from the full bank with a built-in per-question pacing stopwatch.',
      cta: 'Try random PYQ →',
      icon: <Shuffle className="w-4 h-4" />,
      action: onOpenRandomPractice,
    },
    {
      title: 'Exam Target Schedule',
      desc: 'View upcoming biweekly UPSC, SSC Tier-II, IBPS PO, and RRB CBT-2 national mock test calendars.',
      cta: 'View schedule →',
      icon: <Calendar className="w-4 h-4" />,
      action: onOpenMocks,
    },
    {
      title: 'Verified Explanations',
      desc: 'Every single MCQ includes detailed statutory articles, mathematical shortcuts, and NCERT-backed notes.',
      cta: 'Open study bank →',
      icon: <BookOpen className="w-4 h-4" />,
      action: onStartCrashCourse,
    },
  ];

  return (
    <div className="bg-[var(--bg)] text-[var(--text)]">
      {/* SECTION 1: WARM EDITORIAL DARK HERO BANNER (Flat warm espresso, zero gradients) */}
      <section className="relative overflow-hidden bg-[var(--hero-bg)] text-[var(--hero-text)] border-b border-[var(--hero-border)] min-h-[calc(100svh-3.5rem)] flex items-center">
        <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 py-7 sm:py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left Copy & Search */}
            <div className="lg:col-span-6 min-w-0 space-y-4 sm:space-y-5">
              <button
                type="button"
                onClick={onStartCrashCourse}
                className="inline-flex max-w-full min-w-0 items-center gap-2 sm:gap-2.5 px-3 py-1.5 rounded-md bg-[var(--hero-surface)] hover:border-[var(--accent)] border border-[var(--hero-border)] text-[11px] sm:text-xs text-[var(--hero-text)] transition-colors cursor-pointer text-left"
              >
                <span className="px-1.5 py-0.5 rounded bg-[var(--accent)] text-[10px] font-bold text-[var(--accent-text)] shrink-0">
                  FREE
                </span>
                <span className="truncate min-w-0">
                  Direct PYQs for UPSC, SSC, Banking &amp; Railways — Zero Login
                </span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-80" />
              </button>

              <h1 className="text-[26px] sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15] [text-wrap:balance]">
                Practise for UPSC, SSC, Banking and State PCS on{' '}
                <span className="text-[var(--accent)]">real exam-style tests</span>
              </h1>

              <p className="text-xs sm:text-base text-[var(--hero-muted)] leading-relaxed max-w-xl">
                Full subject and exam question banks, previous year papers across 6 national recruitment boards, and timed mini-mocks with verified explanations.
              </p>

              {/* Search Bar */}
              <form
                onSubmit={handleHeroSearchSubmit}
                className="flex items-center bg-[var(--surface-elevated)] border border-[var(--border)] rounded-md p-1 sm:p-1.5 w-full max-w-lg shadow-lg"
              >
                <Search className="w-4 h-4 text-[var(--text-muted)] ml-2 sm:ml-2.5 shrink-0" />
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
                  className="px-3.5 sm:px-4 py-2 rounded-md text-xs sm:text-sm font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] transition-colors shrink-0 cursor-pointer min-h-[38px]"
                >
                  Search
                </button>
              </form>

              {/* Primary & Secondary CTAs */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
                <button
                  type="button"
                  onClick={onOpenMocks}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 min-h-[44px] rounded-md text-xs sm:text-sm font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Start a mock test
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={onStartCrashCourse}
                  className="inline-flex items-center justify-center px-3 sm:px-5 py-2.5 min-h-[44px] rounded-md text-xs sm:text-sm font-semibold bg-[var(--hero-surface)] hover:border-[var(--accent)] border border-[var(--hero-border)] text-[var(--hero-text)] transition-colors cursor-pointer whitespace-nowrap"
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
                    {subjectCounts.length}
                  </span>{' '}
                  core subjects
                </div>
              </div>
            </div>

            {/* Right Interactive Exam Promo Carousel */}
            <div className="lg:col-span-6 min-w-0">
              <div className="rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface)] p-2 sm:p-2.5">
                <div className="relative rounded-md overflow-hidden min-h-[235px] sm:min-h-[270px] sm:aspect-[16/9.5] flex">
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[var(--hero-bg)]/85" />
                  <div className="relative w-full p-4 sm:p-7 flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-[var(--accent)] text-[10px] font-bold tracking-wide text-[var(--accent-text)]">
                        {currentSlide.kicker}
                      </span>
                    </div>

                    <div className="max-w-sm">
                      <h2 className="text-lg sm:text-2xl font-bold text-[var(--hero-text)] leading-tight">
                        {currentSlide.title}
                      </h2>
                      <p className="text-xs text-[var(--hero-muted)] mt-1.5 leading-relaxed">
                        {currentSlide.subtitle}
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenExamPractice(currentSlide.examId)}
                        className="mt-3.5 sm:mt-4 inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] sm:min-h-0 rounded-md text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] transition-colors cursor-pointer"
                      >
                        {currentSlide.ctaLabel}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Carousel Dots + Link */}
              <div className="mt-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5">
                  {HERO_SLIDES.map((sl, i) => (
                    <button
                      key={sl.id}
                      type="button"
                      onClick={() => setSlideIdx(i)}
                      aria-label={`Slide ${i + 1}`}
                      className={`h-1.5 rounded-sm transition-all cursor-pointer ${
                        i === slideIdx
                          ? 'w-5 bg-[var(--accent)]'
                          : 'w-1.5 bg-[var(--hero-border)] hover:bg-[var(--hero-muted)]'
                      }`}
                    />
                  ))}
                </div>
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

      {/* RICH LEADERBOARD AD SLOT */}
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-8">
        <AdSlot variant="leaderboard" slotId="1111111111" dismissible />
      </div>

      {/* SECTION 2: PAPER & SUBJECT PRACTICE BUILDER SHOWCASE */}
      <section className="py-14 lg:py-16">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--accent-soft)] border border-[var(--border)] text-[11px] font-bold text-[var(--accent)]">
                <Target className="w-3.5 h-3.5" />
                INSTANT PYQ WORKSPACE
              </div>

              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text)] leading-tight [text-wrap:balance]">
                Practice real exam papers by subject and year
              </h2>

              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Pick your government exam, choose a core subject, and start solving official 4-option and multi-statement questions immediately with pacing timers.
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--text)]">
                {[
                  'UPSC CSE Prelims GS Paper-I multi-statement MCQs',
                  'SSC CGL Tier-I & II Quant, Reasoning, English & Static GK',
                  'IBPS & SBI PO Banking Awareness & Monetary Policy drills',
                  'RRB NTPC & ALP NCERT General Science & Physics numericals',
                  'Attempt online with live stopwatch and instant official solutions',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-md bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onStartCrashCourse}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] transition-colors cursor-pointer"
                >
                  Open PYQ Bank
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-xs text-[var(--text-muted)]">
                  Zero sign-up required · Instant access to every question.
                </span>
              </div>
            </div>

            {/* Right Visual Layered Paper Mockup (Flat warm surface, zero gradient) */}
            <div className="lg:col-span-6">
              <div className="rounded-lg bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8 relative">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  {/* Card 1: UPSC Paper Preview */}
                  <button
                    type="button"
                    onClick={() => onOpenExamPractice('upsc-cse')}
                    className="rounded-lg bg-[var(--surface-elevated)] border border-[var(--border)] p-4 text-left shadow-sm hover:border-[var(--accent)] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-[10px] font-semibold text-[var(--accent)]">
                      <span>UPSC CSE Prelims</span>
                      <span className="font-mono-tabular">GS Paper-I</span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-[var(--text)]">
                      Constitutional Polity &amp; Economy
                    </h3>
                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-[var(--text-muted)] pb-2.5 border-b border-[var(--border)]">
                      <span>Time: 2 Hours</span>
                      <span>Max Marks: 200</span>
                    </div>
                    <div className="mt-2.5 space-y-1.5 text-[11px] text-[var(--text-muted)]">
                      <div>Q1. Money Bill &amp; Art 108 Joint Sitting</div>
                      <div>Q2. 44th Amendment Emergency Clause</div>
                      <div>Q3. Primary Deficit Calculation</div>
                    </div>
                  </button>

                  {/* Card 2: SSC CGL Paper Preview */}
                  <button
                    type="button"
                    onClick={() => onOpenExamPractice('ssc-cgl')}
                    className="rounded-lg bg-[var(--surface-elevated)] border border-[var(--border)] p-4 text-left shadow-sm hover:border-[var(--accent)] transition-colors cursor-pointer sm:mt-5"
                  >
                    <div className="flex items-center justify-between text-[10px] font-semibold text-[var(--accent)]">
                      <span>SSC CGL Tier-I &amp; II</span>
                      <span className="font-mono-tabular">Full Syllabus</span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-[var(--text)]">
                      Quant, Reasoning &amp; English
                    </h3>
                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-[var(--text-muted)] pb-2.5 border-b border-[var(--border)]">
                      <span>Duration: 135m</span>
                      <span>Max Marks: 390</span>
                    </div>
                    <div className="mt-2.5 space-y-1.5 text-[11px] text-[var(--text-muted)]">
                      <div>Q19. Mixture Replacement Formula</div>
                      <div>Q22. Algebraic Identity x³ + 1/x³</div>
                      <div>Q29. Second-Order Number Series</div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* WHAT YOU CAN PRACTICE */}
          <div className="mt-10 pt-8 border-t border-[var(--border)]">
            <div className="text-[11px] font-semibold tracking-wider text-[var(--text-muted)] mb-3">
              WHAT YOU CAN PRACTICE
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {[
                {
                  title: 'UPSC CSE Prelims',
                  desc: 'Polity, History, Economy & Ecology PYQs',
                  id: 'upsc-cse',
                },
                {
                  title: 'SSC CGL Tier I & II',
                  desc: 'Quant shortcuts, Reasoning & GK sets',
                  id: 'ssc-cgl',
                },
                {
                  title: 'IBPS & SBI PO',
                  desc: 'RBI Monetary Policy, DI & Banking sets',
                  id: 'ibps-po',
                },
                {
                  title: 'RRB NTPC & ALP',
                  desc: 'NCERT Class 9–10 Science & Maths',
                  id: 'rrb-ntpc',
                },
              ].map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onOpenExamPractice(card.id)}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] p-4 text-left flex items-center justify-between gap-2 hover:border-[var(--accent)] transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-bold text-[var(--text)]">
                      {card.title}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                      {card.desc}
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                </button>
              ))}
            </div>

            <div className="mt-3.5 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
              {[
                { val: `${questions.length}+`, label: 'verified PYQs' },
                { val: `${EXAM_CATALOG.length}`, label: 'govt exam tracks' },
                { val: `${subjectCounts.length}`, label: 'core subjects' },
                { val: 'Free', label: 'no login required' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] py-4 px-4 text-center"
                >
                  <div className="text-xl font-bold font-mono-tabular text-[var(--accent)]">
                    {stat.val}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CHOOSE YOUR EXAM OR SUBJECT (Calm Warm Surface Bento Grid) */}
      <section className="py-14 bg-[var(--surface)] border-y border-[var(--border)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-9">
            <p className="text-[11px] font-bold tracking-wider text-[var(--accent)]">
              START HERE
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text)]">
              Choose your exam or subject
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[var(--text-muted)]">
              Every government exam track opens directly into filtered previous year questions and solutions.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {examTiles.map((tile) => (
              <button
                key={tile.label}
                type="button"
                onClick={tile.action}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--accent)] p-4 text-left flex items-center justify-between gap-2 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer group"
              >
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-[var(--text)] truncate">
                    {tile.label}
                  </div>
                  <div className="text-[11px] font-semibold mt-1 text-[var(--accent)] group-hover:underline">
                    Explore →
                  </div>
                </div>
                <span className="font-mono-tabular text-sm font-extrabold shrink-0 select-none px-2 py-1 rounded bg-[var(--accent-soft)] text-[var(--accent)]">
                  {tile.code}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: EVERYTHING YOU NEED TO PREPARE (6 Feature Cards) */}
      <section className="py-14 lg:py-16">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-10">
            <p className="text-[11px] font-bold tracking-wider text-[var(--accent)]">
              WHAT YOU GET
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text)]">
              Everything you need to prepare
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[var(--text-muted)]">
              From your first subject drill to timed full-syllabus mock practice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {platformFeatures.map((feat) => (
              <div
                key={feat.title}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] p-6 flex flex-col justify-between hover:border-[var(--accent)] transition-colors"
              >
                <div>
                  <div className="w-9 h-9 rounded-md flex items-center justify-center bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--border)]">
                    {feat.icon}
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[var(--text)]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-xs text-[var(--text-muted)] leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={feat.action}
                    className="text-xs font-semibold hover:underline cursor-pointer text-[var(--accent)]"
                  >
                    {feat.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: WARM ESPRESSO COVERAGE BAND */}
      <section className="py-14 bg-[var(--hero-bg)] text-[var(--hero-text)] border-y border-[var(--hero-border)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 text-center">
          <p className="text-[11px] font-bold tracking-wider text-[var(--accent)]">
            GOVERNMENT EXAMS COVERED
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight">
            Built for aspirants across India
          </h2>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {EXAM_CATALOG.map((ex) => {
              const count = questions.filter((q) =>
                ex.subjects.includes(q.subject)
              ).length;
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => onOpenExamPractice(ex.id)}
                  className="rounded-lg border border-[var(--hero-border)] bg-[var(--hero-surface)] hover:border-[var(--accent)] p-4 text-center transition-colors cursor-pointer"
                >
                  <div className="text-xl font-bold font-mono-tabular text-[var(--hero-text)]">
                    {count}
                  </div>
                  <div className="text-xs font-medium text-[var(--hero-muted)] mt-1">
                    {ex.name}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: LIVE INSTANT PYQ SOLVER + RICH MONETIZED AD UNITS */}
      <section className="py-14 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Live Interactive Sample Question */}
          <div className="lg:col-span-8 space-y-5">
            {activeDemo && (
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-[var(--accent)]">
                      TRY A LIVE QUESTION
                    </p>
                    <h3 className="text-base font-bold text-[var(--text)] mt-0.5">
                      {activeDemo.subject} · {activeDemo.examRef}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5">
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
                      className="p-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDemoIdx((prev) => (prev + 1) % questions.length);
                        setDemoChoice(null);
                        setDemoChecked(false);
                      }}
                      aria-label="Next question"
                      className="p-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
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
                      'border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:bg-[var(--surface)]';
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
                        className={`text-left px-3.5 py-2.5 rounded-md text-xs sm:text-[13px] border transition-colors flex items-start gap-2 cursor-pointer disabled:cursor-default ${cls}`}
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
                      className="px-4 py-2 rounded-md text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <div className="flex items-center gap-3">
                      {demoChoice === activeDemo.correctIndex ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--success)]">
                          <CheckCircle2 className="w-4 h-4" />
                          Correct Answer
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--error)]">
                          <XCircle className="w-4 h-4" />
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
                  <p className="mt-3 p-3 rounded-md bg-[var(--surface)] border border-[var(--border)] text-xs text-[var(--text-muted)] leading-relaxed">
                    <span className="font-semibold text-[var(--text)]">
                      Explanation:{' '}
                    </span>
                    {activeDemo.explanation}
                  </p>
                )}
              </div>
            )}

            {/* In-Feed Creative Ad */}
            <AdSlot variant="infeed" slotId="3333333333" />
          </div>

          {/* Right: 300x250 Display Ad + Upcoming Mock Schedule */}
          <aside className="lg:col-span-4 space-y-5">
            <AdSlot variant="rectangle" slotId="2222222222" />

            <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] p-5">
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
                  <div key={m.id} className="py-2.5">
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
      </section>

      {/* SECTION 7: FAQ ACCORDION */}
      <section className="py-14 lg:py-16">
        <div className="max-w-[780px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-9">
            <p className="text-[11px] font-bold tracking-wider text-[var(--accent)]">
              ABOUT GOVRESULTNOW
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text)]">
              Questions aspirants ask
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface-elevated)] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-[var(--text)]">
                      {item.q}
                    </span>
                    <span className="w-6 h-6 rounded-md bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed border-t border-[var(--border)] pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: FLAT ACCENT CLOSING CTA BANNER (Zero gradient) */}
      <section className="pb-14">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6">
          <div className="rounded-lg bg-[var(--accent)] text-[var(--accent-text)] p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-md">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                Practice anytime, anywhere
              </h2>
              <p className="mt-1 text-xs sm:text-sm opacity-90">
                Official previous year questions, timed mini-mocks, and instant explanations — free with zero sign-up.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onStartCrashCourse}
                className="px-5 py-2.5 rounded-md text-xs sm:text-sm font-bold bg-[var(--hero-bg)] hover:bg-[var(--hero-surface)] text-[var(--hero-text)] border border-[var(--hero-border)] transition-colors cursor-pointer whitespace-nowrap"
              >
                Open Practice Bank →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
