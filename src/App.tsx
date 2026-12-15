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
import { EXAM_DIRECTORY_CATEGORIES } from './data/examDirectory';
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
  onBackHome: () => void;
  onOpenMocks: () => void;
}

const PracticeRoute: React.FC<PracticeRouteProps> = ({
  searchQuery,
  onOpenQuestion,
  onSelectExamRoute,
  onBackHome,
  onOpenMocks,
}) => {
  const { examId } = useParams<{ examId?: string }>();
  const [searchParams] = useSearchParams();
  const subjectParam = searchParams.get('subject') as SubjectName | null;
  const modeParam = searchParams.get('mode') === 'paper' ? 'paper' : 'chapter';

  return (
    <PracticeView
      questions={PRACTICE_QUESTIONS}
      initialExamId={examId ?? null}
      initialSubject={subjectParam}
      initialMode={modeParam}
      searchQuery={searchQuery}
      onOpenQuestion={onOpenQuestion}
      onSelectExamRoute={onSelectExamRoute}
      onBackHome={onBackHome}
      onOpenMocks={onOpenMocks}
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
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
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
    if (tab === 'feed') {
      setSelectedCategoryId(null);
      navigate('/');
    } else if (tab === 'exams') {
      navigate('/exams');
    } else if (tab === 'practice') {
      navigate('/pyqs');
    } else if (tab === 'mocks') {
      navigate('/mocks');
    }
  };

  const openExamInPractice = (
    examId: string,
    subject?: SubjectName,
    mode?: 'chapter' | 'paper'
  ) => {
    const params = new URLSearchParams();
    if (subject) params.set('subject', subject);
    if (mode === 'paper') params.set('mode', 'paper');
    const qs = params.toString();
    navigate(qs ? `/exams/${examId}?${qs}` : `/exams/${examId}`);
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
        : '/';
    navigate(`/solve/${questionId}`, {
      state: {
        queue: queue.length > 0 ? queue : PRACTICE_QUESTIONS,
        contextLabel,
        returnTo,
      },
    });
  };

  const openQuestionInPractice = (
    questionId: number,
    queue: PracticeQuestion[] = PRACTICE_QUESTIONS,
    contextLabel = 'All Exam PYQs · Full Archive'
  ) => {
    openQuestionSolver(questionId, queue, contextLabel);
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

  const handleSelectCategoryFromNav = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    if (location.pathname !== '/') {
      navigate('/');
    }
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 30);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--bg)] text-[var(--text)] flex flex-col transition-colors">
      <Navbar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenExamTrack={(examId, mode) =>
          openExamInPractice(examId, undefined, mode)
        }
        onSelectCategory={handleSelectCategoryFromNav}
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
                selectedCategoryId={selectedCategoryId}
                onSelectCategoryId={setSelectedCategoryId}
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
                onBackHome={() => navigate('/')}
                onOpenMocks={() => navigate('/mocks')}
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
                onBackHome={() => navigate('/')}
                onOpenMocks={() => navigate('/mocks')}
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
        <footer className="border-t border-[var(--border)] bg-[var(--bg-alt)] text-[var(--muted)] pt-12 pb-8">
          <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
            <div className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--muted)] mb-6">
              EXPLORE EXAMS
            </div>

            {/* 4-Column Categorized Exam Links (2 balanced rows of 4) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-8 pb-10 border-b border-[var(--divider)]">
              {EXAM_DIRECTORY_CATEGORIES.map((category) => (
                <div key={category.id} className="min-w-0">
                  <h3 className="text-[12px] font-semibold text-[var(--ink)] mb-2.5 leading-snug">
                    {category.title}
                  </h3>
                  <ul className="space-y-1">
                    {category.exams.map((exam) => (
                      <li key={exam.id}>
                        <button
                          type="button"
                          onClick={() => openExamInPractice(exam.catalogExamId)}
                          className="text-[12px] text-[var(--muted)] hover:text-[var(--ink)] hover:underline underline-offset-2 text-left transition-colors cursor-pointer leading-relaxed"
                        >
                          {exam.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom Brand & Legal Bar */}
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[var(--muted)]">
              <div className="flex items-center gap-3">
                <BrandMark />
                <span className="hidden sm:inline text-[var(--faint)]">
                  Open PYQ &amp; Mock Arena
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => navigate('/exams')}
                  className="hover:text-[var(--ink)] hover:underline underline-offset-2 cursor-pointer"
                >
                  All Exams
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/pyqs')}
                  className="hover:text-[var(--ink)] hover:underline underline-offset-2 cursor-pointer"
                >
                  Previous Year Papers
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/mocks')}
                  className="hover:text-[var(--ink)] hover:underline underline-offset-2 cursor-pointer"
                >
                  Mock Tests
                </button>
              </div>

              <div className="text-[var(--faint)]">
                © 2026 GovResultNow. All rights reserved.
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
