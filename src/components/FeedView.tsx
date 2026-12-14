import React, { useMemo, useState } from 'react';
import {
  MdAdd,
  MdArrowForward,
  MdCalendarToday,
  MdChevronRight,
  MdDescription,
  MdLayers,
  MdMenuBook,
  MdNorthEast,
  MdRemove,
  MdSearch,
  MdShuffle,
  MdStar,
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
  onOpenExamsDirectory?: () => void;
}

interface AspirantReview {
  id: string;
  initials: string;
  name: string;
  exam: string;
  city: string;
  rating: string;
  metric: string;
  quote: string;
}

const LEVEL_BADGE_CLASS: Record<string, string> = {
  Hard: 'bg-[var(--tag-hard-bg)] text-[var(--tag-hard-text)]',
  Core: 'bg-[var(--tag-core-bg)] text-[var(--tag-core-text)]',
  Mains: 'bg-[var(--tag-mains-bg)] text-[var(--tag-mains-text)]',
  NCERT: 'bg-[var(--tag-ncert-bg)] text-[var(--tag-ncert-text)]',
};

const HERO_ARCHIVE_ROWS = [
  {
    id: 'upsc-cse',
    name: 'UPSC CSE Prelims',
    count: '35/40',
    level: 'Hard',
    levelHighlight: false,
    subject: 'Polity',
    thumb: ASSETS.brandLogo,
  },
  {
    id: 'ssc-cgl',
    name: 'SSC CGL Tier-I & II',
    count: '42/45',
    level: 'Core',
    levelHighlight: true,
    subject: 'Quant',
    thumb: ASSETS.officialEmblem,
  },
  {
    id: 'ibps-po',
    name: 'IBPS & SBI PO',
    count: '20/25',
    level: 'Mains',
    levelHighlight: false,
    subject: 'Banking',
    thumb: ASSETS.featureExamBooks,
  },
  {
    id: 'rrb-ntpc',
    name: 'RRB NTPC CBT-2',
    count: '18/20',
    level: 'NCERT',
    levelHighlight: false,
    subject: 'Science',
    thumb: ASSETS.heroExamLibrary,
  },
];

const REVIEWS_ROW_ONE: AspirantReview[] = [
  {
    id: 'rev-1',
    initials: 'AS',
    name: 'Aarav Sharma',
    exam: 'UPSC CSE Prelims',
    city: 'New Delhi',
    rating: '5.0',
    metric: 'Polity 91% accuracy · 410 PYQs',
    quote:
      'Filtering constitutional articles and joint-sitting questions by exam year saved hours during my final GS-I revision.',
  },
  {
    id: 'rev-2',
    initials: 'PV',
    name: 'Priya Verma',
    exam: 'SSC CGL Tier-II',
    city: 'Prayagraj',
    rating: '4.9',
    metric: 'Quant 48/50 · Shift-2 Drills',
    quote:
      'Having real SSC CGL Shift-2 questions in a continuous solver with a built-in stopwatch helped me cut calculation time.',
  },
  {
    id: 'rev-3',
    initials: 'RK',
    name: 'Rohan Kulkarni',
    exam: 'IBPS PO Mains',
    city: 'Pune',
    rating: '4.9',
    metric: 'Banking GK +34% in 6 weeks',
    quote:
      'Zero distractions or login gates. I open the Banking Awareness bank every morning and finish 30 previous questions.',
  },
  {
    id: 'rev-4',
    initials: 'NS',
    name: 'Neha Singhania',
    exam: 'UPPSC PCS Prelims',
    city: 'Lucknow',
    rating: '5.0',
    metric: 'History & Geography · 320 PYQs',
    quote:
      'The year-wise filter lets me compare UPSC and State PCS question patterns side by side without switching websites.',
  },
  {
    id: 'rev-5',
    initials: 'MT',
    name: 'Manish Tiwari',
    exam: 'RRB NTPC CBT-2',
    city: 'Patna',
    rating: '4.8',
    metric: 'Science 94% · 5-Min Mocks',
    quote:
      'The 5-minute timed mini-mocks are ideal for quick revision breaks and spotting NCERT General Science traps early.',
  },
];

const REVIEWS_ROW_TWO: AspirantReview[] = [
  {
    id: 'rev-6',
    initials: 'AK',
    name: 'Ananya Krishnan',
    exam: 'RBI Grade B Phase-I',
    city: 'Chennai',
    rating: '5.0',
    metric: 'Economy 89% · Verified Keys',
    quote:
      'Explanations cite exact monetary policy committees and economic concepts instead of vague one-line summaries.',
  },
  {
    id: 'rev-7',
    initials: 'VP',
    name: 'Vikram Patel',
    exam: 'SSC CHSL & CPO',
    city: 'Ahmedabad',
    rating: '4.9',
    metric: 'Reasoning 46/50 · Daily Sets',
    quote:
      'I use the exam toggle sidebar to switch from CGL to CHSL and MTS sets while keeping track of repeated topics.',
  },
  {
    id: 'rev-8',
    initials: 'SD',
    name: 'Sneha Deshmukh',
    exam: 'CDS & AFCAT',
    city: 'Nagpur',
    rating: '4.9',
    metric: 'GS Prelims +28% score jump',
    quote:
      'Clean typography and calm layout make long 2-hour PYQ sessions much easier on the eyes than noisy test portals.',
  },
  {
    id: 'rev-9',
    initials: 'RG',
    name: 'Rahul Gupta',
    exam: 'SBI Clerk Mains',
    city: 'Jaipur',
    rating: '4.8',
    metric: 'Quant & DI · 280 PYQs',
    quote:
      'Every shortcut in the quantitative solutions is practical enough to apply directly under real exam pressure.',
  },
  {
    id: 'rev-10',
    initials: 'KM',
    name: 'Kavita Meena',
    exam: 'BPSC & State PCS',
    city: 'Bhopal',
    rating: '5.0',
    metric: 'Polity & Modern History · 350 PYQs',
    quote:
      'Switching to continuous question mode keeps momentum high—just check the explanation and jump straight to the next question.',
  },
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

const ReviewCard: React.FC<{ review: AspirantReview }> = ({ review }) => (
  <article className="w-[310px] sm:w-[356px] shrink-0 border border-[var(--border)] bg-[var(--card)] p-5 rounded-[12px] shadow-[var(--card-shadow)] flex flex-col justify-between gap-4">
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div
            aria-hidden="true"
            className="w-9 h-9 rounded-[6px] border border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] text-[12px] font-semibold flex items-center justify-center shrink-0 tabular-nums"
          >
            {review.initials}
          </div>
          <div className="min-w-0">
            <div className="text-[14px] font-semibold text-[var(--ink)] truncate">
              {review.name}
            </div>
            <div className="text-[12px] text-[var(--muted)] truncate">
              {review.exam} · {review.city}
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[var(--ink)] tabular-nums shrink-0">
          <MdStar className="w-3.5 h-3.5 text-[#EAB308]" />
          {review.rating}
        </span>
      </div>

      <p className="text-[13px] text-[var(--body)] leading-relaxed">
        &ldquo;{review.quote}&rdquo;
      </p>
    </div>

    <div className="pt-3 border-t border-[var(--row-divider)] text-[12px] font-medium text-[var(--ink)] tabular-nums">
      {review.metric}
    </div>
  </article>
);

export const FeedView: React.FC<FeedViewProps> = ({
  questions,
  onSearchChange,
  onOpenExamPractice,
  onOpenSubjectPractice,
  onOpenRandomPractice,
  onStartCrashCourse,
  onOpenMocks,
  onOpenExamsDirectory,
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

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange(heroSearch.trim());
    onStartCrashCourse();
  };

  const platformFeatures = [
    {
      title: 'Timed Mini-Mocks',
      desc: 'Full 5-minute countdown tests on latest exam patterns with instant accuracy scores and answer reviews.',
      cta: 'Browse tests',
      icon: <MdTimer className="w-4 h-4" />,
      action: onOpenMocks,
    },
    {
      title: 'Previous Year Papers',
      desc: 'Official UPSC, SSC CGL, IBPS PO, RRB NTPC, and State PCS previous questions filterable by subject and year.',
      cta: 'See the papers',
      icon: <MdDescription className="w-4 h-4" />,
      action: onStartCrashCourse,
    },
    {
      title: 'Subject-Wise Sets',
      desc: 'Switch seamlessly across 11 core subjects including Polity, History, Economy, Geography, Quant, and Science.',
      cta: 'Explore subjects',
      icon: <MdLayers className="w-4 h-4" />,
      action: () => onOpenSubjectPractice('Indian Polity'),
    },
    {
      title: 'Random Rapid-Fire',
      desc: 'Launch an instant random MCQ from the full bank with a built-in per-question pacing stopwatch.',
      cta: 'Try random PYQ',
      icon: <MdShuffle className="w-4 h-4" />,
      action: onOpenRandomPractice,
    },
    {
      title: 'Exam Target Schedule',
      desc: 'View upcoming biweekly UPSC, SSC Tier-II, IBPS PO, and RRB CBT-2 national mock test calendars.',
      cta: 'View schedule',
      icon: <MdCalendarToday className="w-4 h-4" />,
      action: onOpenMocks,
    },
    {
      title: 'Verified Explanations',
      desc: 'Every single MCQ includes detailed statutory articles, mathematical shortcuts, and NCERT-backed notes.',
      cta: 'Open study bank',
      icon: <MdMenuBook className="w-4 h-4" />,
      action: onStartCrashCourse,
    },
  ];

  return (
    <div className="bg-[var(--bg)] text-[var(--text)]">
      {/* SECTION 1: FULL-VIEWPORT HERO BAND (Clean Light Canvas + Layered UI & Real Image Animation) */}
      <section className="bg-[var(--bg)] border-b border-[var(--border)] min-h-[calc(100svh-3.5rem)] flex items-center overflow-hidden">
        <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy, CTAs & Rating Proof */}
            <div className="lg:col-span-6 min-w-0 space-y-5">
              <button
                type="button"
                onClick={onStartCrashCourse}
                className="inline-flex max-w-full min-w-0 items-center gap-2 px-2.5 py-1 bg-[var(--card)] border border-[var(--border)] hover:bg-[var(--card-hover)] hover:border-[var(--border-strong)] text-[12px] text-[var(--ink)] transition-colors cursor-pointer rounded-[6px] shadow-[var(--card-shadow)]"
              >
                <span className="px-1.5 py-0.5 text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)] rounded-[6px] shrink-0">
                  New
                </span>
                <span className="truncate font-medium">
                  Official 2020–2024 Govt Exam Papers
                </span>
                <MdChevronRight className="w-3.5 h-3.5 text-[var(--muted)] shrink-0" />
              </button>

              <h1 className="text-[36px] sm:text-5xl lg:text-[54px] tracking-tight leading-[1.08] text-[var(--ink)]">
                <span className="block font-normal">Practice Every</span>
                <span className="block font-bold">Govt Exam Paper</span>
              </h1>

              <p className="text-[14px] sm:text-[16px] text-[var(--body)] leading-relaxed max-w-md">
                Stay on top of UPSC CSE, SSC CGL, IBPS PO, and RRB NTPC previous year questions with verified keys and timed mini-mocks.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onStartCrashCourse}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-[13px] font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] transition-colors cursor-pointer whitespace-nowrap rounded-[6px]"
                >
                  <span>Browse PYQ Bank</span>
                  <MdNorthEast className="w-4 h-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={onOpenMocks}
                  className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] text-[13px] font-semibold bg-[var(--card)] hover:bg-[var(--card-hover)] border border-[var(--border)] hover:border-[var(--border-strong)] text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap rounded-[6px] shadow-[var(--card-shadow)]"
                >
                  Timed Mini-Mocks
                </button>
              </div>

              {/* Social Proof Rating + Real Thumbnails Row */}
              <div className="pt-2 flex flex-wrap items-center gap-3 text-[13px] text-[var(--ink)]">
                <span className="inline-flex items-center gap-1 font-semibold tabular-nums">
                  <span>4.9</span>
                  <MdStar className="w-4 h-4 text-[#EAB308]" />
                </span>
                <span className="font-medium text-[var(--muted)] tabular-nums">
                  10k+ aspirant drills
                </span>
                <div className="flex items-center -space-x-1.5 pl-1">
                  <img
                    src={ASSETS.brandLogo}
                    alt="GovResultNow emblem"
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-[6px] object-cover border border-[var(--border)]"
                  />
                  <img
                    src={ASSETS.officialEmblem}
                    alt="Official exam seal"
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-[6px] object-cover border border-[var(--border)]"
                  />
                  <img
                    src={ASSETS.heroExamLibrary}
                    alt="Civil services aspirant"
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-[6px] object-cover border border-[var(--border)]"
                  />
                </div>
                <span className="text-[12px] text-[var(--muted)] tabular-nums">
                  · {questions.length}+ PYQs across {EXAM_CATALOG.length} exams
                </span>
              </div>
            </div>

            {/* Right Layered Preview Stage */}
            <div className="lg:col-span-6 min-w-0 relative pb-12 sm:pb-16">
              {/* Main Background Exam Archive Table Card */}
              <div className="border border-[var(--border)] bg-[var(--card)] rounded-[12px] shadow-[var(--card-shadow)] p-4 sm:p-5 sm:ml-6">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--row-divider)]">
                  <span className="text-[14px] font-semibold text-[var(--ink)]">
                    Exam Bank
                  </span>
                  <button
                    type="button"
                    onClick={onOpenExamsDirectory ?? onStartCrashCourse}
                    className="text-[12px] font-medium text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                  >
                    View All
                  </button>
                </div>

                <div className="grid grid-cols-[1.6fr_0.7fr_0.7fr_0.7fr] gap-2 py-2.5 px-2.5 text-[12px] uppercase tracking-[0.06em] font-medium text-[var(--muted)] border-b border-[var(--row-divider)]">
                  <span>Exam Track</span>
                  <span>PYQs</span>
                  <span>Focus</span>
                  <span>Subject</span>
                </div>

                <div className="divide-y divide-[var(--row-divider)]">
                  {HERO_ARCHIVE_ROWS.map((row) => (
                    <div
                      key={row.id}
                      className={`grid grid-cols-[1.6fr_0.7fr_0.7fr_0.7fr] gap-2 items-center py-2.5 px-2.5 text-[12px] border-l-[3px] ${
                        row.levelHighlight
                          ? 'bg-[var(--row-highlight)] border-l-[var(--accent)]'
                          : 'border-l-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <img
                          src={row.thumb}
                          alt={row.name}
                          referrerPolicy="no-referrer"
                          className="w-5 h-5 rounded-[6px] object-cover border border-[var(--border)] shrink-0"
                        />
                        <span className="font-medium text-[var(--ink)] truncate">
                          {row.name}
                        </span>
                      </div>
                      <span className="tabular-nums text-[var(--body)]">
                        {row.count}
                      </span>
                      <span>
                        <span
                          className={`inline-block px-2 py-0.5 text-[11px] font-medium rounded-[6px] ${
                            LEVEL_BADGE_CLASS[row.level] ??
                            'bg-[var(--surface)] text-[var(--body)]'
                          }`}
                        >
                          {row.level}
                        </span>
                      </span>
                      <span className="text-[var(--body)] truncate">
                        {row.subject}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Overlapping Floating Card 1: Quick PYQ Search (Bottom-Left) */}
              <div className="animate-hero-float-a mt-4 sm:mt-0 sm:absolute sm:left-0 sm:bottom-0 w-full sm:w-[235px] border border-[var(--border)] bg-[var(--card)] rounded-[12px] shadow-[var(--card-shadow)] p-4 z-10">
                <div className="text-[11px] font-medium text-[var(--muted)] pb-2 border-b border-[var(--row-divider)]">
                  Quick search
                </div>
                <div className="mt-2.5 text-[13px] font-semibold text-[var(--ink)]">
                  Find an Official PYQ
                </div>
                <p className="mt-1 text-[11px] text-[var(--body)] leading-snug">
                  Enter an Article, exam year, or topic keyword to start practicing.
                </p>
                <form onSubmit={handleHeroSearchSubmit} className="mt-3 space-y-2">
                  <div className="relative">
                    <MdSearch className="w-3.5 h-3.5 text-[var(--muted)] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={heroSearch}
                      onChange={(e) => setHeroSearch(e.target.value)}
                      placeholder="Article 108, SSC 2020"
                      aria-label="Search any PYQ or exam"
                      className="w-full pl-8 pr-2.5 py-1.5 text-[12px] bg-[var(--bg)] border border-[var(--border)] focus:border-[var(--accent)] text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none rounded-[6px]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2 text-[12px] font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] transition-colors cursor-pointer rounded-[6px]"
                  >
                    Search PYQs
                  </button>
                </form>
              </div>

              {/* Overlapping Floating Card 2: Mini Practice Snapshot (Bottom-Right) */}
              <div className="animate-hero-float-b hidden sm:flex items-center gap-3.5 sm:absolute sm:right-0 sm:bottom-2 w-[268px] border border-[var(--border)] bg-[var(--card)] rounded-[12px] shadow-[var(--card-shadow)] p-3.5 z-10">
                <div className="min-w-[82px]">
                  <div className="flex items-center gap-1.5">
                    <img
                      src={ASSETS.brandLogo}
                      alt="GovResultNow icon"
                      referrerPolicy="no-referrer"
                      className="w-5 h-5 rounded-[6px] object-cover border border-[var(--border)]"
                    />
                    <span className="text-[11px] font-medium text-[var(--muted)]">
                      Archive
                    </span>
                  </div>
                  <div className="mt-2 text-[18px] font-bold text-[var(--ink)] tabular-nums leading-none">
                    {questions.length}+
                  </div>
                  <div className="mt-1 text-[11px] text-[var(--muted)] tabular-nums">
                    {subjectCounts.size} core subjects
                  </div>
                </div>

                <div className="flex-1 min-w-0 space-y-2 border-l border-[var(--row-divider)] pl-3">
                  <div className="flex items-center gap-2">
                    <img
                      src={ASSETS.featureExamBooks}
                      alt="OMR practice booklet"
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-[6px] object-cover border border-[var(--border)] shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-[var(--ink)] truncate">
                        UPSC GS-I
                      </div>
                      <div className="text-[10px] text-[var(--muted)] tabular-nums">
                        2020–2024 Keys
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <img
                      src={ASSETS.officialEmblem}
                      alt="Official emblem"
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-[6px] object-cover border border-[var(--border)] shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-[var(--ink)] truncate">
                        SSC Shift-2
                      </div>
                      <div className="text-[10px] text-[var(--muted)] tabular-nums">
                        5-Min Mini Mocks
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: EXAM DIRECTORY & CORE SUBJECTS */}
      <section className="py-14 bg-[var(--bg)] border-b border-[var(--border)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <AdSlot variant="leaderboard" slotId="1111111111" />
          </div>

          <div className="pb-5 mb-7 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="inline-block px-2 py-0.5 text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)] rounded-[6px]">
                Exam Directory
              </span>
              <h2 className="mt-2 text-[22px] sm:text-[26px] tracking-tight text-[var(--ink)]">
                <span className="font-normal">Choose an </span>
                <span className="font-bold">exam track or subject</span>
              </h2>
              <p className="mt-1 text-[13px] text-[var(--body)]">
                Open any national recruitment board directly into filtered previous year papers and solutions.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenExamsDirectory ?? onStartCrashCourse}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium bg-[var(--card)] border border-[var(--border)] hover:bg-[var(--card-hover)] hover:border-[var(--border-strong)] text-[var(--ink)] shrink-0 cursor-pointer self-start sm:self-auto rounded-[6px] shadow-[var(--card-shadow)] transition-colors"
            >
              <span>View all {EXAM_CATALOG.length} exams</span>
              <MdArrowForward className="w-3.5 h-3.5 text-[var(--muted)]" />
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
                  className="border border-[var(--border)] bg-[var(--card)] p-5 text-left flex flex-col justify-between gap-4 min-w-0 rounded-[12px] shadow-[var(--card-shadow)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[12px] text-[var(--muted)]">
                      <span className="truncate font-medium">
                        {exam.authority.split('·')[0].trim()}
                      </span>
                      <span className="tabular-nums shrink-0 font-medium">
                        {count} PYQs
                      </span>
                    </div>
                    <h3 className="mt-2 text-[16px] font-semibold text-[var(--ink)]">
                      {exam.name}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[var(--body)] leading-relaxed line-clamp-2">
                      {exam.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--row-divider)] flex items-center justify-between gap-2 text-[12px]">
                    <span className="text-[var(--muted)] truncate">
                      {exam.subjects.slice(0, 3).join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenExamPractice(exam.id)}
                      className="font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      Practice
                      <MdNorthEast className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Subject Links */}
          <div className="mt-8 pt-6 border-t border-[var(--border)]">
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <span className="text-[12px] font-semibold text-[var(--ink)]">
                Core Subjects
              </span>
              <span className="text-[12px] tabular-nums text-[var(--muted)]">
                {subjectCounts.size} subjects active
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
                    className="border border-[var(--border)] bg-[var(--card)] hover:bg-[var(--card-hover)] hover:border-[var(--accent)] px-3.5 py-3 text-left flex flex-col justify-between gap-1.5 transition-colors cursor-pointer min-w-0 rounded-[12px] shadow-[var(--card-shadow)]"
                  >
                    <span className="text-[13px] font-semibold text-[var(--ink)] leading-snug line-clamp-1">
                      {subj}
                    </span>
                    <span className="text-[12px] tabular-nums text-[var(--muted)]">
                      {count} Questions →
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: DOUBLE SCROLLABLE ASPIRANT REVIEWS SECTION */}
      <section className="py-14 bg-[var(--bg)] border-b border-[var(--border)] overflow-hidden">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 mb-7">
          <div className="pb-5 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="inline-block px-2 py-0.5 text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)] rounded-[6px]">
                Aspirant Reviews
              </span>
              <h2 className="mt-2 text-[22px] sm:text-[26px] tracking-tight text-[var(--ink)]">
                <span className="font-normal">Trusted across </span>
                <span className="font-bold">10k+ aspirant drills</span>
              </h2>
              <p className="mt-1 text-[13px] text-[var(--body)]">
                Dual scrolling feedback from UPSC, SSC CGL, Banking, Railways, and State PCS aspirants. Hover any row to pause.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartCrashCourse}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium bg-[var(--card)] border border-[var(--border)] hover:bg-[var(--card-hover)] hover:border-[var(--border-strong)] text-[var(--ink)] shrink-0 cursor-pointer self-start sm:self-auto rounded-[6px] shadow-[var(--card-shadow)] transition-colors"
            >
              <span>Start practicing</span>
              <MdNorthEast className="w-3.5 h-3.5 text-[var(--muted)]" />
            </button>
          </div>
        </div>

        {/* Dual-Row Auto-Scrolling Marquee with Soft Edge Fades */}
        <div className="relative space-y-4">
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-[var(--bg)] to-transparent"
          />
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-[var(--bg)] to-transparent"
          />

          {/* Row 1: Scrolls Left */}
          <div className="relative overflow-hidden">
            <div className="flex w-max animate-marquee-left hover:[animation-play-state:paused]">
              <div className="flex shrink-0 gap-4 pr-4">
                {REVIEWS_ROW_ONE.map((rev) => (
                  <ReviewCard key={rev.id} review={rev} />
                ))}
              </div>
              <div className="flex shrink-0 gap-4 pr-4" aria-hidden="true">
                {REVIEWS_ROW_ONE.map((rev) => (
                  <ReviewCard key={`${rev.id}-dup`} review={rev} />
                ))}
              </div>
            </div>
          </div>

          {/* Row 2: Scrolls Right */}
          <div className="relative overflow-hidden">
            <div className="flex w-max animate-marquee-right hover:[animation-play-state:paused]">
              <div className="flex shrink-0 gap-4 pr-4">
                {REVIEWS_ROW_TWO.map((rev) => (
                  <ReviewCard key={rev.id} review={rev} />
                ))}
              </div>
              <div className="flex shrink-0 gap-4 pr-4" aria-hidden="true">
                {REVIEWS_ROW_TWO.map((rev) => (
                  <ReviewCard key={`${rev.id}-dup`} review={rev} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: PLATFORM WORKFLOW */}
      <section className="py-14 bg-[var(--bg)] border-b border-[var(--border)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="pb-5 mb-7 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="inline-block px-2 py-0.5 text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)] rounded-[6px]">
                Platform Workflow
              </span>
              <h2 className="mt-2 text-[22px] sm:text-[26px] tracking-tight text-[var(--ink)]">
                <span className="font-normal">Everything you need </span>
                <span className="font-bold">to prepare</span>
              </h2>
              <p className="mt-1 text-[13px] text-[var(--body)]">
                Consistent tools from your first subject drill to full timed mock practice.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenRandomPractice}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium bg-[var(--card)] border border-[var(--border)] hover:bg-[var(--card-hover)] hover:border-[var(--border-strong)] text-[var(--ink)] shrink-0 cursor-pointer self-start sm:self-auto rounded-[6px] shadow-[var(--card-shadow)] transition-colors"
            >
              <span>Launch random PYQ</span>
              <MdShuffle className="w-3.5 h-3.5 text-[var(--muted)]" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {platformFeatures.map((feat) => (
              <div
                key={feat.title}
                className="border border-[var(--border)] bg-[var(--card)] p-5 flex flex-col justify-between gap-5 rounded-[12px] shadow-[var(--card-shadow)]"
              >
                <div>
                  <div className="w-9 h-9 rounded-[6px] bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
                    {feat.icon}
                  </div>
                  <h3 className="mt-4 text-[16px] font-semibold text-[var(--ink)]">
                    {feat.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[var(--body)] leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--row-divider)]">
                  <button
                    type="button"
                    onClick={feat.action}
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    <span>{feat.cta}</span>
                    <MdNorthEast className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: COMMON QUESTIONS & DIRECT PRACTICE CTA */}
      <section className="py-14 bg-[var(--bg)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 min-w-0 space-y-5">
              <div className="pb-4 border-b border-[var(--border)]">
                <span className="inline-block px-2 py-0.5 text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)] rounded-[6px]">
                  Common Questions
                </span>
                <h2 className="mt-2 text-[22px] sm:text-[26px] tracking-tight text-[var(--ink)]">
                  <span className="font-normal">Questions </span>
                  <span className="font-bold">aspirants ask</span>
                </h2>
                <p className="mt-1.5 text-[13px] text-[var(--body)] leading-relaxed">
                  Everything on GovResultNow runs openly in your browser — official papers, year filters, and timed mock arenas with zero sign-up.
                </p>
              </div>

              <div className="border border-[var(--border)] bg-[var(--card)] p-5 space-y-4 rounded-[12px] shadow-[var(--card-shadow)]">
                <div>
                  <div className="text-[15px] font-semibold text-[var(--ink)]">
                    Ready to start solving?
                  </div>
                  <p className="mt-1 text-[13px] text-[var(--body)] leading-relaxed">
                    Jump directly into {questions.length}+ official PYQs across {EXAM_CATALOG.length} recruitment tracks or open a 5-minute mock test.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={onStartCrashCourse}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] text-[13px] font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] transition-colors cursor-pointer rounded-[6px]"
                  >
                    <span>Browse PYQ Bank</span>
                    <MdNorthEast className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenMocks}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] text-[13px] font-semibold bg-[var(--bg)] hover:border-[var(--border-strong)] border border-[var(--border)] text-[var(--ink)] transition-colors cursor-pointer rounded-[6px]"
                  >
                    Timed Mini-Mocks
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0 border border-[var(--border)] bg-[var(--card)] divide-y divide-[var(--row-divider)] rounded-[12px] shadow-[var(--card-shadow)] overflow-hidden">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 min-h-[52px] text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[var(--card-hover)] transition-colors"
                    >
                      <span className="text-[14px] font-semibold text-[var(--ink)]">
                        {item.q}
                      </span>
                      <span className="w-6 h-6 bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0 rounded-[6px]">
                        {isOpen ? (
                          <MdRemove className="w-3.5 h-3.5" />
                        ) : (
                          <MdAdd className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-3 text-[13px] text-[var(--body)] leading-relaxed bg-[var(--bg)] border-t border-[var(--row-divider)]">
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
