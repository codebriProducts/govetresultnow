import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { ASSETS, PracticeQuestion, UpcomingMock } from '../data/examData';
import { AdSlot } from './AdSlot';

interface MockTestsViewProps {
  upcomingMocks: UpcomingMock[];
  practiceQuestions: PracticeQuestion[];
  onPracticeExam: (examTag: UpcomingMock['exam']) => void;
}

export const MockTestsView: React.FC<MockTestsViewProps> = ({
  upcomingMocks,
  practiceQuestions,
  onPracticeExam,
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
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const score = sprintQuestions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-7 space-y-7">
      <AdSlot variant="leaderboard" slotId="6666666666" />

      {/* Live 5-Question Timed Mini-Mock */}
      <section className="rounded-lg border border-slate-200 dark:border-slate-800 p-6 bg-white dark:bg-[#121824]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={ASSETS.trophyGold}
              alt="All-India Live Mock Trophy"
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-md object-contain shrink-0 bg-white p-1 border border-slate-200 dark:border-slate-700"
            />
            <div>
              <h1 className="text-lg font-bold text-slate-950 dark:text-white">
                Instant 5-Question Timed Mini-Mock (5 Mins)
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Practice under live countdown pressure with instant score &amp; official solution review — no sign-up needed.
              </p>
            </div>
          </div>

          {!sprintActive ? (
            <button
              type="button"
              onClick={startSprint}
              className="px-4 py-2.5 rounded-md text-xs font-semibold bg-blue-700 hover:bg-blue-800 dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-slate-950 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start Live Mini-Mock
            </button>
          ) : (
            <div className="flex items-center gap-3 shrink-0">
              <span className="inline-flex items-center gap-1.5 rounded-md text-sm font-mono-tabular font-semibold text-slate-950 dark:text-white px-3 py-1.5 bg-slate-100 dark:bg-[#0B0F17] border border-slate-200 dark:border-slate-700">
                <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                {mins}:{secs}
              </span>
              {sprintSubmitted && (
                <button
                  type="button"
                  onClick={startSprint}
                  className="px-3.5 py-1.5 rounded-md text-xs font-medium border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Retake
                </button>
              )}
            </div>
          )}
        </div>

        {sprintActive && (
          <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 space-y-6">
            {sprintSubmitted && (
              <div className="p-4 rounded-md bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-700 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900 dark:text-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                  Mini-Mock Complete — Score:{' '}
                  <span className="font-mono-tabular">
                    {score} / {sprintQuestions.length}
                  </span>
                </div>
                <span className="text-xs font-medium text-emerald-800 dark:text-emerald-300 font-mono-tabular">
                  Accuracy: {Math.round((score / sprintQuestions.length) * 100)}%
                </span>
              </div>
            )}

            {sprintQuestions.map((q, qIdx) => (
              <div
                key={q.id}
                className="pb-5 border-b border-slate-200 dark:border-slate-800 last:border-none last:pb-0"
              >
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  <span className="font-mono-tabular text-slate-500 dark:text-slate-400 mr-2">
                    Q{qIdx + 1}.
                  </span>
                  {q.question}
                </p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => {
                    const chosen = answers[q.id] === oIdx;
                    const isCorrect = q.correctIndex === oIdx;
                    let cls =
                      'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B0F17] hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200';
                    if (!sprintSubmitted && chosen) {
                      cls =
                        'border-blue-700 dark:border-amber-400 bg-blue-50 dark:bg-amber-950/30 text-blue-950 dark:text-amber-100 font-semibold';
                    } else if (sprintSubmitted && isCorrect) {
                      cls =
                        'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-200 font-semibold';
                    } else if (sprintSubmitted && chosen && !isCorrect) {
                      cls =
                        'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-950 dark:text-rose-200';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={sprintSubmitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                        className={`text-left px-3.5 py-2.5 rounded-md text-xs border transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                      >
                        <span className="font-mono-tabular font-semibold mr-1.5">
                          ({String.fromCharCode(65 + oIdx)})
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {sprintSubmitted && (
                  <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      Solution:{' '}
                    </span>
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
                  className="px-5 py-2.5 rounded-md text-xs font-semibold bg-slate-950 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-200 cursor-pointer"
                >
                  Submit Mini-Mock
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Upcoming National Mock Calendar (Direct Practice Jump, No Account/Tracking) */}
      <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121824] overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-base font-bold text-slate-950 dark:text-white">
            Upcoming Exam Mock Schedule &amp; PYQ Prep
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Jump straight into subject PYQs for any upcoming national exam slot.
          </p>
        </div>
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {upcomingMocks.map((mock) => (
            <div
              key={mock.id}
              className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-[#182132] transition-colors"
            >
              <div className="flex items-start gap-4">
                <img
                  src={ASSETS.trophyGold}
                  alt={mock.title}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-md object-contain shrink-0 mt-0.5 bg-white p-0.5 border border-slate-200 dark:border-slate-700"
                />
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                    {mock.inDaysText} · {mock.dateLabel} · {mock.exam}
                  </div>
                  <h3 className="text-sm font-semibold text-slate-950 dark:text-white mt-0.5">
                    {mock.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
                    {mock.questionsCount} questions · {mock.durationMins} mins
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onPracticeExam(mock.exam)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0B0F17] text-slate-800 dark:text-slate-200 hover:border-blue-600 dark:hover:border-amber-400 hover:text-blue-700 dark:hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Practice {mock.exam} PYQs
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
