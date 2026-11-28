import React, { useState } from 'react';
import {
  AlertCircle,
  Calendar,
  ClipboardCheck,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  AssessmentFrequency,
  AssessmentQuestionItem,
  CERTIFICATE_MIN_PASS_PCT,
  CourseLesson,
  CourseRecord,
  GRADE_LEVEL_OPTIONS,
  GradeLevel,
} from '../types/course';
import { getTodayDateKey } from '../data/classCurriculum';

interface CreateAssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  courses: CourseRecord[];
  lessons?: CourseLesson[];
  onCreateAssessment: (data: {
    title: string;
    description: string;
    gradeLevel: GradeLevel;
    frequency: AssessmentFrequency;
    scheduledDate?: string;
    courseId?: string;
    moduleId?: string;
    passingScorePct: number;
    questions: AssessmentQuestionItem[];
  }) => Promise<void>;
}

function createBlankQuestion(idx: number): AssessmentQuestionItem {
  return {
    id: `q_${Date.now()}_${idx}`,
    prompt: '',
    options: ['', '', '', ''],
    correctIndex: 0,
  };
}

export const CreateAssessmentModal: React.FC<CreateAssessmentModalProps> = ({
  isOpen,
  onClose,
  courses,
  lessons = [],
  onCreateAssessment,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [gradeLevel, setGradeLevel] = useState<GradeLevel>('class-1');
  const [frequency, setFrequency] = useState<AssessmentFrequency>('daily');
  const [scheduledDate, setScheduledDate] = useState(getTodayDateKey);
  const [courseId, setCourseId] = useState('');
  const [moduleId, setModuleId] = useState('');
  const [passingScorePct, setPassingScorePct] = useState(
    String(CERTIFICATE_MIN_PASS_PCT)
  );
  const [questions, setQuestions] = useState<AssessmentQuestionItem[]>([
    createBlankQuestion(1),
  ]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const filteredModules = courseId
    ? lessons.filter((l) => l.courseId === courseId)
    : lessons;

  const updateQuestionPrompt = (idx: number, value: string) => {
    setQuestions((prev) =>
      prev.map((q, i) => (i === idx ? { ...q, prompt: value } : q))
    );
  };

  const updateQuestionOption = (
    qIdx: number,
    optIdx: number,
    value: string
  ) => {
    setQuestions((prev) =>
      prev.map((q, i) =>
        i === qIdx
          ? {
              ...q,
              options: q.options.map((opt, oi) => (oi === optIdx ? value : opt)),
            }
          : q
      )
    );
  };

  const updateQuestionCorrect = (qIdx: number, correctIndex: number) => {
    setQuestions((prev) =>
      prev.map((q, i) => (i === qIdx ? { ...q, correctIndex } : q))
    );
  };

  const handleAddQuestion = () => {
    if (questions.length >= 20) return;
    setQuestions((prev) => [...prev, createBlankQuestion(prev.length + 1)]);
  };

  const handleRemoveQuestion = (idx: number) => {
    if (questions.length <= 1) return;
    setQuestions((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim()) {
      setError('Please enter an assessment title.');
      return;
    }

    const parsedPass = Math.trunc(Number(passingScorePct));
    if (Number.isNaN(parsedPass) || parsedPass < 1 || parsedPass > 100) {
      setError('Passing percentage must be between 1 and 100.');
      return;
    }
    if (frequency === 'module' && parsedPass < CERTIFICATE_MIN_PASS_PCT) {
      setError(
        `Module Tests required for the Course Certificate must require at least ${CERTIFICATE_MIN_PASS_PCT}% to pass.`
      );
      return;
    }

    for (let i = 0; i < questions.length; i += 1) {
      const q = questions[i];
      if (!q.prompt.trim()) {
        setError(`Question ${i + 1} needs a prompt.`);
        return;
      }
      if (q.options.some((o) => !o.trim())) {
        setError(`All 4 answer options in Question ${i + 1} must be filled.`);
        return;
      }
    }

    setSubmitting(true);
    try {
      await onCreateAssessment({
        title: title.trim(),
        description:
          description.trim() ||
          'Practice assessment published by your course teacher.',
        gradeLevel,
        frequency,
        scheduledDate: frequency === 'daily' ? scheduledDate.trim() : undefined,
        courseId: courseId || undefined,
        moduleId: frequency === 'module' && moduleId ? moduleId : undefined,
        passingScorePct: parsedPass,
        questions,
      });
      setTitle('');
      setDescription('');
      setGradeLevel('class-1');
      setFrequency('daily');
      setScheduledDate(getTodayDateKey());
      setCourseId('');
      setModuleId('');
      setPassingScorePct(String(CERTIFICATE_MIN_PASS_PCT));
      setQuestions([createBlankQuestion(1)]);
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to publish assessment right now.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-assessment-title"
    >
      <div className="w-full max-w-3xl bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden my-6">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <ClipboardCheck className="w-5 h-5 text-sky-700" aria-hidden="true" />
            <h2
              id="create-assessment-title"
              className="font-display text-lg font-semibold text-slate-900"
            >
              Add Class 1–10 / Backup / Module Assessment
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg transition-colors cursor-pointer"
            aria-label="Close assessment dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 space-y-5 max-h-[82vh] overflow-y-auto"
        >
          {error && (
            <div className="flex items-start gap-2.5 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="assess-title-input"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Assessment Title
              </label>
              <input
                id="assess-title-input"
                type="text"
                maxLength={200}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Class 5 Chapter 1 Module Test"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>

            <div>
              <label
                htmlFor="assess-grade-select"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Target Class (Class 1–10 / Backup)
              </label>
              <select
                id="assess-grade-select"
                value={gradeLevel}
                onChange={(e) => setGradeLevel(e.target.value as GradeLevel)}
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                {GRADE_LEVEL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="assess-freq-select"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Assessment Type
              </label>
              <select
                id="assess-freq-select"
                value={frequency}
                onChange={(e) => {
                  const nextFreq = e.target.value as AssessmentFrequency;
                  setFrequency(nextFreq);
                  if (
                    nextFreq === 'module' &&
                    Number(passingScorePct) < CERTIFICATE_MIN_PASS_PCT
                  ) {
                    setPassingScorePct(String(CERTIFICATE_MIN_PASS_PCT));
                  }
                }}
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                <option value="daily">Daily Basis Assessment</option>
                <option value="class">Class / Subject Test</option>
                <option value="module">
                  Module Test (80%+ Required for Certificate)
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="assess-date-input"
                className="flex items-center gap-1.5 text-sm font-medium text-slate-800 mb-1.5"
              >
                <Calendar className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                <span>Date (for Daily Test)</span>
              </label>
              <input
                id="assess-date-input"
                type="date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                disabled={frequency !== 'daily'}
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white disabled:bg-slate-100 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>

            <div>
              <label
                htmlFor="assess-pass-input"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Passing Score (%)
              </label>
              <input
                id="assess-pass-input"
                type="number"
                min={frequency === 'module' ? CERTIFICATE_MIN_PASS_PCT : 1}
                max={100}
                value={passingScorePct}
                onChange={(e) => setPassingScorePct(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="assess-course-select"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Linked Course (Optional)
              </label>
              <select
                id="assess-course-select"
                value={courseId}
                onChange={(e) => {
                  setCourseId(e.target.value);
                  setModuleId('');
                }}
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                <option value="">All Courses in Selected Class</option>
                {courses.map((c) => (
                  <option key={c.courseId} value={c.courseId}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            {frequency === 'module' ? (
              <div>
                <label
                  htmlFor="assess-module-select"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Target Module (Optional — Embedded in Classroom)
                </label>
                <select
                  id="assess-module-select"
                  value={moduleId}
                  onChange={(e) => setModuleId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                >
                  <option value="">
                    All Modules in Linked Course
                  </option>
                  {filteredModules.map((m) => (
                    <option key={m.id} value={m.id}>
                      Module {String(m.order).padStart(2, '0')} · {m.title}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label
                  htmlFor="assess-desc-input"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Instructions / Syllabus Note
                </label>
                <input
                  id="assess-desc-input"
                  type="text"
                  maxLength={1000}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Topics covered in this assessment..."
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
              </div>
            )}
          </div>

          {frequency === 'module' && (
            <div>
              <label
                htmlFor="assess-desc-input-mod"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Instructions / Syllabus Note
              </label>
              <input
                id="assess-desc-input-mod"
                type="text"
                maxLength={1000}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Topics covered in this module test (80%+ pass required for Certificate)..."
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>
          )}

          {/* Questions Builder */}
          <div className="space-y-4 pt-2 border-t border-slate-200">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Questions ({questions.length}/20)
                </h3>
                <p className="text-xs text-slate-500">
                  Add multiple-choice questions and select the correct answer option.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddQuestion}
                disabled={questions.length >= 20}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 rounded-lg cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Question</span>
              </button>
            </div>

            <div className="space-y-4">
              {questions.map((q, qIdx) => (
                <div
                  key={q.id}
                  className="p-4 border border-slate-200 rounded-xl bg-slate-50/70 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-mono font-semibold text-slate-700">
                      Question {qIdx + 1}
                    </span>
                    {questions.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveQuestion(qIdx)}
                        className="inline-flex items-center gap-1 text-xs text-red-700 hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>

                  <input
                    type="text"
                    maxLength={400}
                    value={q.prompt}
                    onChange={(e) => updateQuestionPrompt(qIdx, e.target.value)}
                    placeholder="Enter question text..."
                    className="w-full px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => (
                      <div
                        key={optIdx}
                        className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5"
                      >
                        <input
                          type="radio"
                          name={`correct_${q.id}`}
                          checked={q.correctIndex === optIdx}
                          onChange={() => updateQuestionCorrect(qIdx, optIdx)}
                          title="Mark as correct option"
                          aria-label={`Mark option ${optIdx + 1} as correct`}
                          className="accent-emerald-700 cursor-pointer"
                        />
                        <input
                          type="text"
                          maxLength={200}
                          value={opt}
                          onChange={(e) =>
                            updateQuestionOption(qIdx, optIdx, e.target.value)
                          }
                          placeholder={`Option ${String.fromCharCode(65 + optIdx)}`}
                          className="flex-1 text-xs sm:text-sm text-slate-900 focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 rounded-lg transition-colors cursor-pointer min-h-[40px]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-400 rounded-lg transition-colors cursor-pointer min-h-[40px]"
            >
              {submitting ? 'Publishing Assessment...' : 'Publish Assessment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
