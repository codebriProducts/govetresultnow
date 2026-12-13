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
  accentClass: string;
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
    accentClass: 'from-[#1B1445]/95 via-[#251A5C]/85 to-[#1E143B]/60',
  },
  {
    id: 'slide-ssc',
    examId: 'ssc-cgl',
    kicker: 'TIER-I & TIER-II',
    title: 'SSC CGL QUANT & REASONING DRILL',
    subtitle: 'High-frequency arithmetic, algebra, grammar & static GK',
    ctaLabel: 'Practice Now',
    image: ASSETS.featureExamBooks,
    accentClass: 'from-[#0F2A3F]/95 via-[#133A56]/85 to-[#0D1E2E]/60',
  },
  {
    id: 'slide-ibps',
    examId: 'ibps-po',
    kicker: 'BANKING SPECIAL',
    title: 'IBPS & SBI PO MAINS CAPSULE',
    subtitle: 'RBI Monetary Policy, PSL norms & Data Interpretation',
    ctaLabel: 'Start Set',
    image: ASSETS.promoCrashCourse,
    accentClass: 'from-[#231942]/95 via-[#2E2258]/85 to-[#191233]/60',
  },
];

interface ExamTile {
  label: string;
  code: string;
  bgClass: string;
  linkColor: string;
  codeColor: string;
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
    a: 'Click any subject tile under "Choose your exam or subject" on this page, or use the left exam & subject navigator inside Practice PYQs to filter instantly.',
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

  // Live Interactive MCQ Demo state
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
    {
      label: 'UPSC CSE',
      code: 'IAS',
      bgClass: 'bg-[#FBF1F4] dark:bg-[#23151E] border-[#F3DCE4] dark:border-[#3E2432]',
      linkColor: 'text-[#C2185B] dark:text-rose-400',
      codeColor: 'text-[#E11D48]/35 dark:text-rose-400/30',
      action: () => onOpenExamPractice('upsc-cse'),
    },
    {
      label: 'SSC CGL',
      code: 'SSC',
      bgClass: 'bg-[#F0F6FE] dark:bg-[#131E33] border-[#DCE8FC] dark:border-[#223659]',
      linkColor: 'text-[#2563EB] dark:text-sky-400',
      codeColor: 'text-[#2563EB]/30 dark:text-sky-400/30',
      action: () => onOpenExamPractice('ssc-cgl'),
    },
    {
      label: 'IBPS & SBI PO',
      code: 'PO',
      bgClass: 'bg-[#EEFBF4] dark:bg-[#10251C] border-[#D3F3E2] dark:border-[#1E4433]',
      linkColor: 'text-[#059669] dark:text-emerald-400',
      codeColor: 'text-[#059669]/30 dark:text-emerald-400/30',
      action: () => onOpenExamPractice('ibps-po'),
    },
    {
      label: 'RRB NTPC & ALP',
      code: 'RRB',
      bgClass: 'bg-[#FEF2F2] dark:bg-[#281416] border-[#FCDADA] dark:border-[#492226]',
      linkColor: 'text-[#DC2626] dark:text-rose-400',
      codeColor: 'text-[#DC2626]/30 dark:text-rose-400/30',
      action: () => onOpenExamPractice('rrb-ntpc'),
    },
    {
      label: 'NDA & CDS',
      code: 'CDS',
      bgClass: 'bg-[#FFF6EE] dark:bg-[#271C12] border-[#FCE3CB] dark:border-[#48321F]',
      linkColor: 'text-[#EA580C] dark:text-amber-400',
      codeColor: 'text-[#EA580C]/35 dark:text-amber-400/30',
      action: () => onOpenExamPractice('nda-cds'),
    },
    {
      label: 'State PCS',
      code: 'PCS',
      bgClass: 'bg-[#F5F2FF] dark:bg-[#1B162D] border-[#E4DCFD] dark:border-[#302652]',
      linkColor: 'text-[#7C3AED] dark:text-violet-400',
      codeColor: 'text-[#7C3AED]/30 dark:text-violet-400/30',
      action: () => onOpenExamPractice('state-psc'),
    },
    {
      label: 'Indian Polity',
      code: 'POL',
      bgClass: 'bg-[#FFFBEB] dark:bg-[#241E10] border-[#FDE68A] dark:border-[#45381A]',
      linkColor: 'text-[#D97706] dark:text-amber-400',
      codeColor: 'text-[#D97706]/30 dark:text-amber-400/30',
      action: () => onOpenSubjectPractice('Indian Polity'),
    },
    {
      label: 'Quant & Maths',
      code: 'QNT',
      bgClass: 'bg-[#F0FDF4] dark:bg-[#102317] border-[#BBF7D0] dark:border-[#1E442C]',
      linkColor: 'text-[#16A34A] dark:text-emerald-400',
      codeColor: 'text-[#16A34A]/30 dark:text-emerald-400/30',
      action: () => onOpenSubjectPractice('Quantitative Aptitude'),
    },
    {
      label: 'Modern History',
      code: 'HIS',
      bgClass: 'bg-[#FFF1F2] dark:bg-[#271318] border-[#FECDD3] dark:border-[#47202B]',
      linkColor: 'text-[#E11D48] dark:text-rose-400',
      codeColor: 'text-[#E11D48]/30 dark:text-rose-400/30',
      action: () => onOpenSubjectPractice('Modern History'),
    },
    {
      label: 'General Science',
      code: 'SCI',
      bgClass: 'bg-[#ECFEFF] dark:bg-[#102226] border-[#A5F3FC] dark:border-[#1C3F47]',
      linkColor: 'text-[#0891B2] dark:text-cyan-400',
      codeColor: 'text-[#0891B2]/30 dark:text-cyan-400/30',
      action: () => onOpenSubjectPractice('General Science'),
    },
  ];

  const platformFeatures = [
    {
      title: 'Timed Mini-Mocks',
      desc: 'Full 5-minute countdown tests on latest exam patterns with instant accuracy scores and answer reviews.',
      cta: 'Browse tests →',
      iconBg: 'bg-emerald-500 text-white',
      linkColor: 'text-emerald-600 dark:text-emerald-400',
      icon: <Timer className="w-4 h-4" />,
      action: onOpenMocks,
    },
    {
      title: 'Previous Year Papers',
      desc: 'Official UPSC, SSC CGL, IBPS PO, RRB NTPC, and State PCS previous questions filterable by subject and year.',
      cta: 'See the papers →',
      iconBg: 'bg-orange-500 text-white',
      linkColor: 'text-orange-600 dark:text-orange-400',
      icon: <FileText className="w-4 h-4" />,
      action: onStartCrashCourse,
    },
    {
      title: 'Subject-Wise Sets',
      desc: 'Switch seamlessly across 11 core subjects including Polity, History, Economy, Geography, Quant, and Science.',
      cta: 'Explore subjects →',
      iconBg: 'bg-indigo-600 text-white',
      linkColor: 'text-indigo-600 dark:text-indigo-400',
      icon: <Layers className="w-4 h-4" />,
      action: () => onOpenSubjectPractice('Indian Polity'),
    },
    {
      title: 'Random Rapid-Fire',
      desc: 'Launch an instant random MCQ from the full bank with a built-in per-question pacing stopwatch.',
      cta: 'Try random PYQ →',
      iconBg: 'bg-rose-600 text-white',
      linkColor: 'text-rose-600 dark:text-rose-400',
      icon: <Shuffle className="w-4 h-4" />,
      action: onOpenRandomPractice,
    },
    {
      title: 'Exam Target Schedule',
      desc: 'View upcoming biweekly UPSC, SSC Tier-II, IBPS PO, and RRB CBT-2 national mock test calendars.',
      cta: 'View schedule →',
      iconBg: 'bg-sky-600 text-white',
      linkColor: 'text-sky-600 dark:text-sky-400',
      icon: <Calendar className="w-4 h-4" />,
      action: onOpenMocks,
    },
    {
      title: 'Verified Explanations',
      desc: 'Every single MCQ includes detailed statutory articles, mathematical shortcuts, and NCERT-backed notes.',
      cta: 'Open study bank →',
      iconBg: 'bg-amber-500 text-white',
      linkColor: 'text-amber-600 dark:text-amber-400',
      icon: <BookOpen className="w-4 h-4" />,
      action: onStartCrashCourse,
    },
  ];

  return (
    <div className="bg-white dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100">
      {/* SECTION 1: DARK HERO BANNER (Sarthaks-inspired deep indigo dark hero) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B0816] via-[#15102E] to-[#1D0F2B] text-white">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy & Search */}
            <div className="lg:col-span-6 space-y-5">
              <button
                type="button"
                onClick={onStartCrashCourse}
                className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/15 border border-white/15 text-xs text-slate-200 transition-colors cursor-pointer text-left"
              >
                <span className="px-1.5 py-0.5 rounded bg-emerald-500 text-[10px] font-bold text-slate-950 shrink-0">
                  FREE
                </span>
                <span className="truncate">
                  Direct PYQs for UPSC, SSC, Banking &amp; Railways — Zero Login
                </span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-80" />
              </button>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] [text-wrap:balance]">
                Practise for UPSC, SSC, Banking and State PCS on{' '}
                <span className="text-[#F43F5E]">real exam-style tests</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Full subject and exam question banks, previous year papers across 6 national recruitment boards, and timed mini-mocks with verified explanations.
              </p>

              {/* Search Bar */}
              <form
                onSubmit={handleHeroSearchSubmit}
                className="flex items-center bg-white rounded-md p-1.5 max-w-lg shadow-lg"
              >
                <Search className="w-4 h-4 text-slate-400 ml-2.5 shrink-0" />
                <input
                  type="text"
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Search any question, Article, or exam"
                  aria-label="Search any PYQ or exam"
                  className="flex-1 min-w-0 px-3 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 bg-transparent focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-md text-xs sm:text-sm font-semibold bg-slate-950 hover:bg-slate-800 text-white transition-colors shrink-0 cursor-pointer"
                >
                  Search
                </button>
              </form>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onOpenMocks}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold bg-[#E11D48] hover:bg-[#BE123C] text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  Start a mock test
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onStartCrashCourse}
                  className="px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold bg-white/10 hover:bg-white/15 border border-white/20 text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  Practice PYQs
                </button>
              </div>

              {/* Clean Bottom Stats Row */}
              <div className="pt-4 flex flex-wrap items-center gap-x-8 gap-y-2 text-xs text-slate-300">
                <div>
                  <span className="font-mono-tabular font-bold text-white text-sm">
                    {questions.length}+
                  </span>{' '}
                  official PYQs
                </div>
                <div>
                  <span className="font-mono-tabular font-bold text-white text-sm">
                    {EXAM_CATALOG.length}
                  </span>{' '}
                  exam tracks
                </div>
                <div>
                  <span className="font-mono-tabular font-bold text-white text-sm">
                    {subjectCounts.length}
                  </span>{' '}
                  core subjects
                </div>
              </div>
            </div>

            {/* Right Interactive Course / Exam Promo Carousel */}
            <div className="lg:col-span-6">
              <div className="rounded-lg border border-white/15 bg-white/5 p-2.5 backdrop-blur-xs">
                <div className="relative rounded-md overflow-hidden aspect-[16/9.5]">
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.title}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${currentSlide.accentClass}`}
                  />
                  <div className="relative h-full p-6 sm:p-7 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-white/20 text-[10px] font-bold tracking-wide text-white">
                        {currentSlide.kicker}
                      </span>
                    </div>

                    <div className="max-w-sm">
                      <h2 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                        {currentSlide.title}
                      </h2>
                      <p className="text-xs text-slate-200 mt-1.5">
                        {currentSlide.subtitle}
                      </p>
                      <button
                        type="button"
                        onClick={() => onOpenExamPractice(currentSlide.examId)}
                        className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold bg-white text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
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
                          ? 'w-5 bg-white'
                          : 'w-1.5 bg-white/35 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={onStartCrashCourse}
                  className="text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
                >
                  All exam banks →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RICH LEADERBOARD AD SLOT (Zero blank void) */}
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-8">
        <AdSlot variant="leaderboard" slotId="1111111111" dismissible />
      </div>

      {/* SECTION 2: PAPER & SUBJECT PRACTICE BUILDER SHOWCASE */}
      <section className="py-14 lg:py-16">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                <Target className="w-3.5 h-3.5" />
                INSTANT PYQ WORKSPACE
              </div>

              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white leading-tight [text-wrap:balance]">
                Practice real exam papers by subject and difficulty
              </h2>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Pick your government exam, choose a core subject, and start solving official 4-option and multi-statement questions immediately with pacing timers.
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {[
                  'UPSC CSE Prelims GS Paper-I multi-statement MCQs',
                  'SSC CGL Tier-I & II Quant, Reasoning, English & Static GK',
                  'IBPS & SBI PO Banking Awareness & Monetary Policy drills',
                  'RRB NTPC & ALP NCERT General Science & Physics numericals',
                  'Attempt online with live stopwatch and instant official solutions',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold bg-[#7C3AED] hover:bg-[#6D28D9] text-white transition-colors cursor-pointer"
                >
                  Open PYQ Bank
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Zero sign-up required · Instant access to every question.
                </span>
              </div>
            </div>

            {/* Right Visual Layered Paper Mockup */}
            <div className="lg:col-span-6">
              <div className="rounded-lg bg-gradient-to-br from-[#F4F3FF] via-[#FDF2F8] to-[#EFF6FF] dark:from-[#151328] dark:via-[#1E1324] dark:to-[#111B2E] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 relative">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                  {/* Card 1: UPSC Paper Preview */}
                  <button
                    type="button"
                    onClick={() => onOpenExamPractice('upsc-cse')}
                    className="rounded-lg bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-700 p-4 text-left shadow-sm hover:border-indigo-500 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-[10px] font-semibold text-indigo-600 dark:text-indigo-400">
                      <span>UPSC CSE Prelims</span>
                      <span className="font-mono-tabular">GS Paper-I</span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-slate-950 dark:text-white">
                      Constitutional Polity &amp; Economy
                    </h3>
                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pb-2.5 border-b border-slate-100 dark:border-slate-800">
                      <span>Time: 2 Hours</span>
                      <span>Max Marks: 200</span>
                    </div>
                    <div className="mt-2.5 space-y-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                      <div>Q1. Money Bill &amp; Art 108 Joint Sitting</div>
                      <div>Q2. 44th Amendment Emergency Clause</div>
                      <div>Q3. Primary Deficit Calculation</div>
                    </div>
                  </button>

                  {/* Card 2: SSC CGL Paper Preview */}
                  <button
                    type="button"
                    onClick={() => onOpenExamPractice('ssc-cgl')}
                    className="rounded-lg bg-white dark:bg-[#121824] border border-slate-200 dark:border-slate-700 p-4 text-left shadow-sm hover:border-rose-500 transition-colors cursor-pointer sm:mt-5"
                  >
                    <div className="flex items-center justify-between text-[10px] font-semibold text-rose-600 dark:text-rose-400">
                      <span>SSC CGL Tier-II</span>
                      <span className="font-mono-tabular">Full Syllabus</span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-slate-950 dark:text-white">
                      Quant, Reasoning &amp; English
                    </h3>
                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pb-2.5 border-b border-slate-100 dark:border-slate-800">
                      <span>Duration: 135m</span>
                      <span>Max Marks: 390</span>
                    </div>
                    <div className="mt-2.5 space-y-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                      <div>Q19. Mixture Replacement Formula</div>
                      <div>Q22. Algebraic Identity x³ + 1/x³</div>
                      <div>Q29. Second-Order Number Series</div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* WHAT YOU CAN PRACTICE — 4 Action Boxes + 4 Summary Metrics */}
          <div className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-800">
            <div className="text-[11px] font-semibold tracking-wider text-slate-500 dark:text-slate-400 mb-3">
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
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121824] p-4 text-left flex items-center justify-between gap-2 hover:border-indigo-500 dark:hover:border-amber-400 transition-colors cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-950 dark:text-white">
                      {card.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      {card.desc}
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-indigo-600 dark:text-amber-400 shrink-0" />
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
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#121824] py-4 px-4 text-center"
                >
                  <div className="text-xl font-bold font-mono-tabular text-[#7C3AED] dark:text-amber-400">
                    {stat.val}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CHOOSE YOUR EXAM OR SUBJECT (Soft-Tinted Bento Grid) */}
      <section className="py-14 bg-slate-50/70 dark:bg-[#0E131D] border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-9">
            <p className="text-[11px] font-bold tracking-wider text-rose-600 dark:text-amber-400">
              START HERE
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Choose your exam or subject
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Every government exam track opens directly into filtered previous year questions and solutions.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {examTiles.map((tile) => (
              <button
                key={tile.label}
                type="button"
                onClick={tile.action}
                className={`rounded-lg border p-4 text-left flex items-center justify-between gap-2 transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer ${tile.bgClass}`}
              >
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-slate-950 dark:text-white truncate">
                    {tile.label}
                  </div>
                  <div className={`text-[11px] font-semibold mt-1 ${tile.linkColor}`}>
                    Explore →
                  </div>
                </div>
                <span
                  className={`font-mono-tabular text-lg font-extrabold shrink-0 select-none ${tile.codeColor}`}
                >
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
            <p className="text-[11px] font-bold tracking-wider text-rose-600 dark:text-amber-400">
              WHAT YOU GET
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Everything you need to prepare
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              From your first subject drill to timed full-syllabus mock practice.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {platformFeatures.map((feat) => (
              <div
                key={feat.title}
                className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121824] p-6 flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              >
                <div>
                  <div
                    className={`w-9 h-9 rounded-md flex items-center justify-center ${feat.iconBg}`}
                  >
                    {feat.icon}
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-950 dark:text-white">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={feat.action}
                    className={`text-xs font-semibold hover:underline cursor-pointer ${feat.linkColor}`}
                  >
                    {feat.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: DARK COVERAGE BAND (Like Sarthaks' dark numbers section) */}
      <section className="py-14 bg-gradient-to-br from-[#0B0816] via-[#15102E] to-[#1D0F2B] text-white">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 text-center">
          <p className="text-[11px] font-bold tracking-wider text-rose-400">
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
                  className="rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 p-4 text-center transition-colors cursor-pointer"
                >
                  <div className="text-xl font-bold font-mono-tabular text-white">
                    {count}
                  </div>
                  <div className="text-xs font-medium text-slate-300 mt-1">
                    {ex.name}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: LIVE INSTANT PYQ SOLVER + RICH MONETIZED AD UNITS (Zero blank space) */}
      <section className="py-14 bg-slate-50/70 dark:bg-[#0E131D] border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Live Interactive Sample Question */}
          <div className="lg:col-span-8 space-y-5">
            {activeDemo && (
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121824] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-rose-600 dark:text-amber-400">
                      TRY A LIVE QUESTION
                    </p>
                    <h3 className="text-base font-bold text-slate-950 dark:text-white mt-0.5">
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
                      className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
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
                      className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="mt-4 text-sm sm:text-[15px] font-semibold text-slate-950 dark:text-white leading-relaxed">
                  {activeDemo.question}
                </p>

                {activeDemo.statements && activeDemo.statements.length > 0 && (
                  <ol className="mt-2.5 pl-5 list-decimal space-y-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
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
                      'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-[#0B0F17] text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800';
                    if (!demoChecked && isSel) {
                      cls =
                        'border-indigo-600 dark:border-amber-400 bg-indigo-50 dark:bg-amber-950/30 text-indigo-950 dark:text-amber-100 font-semibold';
                    } else if (demoChecked && isRight) {
                      cls =
                        'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200 font-semibold';
                    } else if (demoChecked && isSel && !isRight) {
                      cls =
                        'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-950 dark:text-rose-200';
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

                <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  {!demoChecked ? (
                    <button
                      type="button"
                      disabled={demoChoice === null}
                      onClick={() => setDemoChecked(true)}
                      className="px-4 py-2 rounded-md text-xs font-semibold bg-[#E11D48] hover:bg-[#BE123C] text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      Check Answer
                    </button>
                  ) : (
                    <div className="flex items-center gap-3">
                      {demoChoice === activeDemo.correctIndex ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="w-4 h-4" />
                          Correct Answer
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 dark:text-rose-400">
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
                        className="text-xs font-semibold text-indigo-600 dark:text-amber-400 hover:underline cursor-pointer"
                      >
                        Next PYQ →
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => onOpenQuestionPractice(activeDemo.id)}
                    className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer"
                  >
                    Open in Full Solver →
                  </button>
                </div>

                {demoChecked && (
                  <p className="mt-3 p-3 rounded-md bg-slate-50 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <span className="font-semibold text-slate-950 dark:text-white">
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

            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121824] p-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                  Upcoming Mock Schedule
                </h3>
                <button
                  type="button"
                  onClick={onOpenMocks}
                  className="text-xs font-semibold text-rose-600 dark:text-amber-400 hover:underline cursor-pointer"
                >
                  Open →
                </button>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 mt-1">
                {upcomingMocks.slice(0, 3).map((m) => (
                  <div key={m.id} className="py-2.5">
                    <div className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                      {m.inDaysText} · {m.exam}
                    </div>
                    <button
                      type="button"
                      onClick={onOpenMocks}
                      className="text-xs font-semibold text-slate-900 dark:text-slate-100 hover:text-rose-600 dark:hover:text-amber-400 text-left mt-0.5 cursor-pointer"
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

      {/* SECTION 7: FAQ ACCORDION ("Questions aspirants ask") */}
      <section className="py-14 lg:py-16">
        <div className="max-w-[780px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-9">
            <p className="text-[11px] font-bold tracking-wider text-rose-600 dark:text-amber-400">
              ABOUT GOVRESULTNOW
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
              Questions aspirants ask
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121824] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-semibold text-slate-950 dark:text-white">
                      {item.q}
                    </span>
                    <span className="w-6 h-6 rounded-md bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8: GRADIENT CLOSING CTA BANNER (Matching screenshot's vibrant coral-orange banner) */}
      <section className="pb-14">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6">
          <div className="rounded-lg bg-gradient-to-r from-[#DC2626] via-[#EA580C] to-[#F59E0B] p-7 sm:p-9 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-md">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                Practice anytime, anywhere
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-amber-50">
                Official previous year questions, timed mini-mocks, and instant explanations — free with zero sign-up.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onStartCrashCourse}
                className="px-5 py-2.5 rounded-md text-xs sm:text-sm font-bold bg-slate-950 hover:bg-slate-900 text-white transition-colors cursor-pointer whitespace-nowrap"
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
