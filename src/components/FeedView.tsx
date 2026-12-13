import React from 'react';
import {
  ASSETS,
  OfficialNotice,
  UpcomingMock,
} from '../data/examData';
import { AdSlot } from './AdSlot';

interface FeedViewProps {
  upcomingMocks: UpcomingMock[];
  registeredMockIds: string[];
  onToggleRegisterMock: (mockId: string) => void;
  notices: OfficialNotice[];
  onOpenExamPractice: (examId: string) => void;
  onStartCrashCourse: () => void;
  onOpenMocks: () => void;
}

export const FeedView: React.FC<FeedViewProps> = ({
  upcomingMocks,
  registeredMockIds,
  onToggleRegisterMock,
  notices,
  onOpenExamPractice,
  onStartCrashCourse,
  onOpenMocks,
}) => {
  const topTwoMocks = upcomingMocks.slice(0, 2);

  return (
    <div className="max-w-[1140px] mx-auto px-4 sm:px-6 py-7">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10 items-start">
        {/* Left Main Column */}
        <main className="min-w-0">
          {/* Top 2 Upcoming Live Mock Rows */}
          <section
            aria-label="Upcoming All-India Mock Tests"
            className="divide-y divide-neutral-200 border-b border-neutral-200"
          >
            {topTwoMocks.map((mock) => {
              const isRegistered = registeredMockIds.includes(mock.id);
              return (
                <div
                  key={mock.id}
                  className="py-4 first:pt-1 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={ASSETS.trophyGold}
                      alt="All-India Mock Trophy"
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 object-contain shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs text-neutral-500 font-mono-tabular">
                        {mock.inDaysText} · {mock.dateLabel}
                      </p>
                      <p className="text-sm text-neutral-700 mt-0.5 truncate">
                        Join our next Live Mock{' '}
                        <button
                          type="button"
                          onClick={onOpenMocks}
                          className="text-[#0A84FF] hover:underline font-medium cursor-pointer"
                        >
                          {mock.title}
                        </button>
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleRegisterMock(mock.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isRegistered
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'bg-neutral-50 border-neutral-200 text-neutral-700 hover:bg-neutral-100'
                    }`}
                  >
                    {isRegistered ? 'Registered' : 'Notify Me'}
                  </button>
                </div>
              );
            })}
          </section>

          {/* Google AdSense Leaderboard Space */}
          <div className="my-5">
            <AdSlot variant="leaderboard" slotId="1111111111" dismissible />
          </div>

          {/* Official Government Exams & Direct PYQ Directory (No Discussions) */}
          <section aria-label="Government Exam Preparation Tracks">
            <div className="pb-3 border-b border-neutral-200 flex items-center justify-between">
              <h2 className="text-sm font-bold text-neutral-900">
                Indian Government Exams — Syllabus &amp; PYQ Tracks
              </h2>
              <button
                type="button"
                onClick={onStartCrashCourse}
                className="text-xs font-medium text-[#0A84FF] hover:underline cursor-pointer"
              >
                View All Exam Cards →
              </button>
            </div>

            {notices.length === 0 ? (
              <div className="py-12 text-center border-b border-neutral-200">
                <p className="text-sm font-medium text-neutral-800">
                  No government exams match your search
                </p>
                <p className="text-xs text-neutral-500 mt-1">
                  Try searching for UPSC, SSC, IBPS, Railways, or State PCS.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-neutral-200">
                {notices.map((item, idx) => (
                  <React.Fragment key={item.id}>
                    <div className="py-5 flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4 min-w-0">
                        <img
                          src={ASSETS.officialEmblem}
                          alt={item.examLabel}
                          referrerPolicy="no-referrer"
                          className="w-9 h-9 rounded-full object-cover border border-neutral-200 shrink-0 mt-0.5"
                        />
                        <div className="min-w-0">
                          <div className="text-xs text-neutral-500">
                            {item.examLabel} · {item.windowLabel}
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenExamPractice(item.examId)}
                            className="mt-0.5 text-sm font-semibold text-[#0A84FF] hover:underline text-left cursor-pointer"
                          >
                            {item.title}
                          </button>
                          <p className="mt-1.5 text-[13.5px] leading-relaxed text-neutral-600">
                            {item.summary}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenExamPractice(item.examId)}
                        className="px-3 py-1.5 text-xs font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200 rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer mt-1"
                      >
                        Practice
                      </button>
                    </div>

                    {idx === 2 && (
                      <div className="py-3">
                        <AdSlot variant="infeed" slotId="3333333333" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}
          </section>
        </main>

        {/* Right Sidebar Column */}
        <aside className="space-y-6">
          {/* Google AdSense 300x250 Display Ad Unit */}
          <AdSlot variant="rectangle" slotId="2222222222" />

          {/* Promo Banner: GS & Aptitude Crash Practice */}
          <div className="relative overflow-hidden rounded-lg aspect-[16/8.8]">
            <img
              src={ASSETS.promoCrashCourse}
              alt="UPSC and SSC GS Crash Course"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/85 via-blue-900/55 to-transparent" />
            <div className="relative h-full p-4 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-white leading-snug max-w-[210px]">
                  UPSC &amp; SSC GS Crash Practice:
                </h3>
                <p className="text-xs text-blue-100 mt-0.5">
                  Polity, Economy &amp; Core PYQs
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={onStartCrashCourse}
                  className="px-3.5 py-1.5 text-xs font-semibold text-indigo-700 bg-white hover:bg-blue-50 rounded shadow-sm transition-colors whitespace-nowrap cursor-pointer"
                >
                  Start Learning
                </button>
              </div>
            </div>
          </div>

          {/* Card: All-India Live Mock */}
          <div className="pt-2 pb-5 border-b border-neutral-200 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-neutral-800">
                All-India Live Mock
              </h3>
              <p className="text-xs text-neutral-500 mt-1.5 leading-relaxed">
                Compete nationwide and check your AIR.
              </p>
              <button
                type="button"
                onClick={onOpenMocks}
                className="mt-3 px-3.5 py-1.5 text-xs font-medium text-neutral-700 bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 rounded transition-colors whitespace-nowrap cursor-pointer"
              >
                Join Mock Test
              </button>
            </div>
            <img
              src={ASSETS.trophyGold}
              alt="All-India Live Mock Trophy"
              referrerPolicy="no-referrer"
              className="w-24 h-24 object-contain shrink-0"
            />
          </div>

          {/* Secondary Google AdSense Responsive Unit */}
          <AdSlot variant="infeed" slotId="4444444444" />
        </aside>
      </div>
    </div>
  );
};
