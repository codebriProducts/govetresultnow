import React, { useEffect, useState } from 'react';
import { MdArrowForward, MdCheckCircle, MdSchedule } from './MaterialIcons';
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
      <section className="border border-[var(--border)] p-6 bg-[var(--surface-elevated)] rounded-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={ASSETS.trophyGold}
              alt="All-India Live Mock Trophy"
              referrerPolicy="no-referrer"
              className="w-12 h-12 object-contain shrink-0 bg-[var(--surface)] p-1 border border-[var(--border)] rounded"
            />
            <div>
              <h1 className="text-lg font-bold text-[var(--text)]">
                Instant 5-Question Timed Mini-Mock (5 Mins)
              </h1>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Practice under live countdown pressure with instant score &amp; official solution review — no sign-up needed.
              </p>
            </div>
          </div>

          {!sprintActive ? (
            <button
              type="button"
              onClick={startSprint}
              className="px-4 py-2.5 text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] whitespace-nowrap shrink-0 transition-colors cursor-pointer rounded-md"
            >
              Start Live Mini-Mock
            </button>
          ) : (
            <div className="flex items-center gap-3 shrink-0">
              <span className="inline-flex items-center gap-1.5 text-sm font-mono-tabular font-semibold text-[var(--text)] px-3 py-1.5 bg-[var(--surface)] border border-[var(--border)] rounded-md">
                <MdSchedule className="w-4 h-4 text-[var(--accent)]" />
                {mins}:{secs}
              </span>
              {sprintSubmitted && (
                <button
                  type="button"
                  onClick={startSprint}
                  className="px-3.5 py-1.5 text-xs font-medium border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)] cursor-pointer rounded-md"
                >
                  Retake
                </button>
              )}
            </div>
          )}
        </div>

        {sprintActive && (
          <div className="mt-6 pt-5 border-t border-[var(--border)] space-y-6">
            {sprintSubmitted && (
              <div className="p-4 bg-[var(--success-soft)] border border-[var(--success-border)] flex flex-wrap items-center justify-between gap-3 rounded-md">
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--success)]">
                  <MdCheckCircle className="w-4 h-4" />
                  Mini-Mock Complete — Score:{' '}
                  <span className="font-mono-tabular">
                    {score} / {sprintQuestions.length}
                  </span>
                </div>
                <span className="text-xs font-medium text-[var(--success)] font-mono-tabular">
                  Accuracy: {Math.round((score / sprintQuestions.length) * 100)}%
                </span>
              </div>
            )}

            {sprintQuestions.map((q, qIdx) => (
              <div
                key={q.id}
                className="pb-5 border-b border-[var(--border)] last:border-none last:pb-0"
              >
                <p className="text-sm font-medium text-[var(--text)]">
                  <span className="font-mono-tabular text-[var(--text-muted)] mr-2">
                    Q{qIdx + 1}.
                  </span>
                  {q.question}
                </p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => {
                    const chosen = answers[q.id] === oIdx;
                    const isCorrect = q.correctIndex === oIdx;
                    let cls =
                      'border-[var(--border)] bg-[var(--bg)] hover:bg-[var(--surface)] text-[var(--text)]';
                    if (!sprintSubmitted && chosen) {
                      cls =
                        'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)] font-semibold';
                    } else if (sprintSubmitted && isCorrect) {
                      cls =
                        'border-[var(--success-border)] bg-[var(--success-soft)] text-[var(--success)] font-semibold';
                    } else if (sprintSubmitted && chosen && !isCorrect) {
                      cls =
                        'border-[var(--error-border)] bg-[var(--error-soft)] text-[var(--error)]';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={sprintSubmitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                        className={`text-left px-3.5 py-2.5 text-xs border transition-colors cursor-pointer disabled:cursor-default rounded-md ${cls}`}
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
                  <p className="mt-2.5 text-xs text-[var(--text-muted)] leading-relaxed">
                    <span className="font-semibold text-[var(--text)]">Solution: </span>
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
                  className="px-5 py-2.5 text-xs font-semibold bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] cursor-pointer rounded-md"
                >
                  Submit Mini-Mock
                </button>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Upcoming National Mock Calendar */}
      <section className="border border-[var(--border)] bg-[var(--surface-elevated)] overflow-hidden rounded-md">
        <div className="px-5 py-4 border-b border-[var(--border)]">
          <h2 className="text-base font-bold text-[var(--text)]">
            Upcoming Exam Mock Schedule &amp; PYQ Prep
          </h2>
          <p className="text-xs text-[var(--text-muted)] mt-0.5">
            Jump straight into subject PYQs for any upcoming national exam slot.
          </p>
        </div>
        <div className="divide-y divide-[var(--border)]">
          {upcomingMocks.map((mock) => (
            <div
              key={mock.id}
              className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[var(--surface)] transition-colors"
            >
              <div className="flex items-start gap-4">
                <img
                  src={ASSETS.trophyGold}
                  alt={mock.title}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 object-contain shrink-0 mt-0.5 bg-[var(--surface)] p-0.5 border border-[var(--border)] rounded"
                />
                <div>
                  <div className="text-xs text-[var(--text-muted)] font-mono-tabular">
                    {mock.inDaysText} · {mock.dateLabel} · {mock.exam}
                  </div>
                  <h3 className="text-sm font-semibold text-[var(--text)] mt-0.5">
                    {mock.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] mt-1 tabular-nums">
                    {mock.questionsCount} questions · {mock.durationMins} mins
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onPracticeExam(mock.exam)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-md"
              >
                Practice {mock.exam} PYQs
                <MdArrowForward className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
