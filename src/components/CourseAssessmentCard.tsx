import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Clock, RotateCcw, Sparkles } from 'lucide-react';
import {
  CourseLesson,
  CourseRecord,
  DEFAULT_COURSE_ID,
  TestSubmissionRecord,
} from '../types/course';
import {
  AssessmentResultRecord,
  evaluateUserBadges,
} from '../data/achievementBadges';

interface AssessmentQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
}

const DEFAULT_SYSTEMS_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'sys-1',
    prompt:
      'In a distributed web systems architecture, which component distributes incoming client HTTPS requests across healthy application instances?',
    options: [
      'Load Balancer',
      'Analytics Warehouse',
      'Local Browser Cache',
      'Separator Membrane',
    ],
    correctIndex: 0,
  },
  {
    id: 'sys-2',
    prompt:
      'Why is a Redis cache layer placed between application microservices and the primary database?',
    options: [
      'To replace HTTPS encryption completely',
      'To serve frequent reads with low latency using TTL caching',
      'To store raw video files inside browser cookies',
      'To prevent API gateways from authenticating users',
    ],
    correctIndex: 1,
  },
  {
    id: 'sys-3',
    prompt:
      'Which responsibility typically belongs to the API Gateway in a microservice backend?',
    options: [
      'Electrochemical ion transport',
      'Authentication, rate limiting, and request routing',
      'Replacing database primary keys with CSS',
      'Running hardware battery discharge cycles',
    ],
    correctIndex: 1,
  },
  {
    id: 'sys-4',
    prompt:
      'During the discharge cycle of a Lithium-Ion battery cell, which way do Li+ ions travel inside the electrolyte?',
    options: [
      'From the graphite anode through the separator toward the LiCoO2 cathode',
      'From the external 3.7V load directly into the copper foil',
      'Out of the cell through the API gateway',
      'From the LiCoO2 cathode permanently out of the battery',
    ],
    correctIndex: 0,
  },
  {
    id: 'sys-5',
    prompt:
      'What separates the anode and cathode inside a Lithium-Ion cell to allow Li+ ion transport while preventing an internal short circuit?',
    options: [
      'A replicated SQL database cluster',
      'A porous polymer separator soaked with electrolyte',
      'An external 4.2V charger',
      'A DNS round-robin router',
    ],
    correctIndex: 1,
  },
];

function buildQuestionsForCourse(
  course: CourseRecord,
  lessons: CourseLesson[]
): AssessmentQuestion[] {
  if (course.courseId === DEFAULT_COURSE_ID) {
    return DEFAULT_SYSTEMS_QUESTIONS;
  }

  const firstTitle = lessons[0]?.title || course.title;
  const secondTitle = lessons[1]?.title || `${course.track} Foundations`;
  const thirdTitle = lessons[2]?.title || `${course.title} Practical Review`;

  return [
    {
      id: 'crs-1',
      prompt: `Which subject track does "${course.title}" belong to?`,
      options: [
        course.track,
        'Unrelated Archive Track',
        'Offline Hardware Drivers Only',
        'Deprecated Legacy Track',
      ],
      correctIndex: 0,
    },
    {
      id: 'crs-2',
      prompt: `What is the recommended learning workflow for "${firstTitle}" in Gyana Pulse?`,
      options: [
        'Skip all lectures without reviewing notes',
        'Watch the lecture video, review/save study notes, and pass the Module Test with 80%+',
        'Delete the course module immediately',
        'Disable browser audio and close the classroom',
      ],
      correctIndex: 1,
    },
    {
      id: 'crs-3',
      prompt: `How can you quickly generate structured academic study notes while watching "${secondTitle}"?`,
      options: [
        'Click "Generate AI Notes from Video" inside the Personal Study Notes panel',
        'Print an empty page before opening the video',
        'Remove the course from your profile',
        'Sign out before saving any notes',
      ],
      correctIndex: 0,
    },
    {
      id: 'crs-4',
      prompt: `When studying "${thirdTitle}", where are your personal notes saved so you can revisit them across sessions?`,
      options: [
        'They are automatically discarded every 5 seconds',
        'Saved in your Personal Study Notes (and synced to your signed-in cloud account)',
        'Only stored inside video subtitles',
        'Sent to public external websites',
      ],
      correctIndex: 1,
    },
    {
      id: 'crs-5',
      prompt:
        'What minimum assessment score unlocks the Honor Scholar Achievement Badge on your profile?',
      options: ['20%', '50%', '80% or higher', '10%'],
      correctIndex: 2,
    },
  ];
}

interface CourseAssessmentCardProps {
  course: CourseRecord;
  lessons: CourseLesson[];
  allLessons?: CourseLesson[];
  existingResult?: AssessmentResultRecord;
  allResults: Record<string, AssessmentResultRecord>;
  courses: CourseRecord[];
  studentSubmissions?: TestSubmissionRecord[];
  isTeacher?: boolean;
  getCourseStats: (courseId: string) => { total: number; completed: number };
  onSubmitAssessment: (result: AssessmentResultRecord) => Promise<void>;
  onOpenProfileBadges: () => void;
}

export const CourseAssessmentCard: React.FC<CourseAssessmentCardProps> = ({
  course,
  lessons,
  allLessons = [],
  existingResult,
  allResults,
  courses,
  studentSubmissions = [],
  isTeacher = false,
  getCourseStats,
  onSubmitAssessment,
  onOpenProfileBadges,
}) => {
  const questions = useMemo(
    () => buildQuestionsForCourse(course, lessons),
    [course, lessons]
  );

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isRetaking, setIsRetaking] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  React.useEffect(() => {
    setAnswers({});
    setIsRetaking(false);
  }, [course.courseId]);

  const showResultView = Boolean(existingResult) && !isRetaking;
  const allAnswered = questions.every((q) => typeof answers[q.id] === 'number');

  const latestSharedSubmission = useMemo(
    () =>
      studentSubmissions.find(
        (s) =>
          s.testType === 'course' &&
          s.testId === course.courseId &&
          s.sharedWithStudent
      ),
    [studentSubmissions, course.courseId]
  );

  const badgeSummary = useMemo(
    () => evaluateUserBadges(allResults, courses, getCourseStats, allLessons),
    [allResults, courses, getCourseStats, allLessons]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!allAnswered) return;
    setSubmitting(true);
    try {
      let correctCount = 0;
      for (const q of questions) {
        if (answers[q.id] === q.correctIndex) {
          correctCount += 1;
        }
      }
      const total = questions.length;
      const scorePct = Math.round((correctCount / total) * 100);
      const result: AssessmentResultRecord = {
        courseId: course.courseId,
        courseTitle: course.title,
        score: correctCount,
        total,
        scorePct,
        passed: scorePct >= 80,
        completedAt: new Date().toISOString(),
      };
      await onSubmitAssessment(result);
      setIsRetaking(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-label="Course Achievement Assessment"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6 no-print"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>High-Score Achievement Assessment</span>
          </div>
          <h2 className="font-display text-xl font-semibold text-slate-900">
            {course.title} — Mastery Assessment
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Pass with 80%+ to unlock Achievement Badges on your profile (90%+ for Mastery, 100% for Distinction).
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenProfileBadges}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg cursor-pointer shrink-0"
        >
          <Award className="w-4 h-4" aria-hidden="true" />
          <span>
            View Badges ({badgeSummary.unlockedCount}/{badgeSummary.totalCount})
          </span>
        </button>
      </div>

      {showResultView && existingResult ? (
        <div className="space-y-5">
          <div
            className={`p-5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              existingResult.passed
                ? 'bg-emerald-50/70 border-emerald-200'
                : 'bg-amber-50/70 border-amber-200'
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <CheckCircle2
                  className={`w-5 h-5 ${
                    existingResult.passed ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                  aria-hidden="true"
                />
                <span className="font-display text-lg font-bold text-slate-900">
                  {isTeacher
                    ? `Score: ${existingResult.score}/${existingResult.total} (${existingResult.scorePct}%)`
                    : latestSharedSubmission
                    ? `Marks Shared by ${latestSharedSubmission.sharedBy || 'Teacher'}: ${latestSharedSubmission.score}/${latestSharedSubmission.total} (${latestSharedSubmission.scorePct}%)`
                    : 'Submitted — Marks Sent to Teacher'}
                </span>
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded ${
                    existingResult.passed
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {existingResult.passed ? 'Passed · 80%+ Qualified' : 'Needs 80%+ to Pass'}
                </span>
              </div>
              {!isTeacher && !latestSharedSubmission && (
                <p className="inline-flex items-center gap-1.5 text-xs text-slate-700">
                  <Clock className="w-3.5 h-3.5 text-sky-700 shrink-0" aria-hidden="true" />
                  <span>
                    Exact marks are sent directly to your Teacher and will appear here once shared with you.
                  </span>
                </p>
              )}
              {!isTeacher && latestSharedSubmission?.teacherNote && (
                <p className="text-xs text-slate-700">
                  Teacher Note: {latestSharedSubmission.teacherNote}
                </p>
              )}
              <p className="text-xs text-slate-600">
                {existingResult.passed
                  ? 'Congratulations! Your Achievement Badges have been updated in your profile.'
                  : 'Retake the assessment and aim for 80%+ (4/5 or 5/5) to unlock your Achievement Badges.'}
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setIsRetaking(true);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Retake Assessment</span>
              </button>
              <button
                type="button"
                onClick={onOpenProfileBadges}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg cursor-pointer"
              >
                <Award className="w-3.5 h-3.5" aria-hidden="true" />
                <span>See Badges in Profile</span>
              </button>
            </div>
          </div>

          {/* Unlocked Badges Preview */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {badgeSummary.badges.map((badge) => (
              <div
                key={badge.id}
                className={`border rounded-xl p-3 text-center space-y-2 ${
                  badge.unlocked
                    ? 'bg-white border-sky-200'
                    : 'bg-slate-50 border-slate-200 opacity-60 grayscale'
                }`}
              >
                <img
                  src={badge.imageUrl}
                  alt={badge.title}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 mx-auto rounded-lg object-contain bg-white"
                />
                <p className="text-xs font-semibold text-slate-900">
                  {badge.title}
                </p>
                <p className="text-[11px] text-slate-500">
                  {badge.unlocked ? 'Unlocked' : 'Locked'}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {questions.map((q, qIdx) => (
            <fieldset
              key={q.id}
              className="p-4 border border-slate-200 rounded-xl space-y-3 bg-slate-50/50"
            >
              <legend className="text-sm font-semibold text-slate-900 px-1">
                {qIdx + 1}. {q.prompt}
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {q.options.map((opt, optIdx) => {
                  const selected = answers[q.id] === optIdx;
                  return (
                    <label
                      key={optIdx}
                      className={`flex items-start gap-2.5 p-3 rounded-lg border text-xs sm:text-sm cursor-pointer transition-colors ${
                        selected
                          ? 'bg-sky-50 border-sky-600 text-slate-900 font-medium'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name={q.id}
                        checked={selected}
                        onChange={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className="mt-0.5 accent-sky-700"
                      />
                      <span>{opt}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <div className="flex items-center justify-between gap-3 pt-2">
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              Answered {Object.keys(answers).length}/{questions.length}
            </span>
            <div className="flex items-center gap-2">
              {isRetaking && (
                <button
                  type="button"
                  onClick={() => setIsRetaking(false)}
                  className="px-3.5 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Cancel
                </button>
              )}
              <button
                type="submit"
                disabled={!allAnswered || submitting}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-lg cursor-pointer"
              >
                {submitting ? 'Grading Assessment...' : 'Submit Assessment'}
              </button>
            </div>
          </div>
        </form>
      )}
    </section>
  );
};
