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

const BOARD_TOP_BORDER_CLASS: Record<string, string> = {
  'upsc-cse': 'border-t-[var(--board-upsc)]',
  'ssc-cgl': 'border-t-[var(--board-ssc)]',
  'ibps-po': 'border-t-[var(--board-ibps)]',
  'rrb-ntpc': 'border-t-[var(--board-railway)]',
  'nda-cds': 'border-t-[var(--board-nda)]',
  'state-psc': 'border-t-[var(--board-state)]',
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
    a: 'Click any subject chip under "Core Subjects" on this page, or use the left exam & subject navigator inside Previous Year Papers to filter instantly.',
  },
];

const ReviewCard: React.FC<{ review: AspirantReview }> = ({ review }) => (
  <article className="w-[310px] sm:w-[356px] shrink-0 border border-[var(--border)] bg-[var(--card)] p-5 rounded-[8px] flex flex-col justify-between gap-4 hover:border-[var(--accent)] hover:-translate-y-[2px] transition-[border-color,transform] duration-150">
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3 min-w-0">
          <div
            aria-hidden="true"
            className="w-9 h-9 rounded-full bg-[var(--accent-soft)] text-[var(--accent-ink)] text-[12px] font-semibold flex items-center justify-center shrink-0 tabular-nums"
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

        <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--muted)] tabular-nums shrink-0">
          <MdStar className="w-3.5 h-3.5 text-[var(--star)]" />
          {review.rating}
        </span>
      </div>

      <p className="font-serif-italic text-[15px] text-[var(--ink)] leading-[1.65] max-w-[60ch]">
        &ldquo;{review.quote}&rdquo;
      </p>
    </div>

    <div className="pt-3 border-t border-[var(--divider)] text-[12px] font-medium text-[var(--accent-ink)] tabular-nums">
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
      icon: <MdTimer className="w-5 h-5" />,
      action: onOpenMocks,
    },
    {
      title: 'Previous Year Papers',
      desc: 'Official UPSC, SSC CGL, IBPS PO, RRB NTPC, and State PCS previous questions filterable by subject and year.',
      cta: 'See the papers',
      icon: <MdDescription className="w-5 h-5" />,
      action: onStartCrashCourse,
    },
    {
      title: 'Subject-Wise Sets',
      desc: 'Switch seamlessly across 11 core subjects including Polity, History, Economy, Geography, Quant, and Science.',
      cta: 'Explore subjects',
      icon: <MdLayers className="w-5 h-5" />,
      action: () => onOpenSubjectPractice('Indian Polity'),
    },
    {
      title: 'Random Rapid-Fire',
      desc: 'Launch an instant random MCQ from the full bank with a built-in per-question pacing stopwatch.',
      cta: 'Try random PYQ',
      icon: <MdShuffle className="w-5 h-5" />,
      action: onOpenRandomPractice,
    },
    {
      title: 'Exam Target Schedule',
      desc: 'View upcoming biweekly UPSC, SSC Tier-II, IBPS PO, and RRB CBT-2 national mock test calendars.',
      cta: 'View schedule',
      icon: <MdCalendarToday className="w-5 h-5" />,
      action: onOpenMocks,
    },
    {
      title: 'Verified Explanations',
      desc: 'Every single MCQ includes detailed statutory articles, mathematical shortcuts, and NCERT-backed notes.',
      cta: 'Open study bank',
      icon: <MdMenuBook className="w-5 h-5" />,
      action: onStartCrashCourse,
    },
  ];

  return (
    <div className="bg-[var(--bg)] text-[var(--body)]">
      {/* SECTION 1: HERO (96px vertical padding, --bg) */}
      <section className="bg-[var(--bg)] border-b border-[var(--border)] min-h-[calc(100svh-60px)] flex items-center overflow-hidden">
        <div className="w-full max-w-[1220px] mx-auto px-4 sm:px-6 py-[96px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy, CTAs & Rating Proof */}
            <div className="lg:col-span-6 min-w-0 space-y-5">
              <button
                type="button"
                onClick={onStartCrashCourse}
                className="inline-flex max-w-full min-w-0 items-center gap-2 px-2.5 py-1 bg-[var(--bg-alt)] border border-[var(--border)] hover:border-[var(--accent)] text-[12px] text-[var(--ink)] transition-colors cursor-pointer rounded-[6px]"
              >
                <span className="px-1.5 py-0.5 text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent-ink)] border border-[var(--accent-border)] rounded-[4px] shrink-0">
                  New
                </span>
                <span className="truncate font-medium">
                  Official 2020–2024 Govt Exam Papers
                </span>
                <MdChevronRight className="w-3.5 h-3.5 text-[var(--muted)] shrink-0" />
              </button>

              <h1 className="font-serif-heading text-[36px] sm:text-5xl lg:text-[54px] text-[var(--ink)]">
                <span className="block">Practice Every</span>
                <span className="block">Govt Exam Paper</span>
              </h1>

              <p className="text-[15px] sm:text-[16px] text-[var(--body)] leading-[1.65] max-w-[60ch]">
                Stay on top of UPSC CSE, SSC CGL, IBPS PO, and RRB NTPC previous year questions with verified keys and timed mini-mocks.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onStartCrashCourse}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-[13px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] transition-colors cursor-pointer whitespace-nowrap rounded-[6px] group"
                >
                  <span>Browse PYQ Bank</span>
                  <MdNorthEast className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-[3px]" />
                </button>
                <button
                  type="button"
                  onClick={onOpenMocks}
                  className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] text-[13px] font-medium bg-transparent hover:bg-[var(--bg-alt)] border border-[var(--border)] text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap rounded-[6px]"
                >
                  Timed Mini-Mocks
                </button>
              </div>

              {/* Social Proof Rating + Round Avatars Row */}
              <div className="pt-2 flex flex-wrap items-center gap-3 text-[13px] text-[var(--body)]">
                <span className="inline-flex items-center gap-1 font-semibold text-[var(--ink)] tabular-nums">
                  <span>4.9</span>
                  <MdStar className="w-4 h-4 text-[var(--star)]" />
                </span>
                <span className="font-medium text-[var(--body)] tabular-nums">
                  10k+ aspirant drills
                </span>
                <div className="flex items-center -space-x-1.5 pl-1">
                  <img
                    src={ASSETS.brandLogo}
                    alt="GovResultNow emblem"
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover border border-[var(--border)]"
                  />
                  <img
                    src={ASSETS.officialEmblem}
                    alt="Official exam seal"
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover border border-[var(--border)]"
                  />
                  <img
                    src={ASSETS.heroExamLibrary}
                    alt="Civil services aspirant"
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover border border-[var(--border)]"
                  />
                </div>
                <span className="text-[12px] text-[var(--body)] tabular-nums">
                  · {questions.length}+ PYQs across {EXAM_CATALOG.length} exams
                </span>
              </div>
            </div>

            {/* Right Layered Preview Stage */}
            <div className="lg:col-span-6 min-w-0 relative pb-12 sm:pb-16">
              {/* Main Exam Bank Table Card (8px radius, 1px border, no shadow) */}
              <div className="border border-[var(--border)] bg-[var(--card)] rounded-[8px] p-4 sm:p-5 sm:ml-6 hover:border-[var(--accent)] hover:-translate-y-[2px] transition-[border-color,transform] duration-150">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--divider)]">
                  <span className="font-serif-heading text-[16px] text-[var(--ink)]">
                    Exam Bank
                  </span>
                  <button
                    type="button"
                    onClick={onOpenExamsDirectory ?? onStartCrashCourse}
                    className="text-[12px] font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    View All
                  </button>
                </div>

                <div className="grid grid-cols-[1.6fr_0.7fr_0.7fr_0.7fr] gap-2 py-2.5 px-2.5 text-[11px] uppercase tracking-[0.08em] font-medium text-[var(--muted)] border-b border-[var(--divider)]">
                  <span>Exam Track</span>
                  <span>PYQs</span>
                  <span>Focus</span>
                  <span>Subject</span>
                </div>

                <div className="divide-y divide-[var(--divider)]">
                  {HERO_ARCHIVE_ROWS.map((row) => (
                    <div
                      key={row.id}
                      className={`grid grid-cols-[1.6fr_0.7fr_0.7fr_0.7fr] gap-2 items-center py-2.5 px-2.5 text-[12px] border-l-[3px] ${
                        row.levelHighlight
                          ? 'bg-[var(--accent-soft)] border-l-[var(--accent)]'
                          : 'border-l-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <img
                          src={row.thumb}
                          alt={row.name}
                          referrerPolicy="no-referrer"
                          className="w-5 h-5 rounded-[4px] object-cover border border-[var(--border)] shrink-0"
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
                          className={`inline-block px-2 py-0.5 text-[11px] font-medium rounded-[4px] ${
                            LEVEL_BADGE_CLASS[row.level] ??
                            'bg-[var(--bg-alt)] text-[var(--body)]'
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

              {/* Floating Card 1: Quick Search */}
              <div className="animate-hero-float-a mt-4 sm:mt-0 sm:absolute sm:left-0 sm:bottom-0 w-full sm:w-[235px] border border-[var(--border)] bg-[var(--card)] rounded-[8px] shadow-[var(--float-shadow)] p-4 z-10 hover:border-[var(--accent)] transition-colors duration-150">
                <div className="text-[11px] uppercase tracking-[0.08em] font-medium text-[var(--muted)] pb-2 border-b border-[var(--divider)]">
                  Quick search
                </div>
                <div className="font-serif-heading mt-2.5 text-[15px] text-[var(--ink)]">
                  Find an Official PYQ
                </div>
                <p className="mt-1 text-[12px] text-[var(--body)] leading-[1.65]">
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
                      className="w-full pl-8 pr-2.5 py-1.5 text-[12px] bg-[var(--bg-alt)] border border-[var(--border)] focus:bg-[var(--bg)] focus:border-[var(--accent)] text-[var(--ink)] placeholder:text-[var(--muted)] rounded-[6px]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2 text-[12px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] transition-colors cursor-pointer rounded-[6px]"
                  >
                    Search PYQs
                  </button>
                </form>
              </div>

              {/* Floating Card 2: Archive Snapshot */}
              <div className="animate-hero-float-b hidden sm:flex items-center gap-3.5 sm:absolute sm:right-0 sm:bottom-2 w-[268px] border border-[var(--border)] bg-[var(--card)] rounded-[8px] shadow-[var(--float-shadow)] p-3.5 z-10 hover:border-[var(--accent)] transition-colors duration-150">
                <div className="min-w-[82px]">
                  <div className="flex items-center gap-1.5">
                    <img
                      src={ASSETS.brandLogo}
                      alt="GovResultNow icon"
                      referrerPolicy="no-referrer"
                      className="w-5 h-5 rounded-[4px] object-cover border border-[var(--border)]"
                    />
                    <span className="text-[11px] uppercase tracking-[0.08em] font-medium text-[var(--muted)]">
                      Archive
                    </span>
                  </div>
                  <div className="mt-2 text-[18px] font-semibold text-[var(--ink)] tabular-nums leading-none">
                    {questions.length}+
                  </div>
                  <div className="mt-1 text-[11px] text-[var(--muted)] tabular-nums">
                    {subjectCounts.size} core subjects
                  </div>
                </div>

                <div className="flex-1 min-w-0 space-y-2 border-l border-[var(--divider)] pl-3">
                  <div className="flex items-center gap-2">
                    <img
                      src={ASSETS.featureExamBooks}
                      alt="OMR practice booklet"
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-[4px] object-cover border border-[var(--border)] shrink-0"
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
                      className="w-7 h-7 rounded-[4px] object-cover border border-[var(--border)] shrink-0"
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

      {/* SECTION 2: EXAM DIRECTORY & CORE SUBJECTS (72px vertical padding, --bg-alt) */}
      <section className="py-[72px] bg-[var(--bg-alt)] border-b border-[var(--border)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <AdSlot variant="leaderboard" slotId="1111111111" />
          </div>

          <div className="pb-5 mb-7 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="min-w-0">
              <h2 className="font-serif-heading text-[24px] sm:text-[28px] text-[var(--ink)]">
                Choose an exam track or subject
              </h2>
              <p className="mt-1.5 text-[14px] text-[var(--body)] leading-[1.65] max-w-[60ch]">
                Open any national recruitment board directly into filtered previous year papers and solutions.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenExamsDirectory ?? onStartCrashCourse}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--accent)] hover:underline shrink-0 cursor-pointer self-start sm:self-auto group"
            >
              <span>View all {EXAM_CATALOG.length} exams</span>
              <MdArrowForward className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-[3px]" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {EXAM_CATALOG.slice(0, 6).map((exam) => {
              const count = questions.filter((q) =>
                exam.subjects.includes(q.subject)
              ).length;
              const topBorder =
                BOARD_TOP_BORDER_CLASS[exam.id] ?? 'border-t-[var(--accent)]';
              return (
                <div
                  key={exam.id}
                  className={`border border-[var(--border)] border-t-[3px] ${topBorder} bg-[var(--card)] p-5 text-left flex flex-col justify-between gap-4 min-w-0 rounded-[8px] hover:border-x-[var(--accent)] hover:border-b-[var(--accent)] hover:-translate-y-[2px] transition-[border-color,transform] duration-150`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-[12px] uppercase tracking-[0.08em] font-medium text-[var(--muted)]">
                        {exam.authority.split('·')[0].trim()}
                      </span>
                      <span className="tabular-nums shrink-0 text-[12px] font-semibold text-[var(--ink)]">
                        {count} PYQs
                      </span>
                    </div>
                    <h3 className="font-serif-heading mt-2.5 text-[18px] text-[var(--ink)]">
                      {exam.name}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[var(--body)] leading-[1.65] line-clamp-2 max-w-[60ch]">
                      {exam.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[var(--divider)] flex items-center justify-between gap-2 text-[12px]">
                    <span className="text-[var(--faint)] truncate">
                      {exam.subjects.slice(0, 3).join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenExamPractice(exam.id)}
                      className="font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1 shrink-0 cursor-pointer group/link"
                    >
                      <span>Practice</span>
                      <MdNorthEast className="w-3.5 h-3.5 transition-transform duration-150 group-hover/link:translate-x-[3px]" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Core Subjects Row: Compact One-Line Chips */}
          <div className="mt-8 pt-6 border-t border-[var(--border)]">
            <div className="flex items-center justify-between gap-2 mb-3.5">
              <span className="text-[11px] uppercase tracking-[0.08em] font-medium text-[var(--muted)]">
                Core Subjects
              </span>
              <span className="text-[12px] tabular-nums text-[var(--muted)]">
                {subjectCounts.size} subjects active
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {QUICK_SUBJECTS.map((subj) => {
                const count = subjectCounts.get(subj) ?? 0;
                return (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => onOpenSubjectPractice(subj)}
                    className="border border-[var(--border)] bg-[var(--card)] hover:border-[var(--accent)] hover:-translate-y-[2px] px-[14px] py-[8px] inline-flex items-center gap-2 whitespace-nowrap transition-[border-color,transform] duration-150 cursor-pointer rounded-[6px]"
                  >
                    <span className="text-[13px] font-medium text-[var(--ink)]">
                      {subj}
                    </span>
                    <span className="text-[12px] tabular-nums text-[var(--muted)]">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: DOUBLE SCROLLABLE ASPIRANT REVIEWS (56px vertical padding, --bg) */}
      <section className="py-[56px] bg-[var(--bg)] border-b border-[var(--border)] overflow-hidden">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 mb-7">
          <div className="pb-5 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="min-w-0">
              <h2 className="font-serif-heading text-[24px] sm:text-[28px] text-[var(--ink)]">
                Trusted across 10k+ aspirant drills
              </h2>
              <p className="mt-1.5 text-[14px] text-[var(--body)] leading-[1.65] max-w-[60ch]">
                Dual scrolling feedback from UPSC, SSC CGL, Banking, Railways, and State PCS aspirants. Hover any row to pause.
              </p>
            </div>
            <button
              type="button"
              onClick={onStartCrashCourse}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--accent)] hover:underline shrink-0 cursor-pointer self-start sm:self-auto group"
            >
              <span>Start practicing</span>
              <MdNorthEast className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-[3px]" />
            </button>
          </div>
        </div>

        {/* Dual-Row Auto-Scrolling Marquee */}
        <div className="relative space-y-4">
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

      {/* SECTION 4: PLATFORM WORKFLOW (80px vertical padding, --bg-alt) */}
      <section className="py-[80px] bg-[var(--bg-alt)] border-b border-[var(--border)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="pb-5 mb-7 border-b border-[var(--border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="min-w-0">
              <h2 className="font-serif-heading text-[24px] sm:text-[28px] text-[var(--ink)]">
                Everything you need to prepare
              </h2>
              <p className="mt-1.5 text-[14px] text-[var(--body)] leading-[1.65] max-w-[60ch]">
                Consistent tools from your first subject drill to full timed mock practice.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenRandomPractice}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--accent)] hover:underline shrink-0 cursor-pointer self-start sm:self-auto group"
            >
              <span>Launch random PYQ</span>
              <MdArrowForward className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-[3px]" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {platformFeatures.map((feat, idx) => {
              const isFeatured = idx === 0;
              return (
                <div
                  key={feat.title}
                  className={`p-5 flex flex-col justify-between gap-5 rounded-[8px] border hover:border-[var(--accent)] hover:-translate-y-[2px] transition-[border-color,transform] duration-150 ${
                    isFeatured
                      ? 'md:col-span-2 bg-[var(--accent-soft)] border-[var(--accent-border)]'
                      : 'bg-[var(--card)] border-[var(--border)]'
                  }`}
                >
                  <div>
                    <div className="text-[var(--accent)]">{feat.icon}</div>
                    <h3 className="font-serif-heading mt-3.5 text-[18px] text-[var(--ink)]">
                      {feat.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] text-[var(--body)] leading-[1.65] max-w-[60ch]">
                      {feat.desc}
                    </p>
                  </div>

                  <div
                    className={`pt-3 border-t ${
                      isFeatured ? 'border-[var(--accent-border)]' : 'border-[var(--divider)]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={feat.action}
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--accent)] hover:underline cursor-pointer group/link"
                    >
                      <span>{feat.cta}</span>
                      <MdNorthEast className="w-3.5 h-3.5 transition-transform duration-150 group-hover/link:translate-x-[3px]" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: COMMON QUESTIONS & DIRECT PRACTICE CTA (72px vertical padding, --bg) */}
      <section className="py-[72px] bg-[var(--bg)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 min-w-0 space-y-5">
              <div className="pb-4 border-b border-[var(--border)]">
                <h2 className="font-serif-heading text-[24px] sm:text-[28px] text-[var(--ink)]">
                  Questions aspirants ask
                </h2>
                <p className="mt-1.5 text-[14px] text-[var(--body)] leading-[1.65] max-w-[60ch]">
                  Everything on GovResultNow runs openly in your browser — official papers, year filters, and timed mock arenas with zero sign-up.
                </p>
              </div>

              <div className="border border-[var(--border)] bg-[var(--bg-alt)] p-5 space-y-4 rounded-[8px]">
                <div>
                  <h3 className="font-serif-heading text-[18px] text-[var(--ink)]">
                    Ready to start solving?
                  </h3>
                  <p className="mt-1.5 text-[13px] text-[var(--body)] leading-[1.65] max-w-[60ch]">
                    Jump directly into {questions.length}+ official PYQs across {EXAM_CATALOG.length} recruitment tracks or open a 5-minute mock test.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={onStartCrashCourse}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] text-[13px] font-medium bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] transition-colors cursor-pointer rounded-[6px] group"
                  >
                    <span>Browse PYQ Bank</span>
                    <MdNorthEast className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-[3px]" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenMocks}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] text-[13px] font-medium bg-transparent hover:bg-[var(--card)] border border-[var(--border)] text-[var(--ink)] transition-colors cursor-pointer rounded-[6px]"
                  >
                    Timed Mini-Mocks
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 min-w-0 border-y border-[var(--divider)] divide-y divide-[var(--divider)]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-4 min-h-[52px] text-left flex items-center justify-between gap-4 cursor-pointer hover:text-[var(--accent)] transition-colors"
                    >
                      <span className="text-[14px] font-semibold text-[var(--ink)]">
                        {item.q}
                      </span>
                      <span className="text-[var(--muted)] flex items-center justify-center shrink-0">
                        {isOpen ? (
                          <MdRemove className="w-4 h-4" />
                        ) : (
                          <MdAdd className="w-4 h-4" />
                        )}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-4 text-[13px] text-[var(--body)] leading-[1.65] max-w-[60ch]">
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
