import React, { useEffect, useMemo, useState } from 'react';
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import {
  OFFICIAL_NOTICES,
  PRACTICE_QUESTIONS,
  PracticeQuestion,
  SubjectName,
  UPCOMING_MOCKS,
  UpcomingMock,
} from './data/examData';
import { ActiveTab, Navbar } from './components/Navbar';
import { FeedView } from './components/FeedView';
import { ExamsDirectoryView } from './components/ExamsDirectoryView';
import { PracticeView } from './components/PracticeView';
import { MockTestsView } from './components/MockTestsView';
import { QuestionSolverView } from './components/QuestionSolverView';
import { BrandMark } from './components/BrandMark';

const THEME_STORAGE_KEY = 'govresultnow_theme_v1';

function loadTheme(): 'light' | 'dark' {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: dark)').matches
    ) {
      return 'dark';
    }
    return 'light';
  } catch {
    return 'light';
  }
}

const MOCK_EXAM_TO_ID: Record<UpcomingMock['exam'], string> = {
  UPSC: 'upsc-cse',
  SSC: 'ssc-cgl',
  Banking: 'ibps-po',
  Railways: 'rrb-ntpc',
};

interface SolverLocationState {
  queue?: PracticeQuestion[];
  contextLabel?: string;
  returnTo?: string;
}

interface PracticeRouteProps {
  searchQuery: string;
  onOpenQuestion: (
    questionId: number,
    queue: PracticeQuestion[],
    contextLabel: string
  ) => void;
  onSelectExamRoute: (examId: string | null) => void;
}

const PracticeRoute: React.FC<PracticeRouteProps> = ({
  searchQuery,
  onOpenQuestion,
  onSelectExamRoute,
}) => {
  const { examId } = useParams<{ examId?: string }>();
  const [searchParams] = useSearchParams();
  const subjectParam = searchParams.get('subject') as SubjectName | null;

  return (
    <PracticeView
      questions={PRACTICE_QUESTIONS}
      initialExamId={examId ?? null}
      initialSubject={subjectParam}
      searchQuery={searchQuery}
      onOpenQuestion={onOpenQuestion}
      onSelectExamRoute={onSelectExamRoute}
    />
  );
};

const QuestionSolverRoute: React.FC = () => {
  const { questionId } = useParams<{ questionId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as SolverLocationState | null) ?? null;

  const parsedId = Number(questionId);
  const queue =
    state?.queue && state.queue.length > 0 ? state.queue : PRACTICE_QUESTIONS;
  const activeQuestionId = Number.isFinite(parsedId)
    ? parsedId
    : queue[0]?.id ?? 1;
  const contextLabel =
    state?.contextLabel ?? 'All Exam PYQs · Continuous Practice';
  const returnTo = state?.returnTo ?? '/pyqs';

  return (
    <QuestionSolverView
      questions={queue}
      activeQuestionId={activeQuestionId}
      contextLabel={contextLabel}
      onSelectQuestion={(nextId) =>
        navigate(`/solve/${nextId}`, {
          state: { queue, contextLabel, returnTo },
        })
      }
      onBackToQuestions={() => navigate(returnTo)}
    />
  );
};

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(loadTheme);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.classList.toggle('light', theme === 'light');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  const activeTab: ActiveTab = useMemo(() => {
    if (location.pathname === '/exams') return 'exams';
    if (
      location.pathname.startsWith('/pyqs') ||
      location.pathname.startsWith('/exams/') ||
      location.pathname.startsWith('/solve')
    ) {
      return 'practice';
    }
    if (location.pathname.startsWith('/mocks')) return 'mocks';
    return 'feed';
  }, [location.pathname]);

  const showFooter =
    location.pathname === '/' ||
    location.pathname === '/exams' ||
    location.pathname === '/mocks';

  const filteredNotices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return OFFICIAL_NOTICES;
    return OFFICIAL_NOTICES.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        n.summary.toLowerCase().includes(q) ||
        n.examLabel.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSelectTab = (tab: ActiveTab) => {
    if (tab === 'feed') navigate('/');
    else if (tab === 'exams') navigate('/exams');
    else if (tab === 'practice') navigate('/pyqs');
    else if (tab === 'mocks') navigate('/mocks');
  };

  const openExamInPractice = (examId: string, subject?: SubjectName) => {
    if (subject) {
      navigate(`/exams/${examId}?subject=${encodeURIComponent(subject)}`);
    } else {
      navigate(`/exams/${examId}`);
    }
  };

  const openSubjectInPractice = (subject: SubjectName) => {
    navigate(`/pyqs?subject=${encodeURIComponent(subject)}`);
  };

  const openQuestionSolver = (
    questionId: number,
    queue: PracticeQuestion[] = PRACTICE_QUESTIONS,
    contextLabel = 'All Exam PYQs · Continuous Practice'
  ) => {
    const returnTo =
      location.pathname.startsWith('/pyqs') ||
      location.pathname.startsWith('/exams/')
        ? `${location.pathname}${location.search}`
        : '/pyqs';
    navigate(`/solve/${questionId}`, {
      state: {
        queue: queue.length > 0 ? queue : PRACTICE_QUESTIONS,
        contextLabel,
        returnTo,
      },
    });
  };

  const openQuestionInPractice = (questionId: number) => {
    openQuestionSolver(
      questionId,
      PRACTICE_QUESTIONS,
      'All Exam PYQs · Full Archive'
    );
  };

  const openRandomInPractice = () => {
    const pick =
      PRACTICE_QUESTIONS[Math.floor(Math.random() * PRACTICE_QUESTIONS.length)];
    if (pick) {
      openQuestionSolver(
        pick.id,
        PRACTICE_QUESTIONS,
        'Random Rapid-Fire PYQs'
      );
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--bg)] text-[var(--text)] flex flex-col transition-colors">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenExamTrack={(examId) => openExamInPractice(examId)}
        onSearchSubmit={() => navigate('/pyqs')}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <FeedView
                upcomingMocks={UPCOMING_MOCKS}
                notices={filteredNotices}
                questions={PRACTICE_QUESTIONS}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onOpenExamPractice={openExamInPractice}
                onOpenSubjectPractice={openSubjectInPractice}
                onOpenQuestionPractice={openQuestionInPractice}
                onOpenRandomPractice={openRandomInPractice}
                onStartCrashCourse={() => navigate('/pyqs')}
                onOpenMocks={() => navigate('/mocks')}
                onOpenExamsDirectory={() => navigate('/exams')}
              />
            }
          />
          <Route
            path="/exams"
            element={
              <ExamsDirectoryView
                questions={PRACTICE_QUESTIONS}
                onOpenExam={(examId) => openExamInPractice(examId)}
                onOpenSubject={openSubjectInPractice}
                onOpenMocks={() => navigate('/mocks')}
              />
            }
          />
          <Route
            path="/exams/:examId"
            element={
              <PracticeRoute
                searchQuery={searchQuery}
                onOpenQuestion={openQuestionSolver}
                onSelectExamRoute={(examId) =>
                  examId ? navigate(`/exams/${examId}`) : navigate('/pyqs')
                }
              />
            }
          />
          <Route
            path="/pyqs"
            element={
              <PracticeRoute
                searchQuery={searchQuery}
                onOpenQuestion={openQuestionSolver}
                onSelectExamRoute={(examId) =>
                  examId ? navigate(`/exams/${examId}`) : navigate('/pyqs')
                }
              />
            }
          />
          <Route path="/solve/:questionId" element={<QuestionSolverRoute />} />
          <Route
            path="/mocks"
            element={
              <MockTestsView
                upcomingMocks={UPCOMING_MOCKS}
                practiceQuestions={PRACTICE_QUESTIONS}
                onPracticeExam={(examTag) =>
                  openExamInPractice(MOCK_EXAM_TO_ID[examTag])
                }
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {showFooter && (
        <footer className="border-t border-[var(--border)] bg-[var(--bg-alt)] text-[var(--muted)] py-12">
          <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 pb-8 border-b border-[var(--divider)]">
              {/* Column 1: Brand & Quick Workspace Links */}
              <div className="space-y-5">
                <div>
                  <BrandMark />
                  <p className="mt-2.5 text-[13px] text-[var(--body)] leading-[1.65] max-w-sm">
                    Open previous year question bank and timed mock arena for UPSC CSE, SSC CGL, IBPS PO, RRB NTPC, NDA &amp; State PCS.
                  </p>
                </div>

                <div>
                  <div className="text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--muted)] mb-2.5">
                    Workspace
                  </div>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
                    <button
                      type="button"
                      onClick={() => navigate('/')}
                      className="text-[var(--muted)] hover:text-[var(--ink)] hover:underline underline-offset-2 cursor-pointer"
                    >
                      Home
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/exams')}
                      className="text-[var(--muted)] hover:text-[var(--ink)] hover:underline underline-offset-2 cursor-pointer"
                    >
                      Exams Directory
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/pyqs')}
                      className="text-[var(--muted)] hover:text-[var(--ink)] hover:underline underline-offset-2 cursor-pointer"
                    >
                      Practice PYQs
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/mocks')}
                      className="text-[var(--muted)] hover:text-[var(--ink)] hover:underline underline-offset-2 cursor-pointer"
                    >
                      Mock Arena
                    </button>
                    <button
                      type="button"
                      onClick={openRandomInPractice}
                      className="text-[var(--muted)] hover:text-[var(--ink)] hover:underline underline-offset-2 cursor-pointer"
                    >
                      Random PYQ Drill
                    </button>
                  </div>
                </div>
              </div>

              {/* Column 2: 2-Column Exam & Subject Directory */}
              <div className="grid grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <div className="text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--muted)] mb-3">
                    Practice Exams
                  </div>
                  <div className="space-y-2 text-[13px]">
                    {['upsc-cse', 'ssc-cgl', 'ibps-po', 'rrb-ntpc', 'nda-cds', 'state-psc'].map(
                      (id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => openExamInPractice(id)}
                          className="block text-[var(--muted)] hover:text-[var(--ink)] hover:underline underline-offset-2 cursor-pointer uppercase text-left"
                        >
                          {id.replace('-', ' ')}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-medium tracking-[0.08em] uppercase text-[var(--muted)] mb-3">
                    Core Subjects
                  </div>
                  <div className="space-y-2 text-[13px]">
                    {(
                      [
                        'Indian Polity',
                        'Modern History',
                        'Indian Economy',
                        'Quantitative Aptitude',
                        'General Science',
                        'Banking Awareness',
                      ] as SubjectName[]
                    ).map((subj) => (
                      <button
                        key={subj}
                        type="button"
                        onClick={() => openSubjectInPractice(subj)}
                        className="block text-[var(--muted)] hover:text-[var(--ink)] hover:underline underline-offset-2 cursor-pointer text-left"
                      >
                        {subj}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 text-[12px] text-[var(--faint)]">
              © 2026 GovResultNow · Open Indian Government Exam PYQ Practice.
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
