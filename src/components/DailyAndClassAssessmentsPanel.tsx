import React, { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  GraduationCap,
  Plus,
  RotateCcw,
} from 'lucide-react';
import {
  ClassAssessmentRecord,
  formatGradeLevelLabel,
  GradeLevel,
  STUDENT_CLASS_OPTIONS,
  TestSubmissionRecord,
} from '../types/course';
import {
  getDailyAssessmentForGrade,
  getTodayDateKey,
} from '../data/classCurriculum';
import { AssessmentResultRecord } from '../data/achievementBadges';

interface DailyAndClassAssessmentsPanelProps {
  selectedGrade: GradeLevel;
  onChangeGrade: (grade: GradeLevel) => void;
  gradeOptions?: typeof STUDENT_CLASS_OPTIONS;
  showGradeSelector?: boolean;
  teacherAssessments: ClassAssessmentRecord[];
  assessmentResults: Record<string, AssessmentResultRecord>;
  studentSubmissions?: TestSubmissionRecord[];
  isTeacher: boolean;
  onSubmitAssessmentResult: (
    result: AssessmentResultRecord,
    frequency?: 'daily' | 'class' | 'module'
  ) => Promise<void>;
  onOpenCreateAssessment?: () => void;
}

export const DailyAndClassAssessmentsPanel: React.FC<
  DailyAndClassAssessmentsPanelProps
> = ({
  selectedGrade,
  onChangeGrade,
  gradeOptions = STUDENT_CLASS_OPTIONS,
  showGradeSelector = true,
  teacherAssessments,
  assessmentResults,
  studentSubmissions = [],
  isTeacher,
  onSubmitAssessmentResult,
  onOpenCreateAssessment,
}) => {
  const effectiveGrade: GradeLevel =
    selectedGrade === 'all' ? 'class-1' : selectedGrade;
  const todayKey = useMemo(() => getTodayDateKey(), []);

  const builtInDaily = useMemo(
    () => getDailyAssessmentForGrade(effectiveGrade, todayKey),
    [effectiveGrade, todayKey]
  );

  const visibleAssessments = useMemo(() => {
    const customMatching = teacherAssessments.filter((a) =>
      selectedGrade === 'all' ? true : a.gradeLevel === effectiveGrade
    );
    return [builtInDaily, ...customMatching];
  }, [builtInDaily, teacherAssessments, selectedGrade, effectiveGrade]);

  const [activeAssessmentId, setActiveAssessmentId] = useState<string>(
    builtInDaily.assessmentId
  );
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [retakingIds, setRetakingIds] = useState<Record<string, boolean>>({});
  const [submitting, setSubmitting] = useState(false);

  const activeAssessment =
    visibleAssessments.find((a) => a.assessmentId === activeAssessmentId) ||
    visibleAssessments[0];

  React.useEffect(() => {
    if (
      activeAssessment &&
      activeAssessment.assessmentId !== activeAssessmentId
    ) {
      setActiveAssessmentId(activeAssessment.assessmentId);
    }
  }, [activeAssessment, activeAssessmentId]);

  const existingResult = activeAssessment
    ? assessmentResults[activeAssessment.assessmentId]
    : undefined;
  const isRetaking = activeAssessment
    ? Boolean(retakingIds[activeAssessment.assessmentId])
    : false;
  const showResultView = Boolean(existingResult) && !isRetaking;

  const allAnswered = activeAssessment
    ? activeAssessment.questions.every(
        (q) => typeof answers[q.id] === 'number'
      )
    : false;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAssessment || !allAnswered) return;
    setSubmitting(true);
    try {
      let correct = 0;
      for (const q of activeAssessment.questions) {
        if (answers[q.id] === q.correctIndex) {
          correct += 1;
        }
      }
      const total = activeAssessment.questions.length;
      const scorePct = Math.round((correct / total) * 100);
      const passed = scorePct >= (activeAssessment.passingScorePct || 80);

      await onSubmitAssessmentResult(
        {
          courseId: activeAssessment.assessmentId,
          courseTitle: activeAssessment.title,
          score: correct,
          total,
          scorePct,
          passed,
          completedAt: new Date().toISOString(),
        },
        activeAssessment.frequency
      );

      setRetakingIds((prev) => ({
        ...prev,
        [activeAssessment.assessmentId]: false,
      }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="daily-class-assessments"
      aria-label="Class 1-10 Daily and Subject Assessments"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6 no-print"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800">
            <GraduationCap className="w-4 h-4" aria-hidden="true" />
            <span>{formatGradeLevelLabel(effectiveGrade)} · Daily Basis Assessments</span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
            Daily Practice &amp; {formatGradeLevelLabel(effectiveGrade)} Assessments
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            {showGradeSelector && gradeOptions.length > 0
              ? `Select your level (${gradeOptions.map((o) => o.shortLabel).join(', ')}) to take Today's Daily Basis Assessment or teacher-published tests.`
              : `Take Today's Daily Basis Assessment or teacher-published tests for ${formatGradeLevelLabel(effectiveGrade)}.`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {showGradeSelector && gradeOptions.length > 0 ? (
            <div className="flex items-center gap-2">
              <label
                htmlFor="daily-assess-grade-select"
                className="text-xs font-semibold text-slate-700 whitespace-nowrap"
              >
                {isTeacher ? 'Class / Level:' : 'Backup Level:'}
              </label>
              <select
                id="daily-assess-grade-select"
                value={effectiveGrade}
                onChange={(e) => {
                  const nextGrade = e.target.value as GradeLevel;
                  onChangeGrade(nextGrade);
                  setAnswers({});
                  setActiveAssessmentId(
                    getDailyAssessmentForGrade(nextGrade, todayKey).assessmentId
                  );
                }}
                className="px-3 py-2 text-xs font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                {gradeOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <span className="px-3 py-1.5 text-xs font-semibold text-sky-900 bg-sky-50 border border-sky-200 rounded-lg">
              {formatGradeLevelLabel(effectiveGrade)} Assessments
            </span>
          )}

          {isTeacher && onOpenCreateAssessment && (
            <button
              type="button"
              onClick={onOpenCreateAssessment}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer min-h-[36px]"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Class 1–10 Assessment</span>
            </button>
          )}
        </div>
      </div>

      {/* Assessment Selector Strip */}
      <div className="flex flex-wrap gap-2">
        {visibleAssessments.map((item) => {
          const isSelected = activeAssessment?.assessmentId === item.assessmentId;
          const res = assessmentResults[item.assessmentId];
          const sharedSub = studentSubmissions.find(
            (s) => s.testId === item.assessmentId && s.sharedWithStudent
          );
          return (
            <button
              key={item.assessmentId}
              type="button"
              onClick={() => {
                setActiveAssessmentId(item.assessmentId);
                setAnswers({});
              }}
              className={`px-3.5 py-2.5 rounded-lg border text-left transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-sky-50 border-sky-700 text-slate-900'
                  : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
              }`}
            >
              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <span className="font-semibold text-sky-800">
                  {item.frequency === 'daily'
                    ? 'Daily Test'
                    : item.frequency === 'module'
                    ? 'Module Test'
                    : 'Class Test'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{formatGradeLevelLabel(item.gradeLevel)}</span>
                {res && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span
                      className={`font-mono font-semibold ${
                        res.passed ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      {isTeacher
                        ? `${res.scorePct}%`
                        : sharedSub
                        ? `${sharedSub.scorePct}%`
                        : res.passed
                        ? 'Submitted · Pass'
                        : 'Submitted'}
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-900 mt-0.5">
                {item.title}
              </p>
            </button>
          );
        })}
      </div>

      {activeAssessment && (
        <div className="space-y-5 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-600">
            <div className="flex flex-wrap items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-sky-700" aria-hidden="true" />
              <span className="font-semibold text-slate-900">
                {activeAssessment.title}
              </span>
              <span aria-hidden="true">·</span>
              <span>{formatGradeLevelLabel(activeAssessment.gradeLevel)}</span>
              {activeAssessment.scheduledDate && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{activeAssessment.scheduledDate}</span>
                  </span>
                </>
              )}
            </div>
            <span className="font-mono text-slate-700 tabular-nums">
              {activeAssessment.questions.length} Questions · Pass{' '}
              {activeAssessment.passingScorePct}%+
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-600">
            {activeAssessment.description}
          </p>

          {showResultView && existingResult ? (
            (() => {
              const sharedSub = studentSubmissions.find(
                (s) =>
                  s.testId === activeAssessment.assessmentId &&
                  s.sharedWithStudent
              );
              return (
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
                      ? `Preview Score: ${existingResult.score}/${existingResult.total} (${existingResult.scorePct}%)`
                      : sharedSub
                      ? `Marks Shared by ${sharedSub.sharedBy || 'Teacher'}: ${sharedSub.score}/${sharedSub.total} (${sharedSub.scorePct}%)`
                      : 'Submitted — Marks Sent to Teacher'}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded ${
                      existingResult.passed
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {existingResult.passed
                      ? 'Passed!'
                      : `Aim for ${activeAssessment.passingScorePct}%+`}
                  </span>
                </div>
                {!isTeacher && !sharedSub && (
                  <p className="inline-flex items-center gap-1.5 text-xs text-slate-700">
                    <Clock className="w-3.5 h-3.5 text-sky-700 shrink-0" aria-hidden="true" />
                    <span>
                      Your exact marks have been sent to your Teacher and will appear here once shared.
                    </span>
                  </p>
                )}
                {!isTeacher && sharedSub?.teacherNote && (
                  <p className="text-xs text-slate-700">
                    Teacher Note: {sharedSub.teacherNote}
                  </p>
                )}
                <p className="text-xs text-slate-600">
                  {existingResult.passed
                    ? 'Great job! Your daily/class assessment progress is recorded.'
                    : 'Review the questions and try again to boost your score.'}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setRetakingIds((prev) => ({
                    ...prev,
                    [activeAssessment.assessmentId]: true,
                  }));
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg cursor-pointer shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Retake Test</span>
              </button>
            </div>
              );
            })()
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {activeAssessment.questions.map((q, qIdx) => (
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
                            name={`${activeAssessment.assessmentId}_${q.id}`}
                            checked={selected}
                            onChange={() =>
                              setAnswers((prev) => ({
                                ...prev,
                                [q.id]: optIdx,
                              }))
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
                  Answered {Object.keys(answers).length}/
                  {activeAssessment.questions.length}
                </span>
                <div className="flex items-center gap-2">
                  {isRetaking && (
                    <button
                      type="button"
                      onClick={() =>
                        setRetakingIds((prev) => ({
                          ...prev,
                          [activeAssessment.assessmentId]: false,
                        }))
                      }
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
                    {submitting ? 'Submitting...' : 'Submit Daily / Class Test'}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      )}
    </section>
  );
};
