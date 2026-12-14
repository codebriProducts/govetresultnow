import React, { useEffect, useMemo, useState } from 'react';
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

interface SolverSession {
  questionId: number;
  queue: PracticeQuestion[];
  contextLabel: string;
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(loadTheme);
  const [activeTab, setActiveTab] = useState<ActiveTab>('feed');
  const [searchQuery, setSearchQuery] = useState('');
  const [practiceExamId, setPracticeExamId] = useState<string | null>(null);
  const [practiceSubject, setPracticeSubject] = useState<SubjectName | null>(null);
  const [solverSession, setSolverSession] = useState<SolverSession | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.classList.toggle('light', theme === 'light');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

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

  const openExamInPractice = (examId: string, subject?: SubjectName) => {
    setSolverSession(null);
    setPracticeExamId(examId);
    setPracticeSubject(subject ?? null);
    setActiveTab('practice');
  };

  const openSubjectInPractice = (subject: SubjectName) => {
    setSolverSession(null);
    setPracticeExamId(null);
    setPracticeSubject(subject);
    setActiveTab('practice');
  };

  const openQuestionSolver = (
    questionId: number,
    queue: PracticeQuestion[] = PRACTICE_QUESTIONS,
    contextLabel = 'All Exam PYQs · Continuous Practice'
  ) => {
    setSolverSession({
      questionId,
      queue: queue.length > 0 ? queue : PRACTICE_QUESTIONS,
      contextLabel,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
        onSelectTab={(tab) => {
          setSolverSession(null);
          setActiveTab(tab);
          if (tab === 'practice') {
            setPracticeExamId(null);
            setPracticeSubject(null);
          }
        }}
        onOpenExamTrack={(examId) => openExamInPractice(examId)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <div className="flex-1">
        {solverSession && (
          <QuestionSolverView
            questions={solverSession.queue}
            activeQuestionId={solverSession.questionId}
            contextLabel={solverSession.contextLabel}
            onSelectQuestion={(qId) =>
              setSolverSession((prev) =>
                prev ? { ...prev, questionId: qId } : null
              )
            }
            onBackToQuestions={() => {
              setSolverSession(null);
              if (activeTab === 'feed') {
                setActiveTab('practice');
              }
            }}
          />
        )}

        {!solverSession && activeTab === 'feed' && (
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
            onStartCrashCourse={() => {
              setSolverSession(null);
              setPracticeExamId(null);
              setPracticeSubject(null);
              setActiveTab('practice');
            }}
            onOpenMocks={() => {
              setSolverSession(null);
              setActiveTab('mocks');
            }}
          />
        )}

        {activeTab === 'practice' && (
          <div className={solverSession ? 'hidden' : ''}>
            <PracticeView
              questions={PRACTICE_QUESTIONS}
              initialExamId={practiceExamId}
              initialSubject={practiceSubject}
              searchQuery={searchQuery}
              onOpenQuestion={(qId, queue, label) =>
                openQuestionSolver(qId, queue, label)
              }
            />
          </div>
        )}

        {!solverSession && activeTab === 'mocks' && (
          <MockTestsView
            upcomingMocks={UPCOMING_MOCKS}
            practiceQuestions={PRACTICE_QUESTIONS}
            onPracticeExam={(examTag) =>
              openExamInPractice(MOCK_EXAM_TO_ID[examTag])
            }
          />
        )}
      </div>

      {activeTab !== 'practice' && !solverSession && (
        <footer className="border-t border-[var(--hero-border)] bg-[var(--hero-bg)] text-[var(--hero-muted)] py-10 sm:py-12">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 pb-8 border-b border-[var(--hero-border)]">
            {/* Column 1: Brand & Quick Workspace Links */}
            <div className="space-y-5">
              <div>
                <BrandMark inverted />
                <p className="mt-2.5 text-xs text-[var(--hero-muted)] leading-relaxed max-w-sm">
                  Open previous year question bank and timed mock arena for UPSC CSE, SSC CGL, IBPS PO, RRB NTPC, NDA &amp; State PCS.
                </p>
              </div>

              <div>
                <div className="text-[11px] font-bold tracking-wider text-[var(--hero-text)] mb-2.5">
                  WORKSPACE
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setActiveTab('feed')}
                    className="hover:text-[var(--hero-text)] cursor-pointer"
                  >
                    Home
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSolverSession(null);
                      setPracticeExamId(null);
                      setPracticeSubject(null);
                      setActiveTab('practice');
                    }}
                    className="hover:text-[var(--hero-text)] cursor-pointer"
                  >
                    Practice PYQs
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('mocks')}
                    className="hover:text-[var(--hero-text)] cursor-pointer"
                  >
                    Mock Arena
                  </button>
                  <button
                    type="button"
                    onClick={openRandomInPractice}
                    className="hover:text-[var(--hero-text)] cursor-pointer"
                  >
                    Random PYQ Drill
                  </button>
                </div>
              </div>
            </div>

            {/* Column 2: 2-Column Exam & Subject Directory */}
            <div className="grid grid-cols-2 gap-6 sm:gap-8">
              <div>
                <div className="text-[11px] font-bold tracking-wider text-[var(--hero-text)] mb-3">
                  PRACTICE EXAMS
                </div>
                <div className="space-y-2 text-xs">
                  {['upsc-cse', 'ssc-cgl', 'ibps-po', 'rrb-ntpc', 'nda-cds', 'state-psc'].map(
                    (id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => openExamInPractice(id)}
                        className="block hover:text-[var(--hero-text)] cursor-pointer uppercase text-left"
                      >
                        {id.replace('-', ' ')}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <div className="text-[11px] font-bold tracking-wider text-[var(--hero-text)] mb-3">
                  CORE SUBJECTS
                </div>
                <div className="space-y-2 text-xs">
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
                      className="block hover:text-[var(--hero-text)] cursor-pointer text-left"
                    >
                      {subj}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 text-xs text-[var(--hero-muted)]">
            © 2026 GovResultNow · Open Indian Government Exam PYQ Practice.
          </div>
        </div>
      </footer>
      )}
    </div>
  );
}
