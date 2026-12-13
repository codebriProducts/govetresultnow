import React, { useEffect, useState } from 'react';
import { Clock, CheckCircle2 } from 'lucide-react';
import { ASSETS, PracticeQuestion, UpcomingMock } from '../data/examData';
import { AdSlot } from './AdSlot';

interface MockTestsViewProps {
  upcomingMocks: UpcomingMock[];
  registeredMockIds: string[];
  onToggleRegisterMock: (mockId: string) => void;
  practiceQuestions: PracticeQuestion[];
  onCompleteSprint: (score: number, total: number) => void;
}

export const MockTestsView: React.FC<MockTestsViewProps> = ({
  upcomingMocks,
  registeredMockIds,
  onToggleRegisterMock,
  practiceQuestions,
  onCompleteSprint,
}) => {
  const sprintQuestions = practiceQuestions.slice(0, 5);
  const [sprintActive, setSprintActive] = useState(false);
  const [sprintSubmitted, setSprintSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(300);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  useEffect(() => {
    if (!sprintActive || sprintSubmitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSprintSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [sprintActive, sprintSubmitted]);

  const startSprint = () => {
    setAnswers({});
    setSecondsLeft(300);
    setSprintSubmitted(false);
    setSprintActive(true);
  };

  const finishSprint = () => {
    setSprintSubmitted(true);
    const correctCount = sprintQuestions.reduce(
      (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
      0
    );
    onCompleteSprint(correctCount, sprintQuestions.length);
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const score = sprintQuestions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <div className="max-w-[1140px] mx-auto px-4 sm:px-6 py-7 space-y-8">
      <AdSlot variant="leaderboard" slotId="6666666666" />

      {/* Live 5-Question Sprint Runner */}
      <section className="border border-neutral-200 rounded-lg p-6 bg-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={ASSETS.trophyGold}
              alt="All-India Live Mock Trophy"
              referrerPolicy="no-referrer"
              className="w-12 h-12 object-contain shrink-0"
            />
            <div>
              <h1 className="text-lg font-bold text-neutral-900">
                Quick All-India GS &amp; Aptitude Mini-Mock (5 Questions · 5 Mins)
              </h1>
              <p className="text-xs text-neutral-500 mt-0.5">
                Test your accuracy under live countdown pressure with instant percentile &amp; solution review.
              </p>
            </div>
          </div>

          {!sprintActive ? (
            <button
              type="button"
              onClick={startSprint}
              className="px-4 py-2 text-xs font-semibold bg-neutral-900 text-white rounded-md hover:bg-neutral-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start Live Mini-Mock
            </button>
          ) : (
            <div className="flex items-center gap-3 shrink-0">
              <span className="inline-flex items-center gap-1.5 text-sm font-mono-tabular font-semibold text-neutral-900 px-3 py-1.5 bg-neutral-100 rounded">
                <Clock className="w-4 h-4 text-amber-600" />
                {mins}:{secs}
              </span>
              {sprintSubmitted && (
                <button
                  type="button"
                  onClick={startSprint}
                  className="px-3.5 py-1.5 text-xs font-medium border border-neutral-300 rounded hover:bg-neutral-50 cursor-pointer"
                >
                  Retake
                </button>
              )}
            </div>
          )}
        </div>

        {sprintActive && (
          <div className="mt-6 pt-5 border-t border-neutral-200 space-y-6">
            {sprintSubmitted && (
              <div className="p-4 rounded-md bg-emerald-50 border border-emerald-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  Mini-Mock Submitted — Score: <span className="font-mono-tabular">{score} / {sprintQuestions.length}</span>
                </div>
                <span className="text-xs font-medium text-emerald-800 font-mono-tabular">
                  Estimated Percentile: {Math.min(99, 55 + score * 9)}%
                </span>
              </div>
            )}

            {sprintQuestions.map((q, qIdx) => (
              <div key={q.id} className="pb-5 border-b border-neutral-100 last:border-none last:pb-0">
                <p className="text-sm font-medium text-neutral-900">
                  <span className="font-mono-tabular text-neutral-500 mr-2">Q{qIdx + 1}.</span>
                  {q.question}
                </p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => {
                    const chosen = answers[q.id] === oIdx;
                    const isCorrect = q.correctIndex === oIdx;
                    let cls = 'border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-800';
                    if (!sprintSubmitted && chosen) {
                      cls = 'border-neutral-900 bg-neutral-100 text-neutral-900 font-medium';
                    } else if (sprintSubmitted && isCorrect) {
                      cls = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                    } else if (sprintSubmitted && chosen && !isCorrect) {
                      cls = 'border-rose-400 bg-rose-50 text-rose-950';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={sprintSubmitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                        className={`text-left px-3.5 py-2.5 text-xs rounded border transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                      >
                        <span className="font-mono-tabular font-semibold mr-1.5">
                          {String.fromCharCode(65 + oIdx)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {sprintSubmitted && (
                  <p className="mt-2.5 text-xs text-neutral-600 leading-relaxed">
                    <span className="font-semibold text-neutral-800">Solution: </span>
                    {q.explanation}
                  </p>
                )}
              </div>
            ))}

            {!sprintSubmitted && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={finishSprint}
                  className="px-5 py-2 text-xs font-semibold bg-neutral-900 text-white rounded-md hover:bg-neutral-800 cursor-pointer"
                >
                  Submit Mini-Mock
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Full Upcoming Schedule */}
      <section>
        <h2 className="text-base font-bold text-neutral-900 pb-3 border-b border-neutral-200">
          Upcoming National Live Mock Schedule
        </h2>
        <div className="divide-y divide-neutral-200">
          {upcomingMocks.map((mock) => {
            const isRegistered = registeredMockIds.includes(mock.id);
            return (
              <div
                key={mock.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={ASSETS.trophyGold}
                    alt={mock.title}
                    referrerPolicy="no-referrer"
                    className="w-9 h-9 object-contain shrink-0 mt-0.5"
                  />
                  <div>
                    <div className="text-xs text-neutral-500 font-mono-tabular">
                      {mock.inDaysText} · {mock.dateLabel} · {mock.exam}
                    </div>
                    <h3 className="text-sm font-semibold text-neutral-900 mt-0.5">
                      {mock.title}
                    </h3>
                    <p className="text-xs text-neutral-500 mt-1 tabular-nums">
                      {mock.questionsCount} questions · {mock.durationMins} mins ·{' '}
                      {(mock.registeredCount + (isRegistered ? 1 : 0)).toLocaleString('en-IN')} aspirants registered
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleRegisterMock(mock.id)}
                  className={`px-4 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isRegistered
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      : 'bg-neutral-900 border-neutral-900 text-white hover:bg-neutral-800'
                  }`}
                >
                  {isRegistered ? 'Registered ✓' : 'Register Free'}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
