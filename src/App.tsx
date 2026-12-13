import React, { useEffect, useMemo, useState } from 'react';
import {
  OFFICIAL_NOTICES,
  PRACTICE_QUESTIONS,
  UPCOMING_MOCKS,
} from './data/examData';
import { ActiveTab, Navbar } from './components/Navbar';
import { FeedView } from './components/FeedView';
import { PracticeView } from './components/PracticeView';
import { MockTestsView } from './components/MockTestsView';

const STORAGE_KEY = 'sarkarirank_dashboard_v5';

interface PersistedState {
  registeredMockIds: string[];
  solvedIds: number[];
  starredIds: number[];
}

const DEFAULT_STATE: PersistedState = {
  registeredMockIds: [],
  solvedIds: [],
  starredIds: [1],
};

function loadState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      starredIds: Array.isArray(parsed.starredIds)
        ? parsed.starredIds
        : DEFAULT_STATE.starredIds,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<PersistedState>(loadState);
  const [activeTab, setActiveTab] = useState<ActiveTab>('feed');
  const [searchQuery, setSearchQuery] = useState('');
  const [practiceExamId, setPracticeExamId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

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

  const handleToggleRegisterMock = (mockId: string) => {
    setState((prev) => {
      const exists = prev.registeredMockIds.includes(mockId);
      return {
        ...prev,
        registeredMockIds: exists
          ? prev.registeredMockIds.filter((id) => id !== mockId)
          : [...prev.registeredMockIds, mockId],
      };
    });
  };

  const handleMarkSolved = (questionId: number, isCorrect: boolean) => {
    setState((prev) => {
      if (!isCorrect || prev.solvedIds.includes(questionId)) {
        return prev;
      }
      return {
        ...prev,
        solvedIds: [...prev.solvedIds, questionId],
      };
    });
  };

  const handleToggleStar = (questionId: number) => {
    setState((prev) => {
      const exists = prev.starredIds.includes(questionId);
      return {
        ...prev,
        starredIds: exists
          ? prev.starredIds.filter((id) => id !== questionId)
          : [...prev.starredIds, questionId],
      };
    });
  };

  const handleCompleteSprint = () => {
    // Sprint completion callback
  };

  const openExamInPractice = (examId: string) => {
    setPracticeExamId(examId);
    setActiveTab('practice');
  };

  return (
    <div className="min-h-screen bg-white text-neutral-800 flex flex-col">
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'practice') {
            setPracticeExamId(null);
          }
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <div className="flex-1">
        {activeTab === 'feed' && (
          <FeedView
            upcomingMocks={UPCOMING_MOCKS}
            registeredMockIds={state.registeredMockIds}
            onToggleRegisterMock={handleToggleRegisterMock}
            notices={filteredNotices}
            onOpenExamPractice={openExamInPractice}
            onStartCrashCourse={() => {
              setPracticeExamId(null);
              setActiveTab('practice');
            }}
            onOpenMocks={() => setActiveTab('mocks')}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeView
            questions={PRACTICE_QUESTIONS}
            solvedIds={state.solvedIds}
            starredIds={state.starredIds}
            initialExamId={practiceExamId}
            onToggleStar={handleToggleStar}
            onMarkSolved={handleMarkSolved}
            searchQuery={searchQuery}
          />
        )}

        {activeTab === 'mocks' && (
          <MockTestsView
            upcomingMocks={UPCOMING_MOCKS}
            registeredMockIds={state.registeredMockIds}
            onToggleRegisterMock={handleToggleRegisterMock}
            practiceQuestions={PRACTICE_QUESTIONS}
            onCompleteSprint={handleCompleteSprint}
          />
        )}
      </div>

      <footer className="border-t border-neutral-200 mt-12 py-6">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <span>SarkariRank · Indian Government Exam Preparation Hub</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveTab('feed')}
              className="hover:text-neutral-900 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => {
                setPracticeExamId(null);
                setActiveTab('practice');
              }}
              className="hover:text-neutral-900 cursor-pointer"
            >
              Exam PYQ Bank
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('mocks')}
              className="hover:text-neutral-900 cursor-pointer"
            >
              Mock Schedule
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
