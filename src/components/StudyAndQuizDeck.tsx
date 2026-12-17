import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Copy,
  Download,
  FileText,
  Loader2,
  Lock,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  CERTIFICATE_MIN_PASS_PCT,
  ClassAssessmentRecord,
  CourseLesson,
  CourseRecord,
  LectureLanguageMode,
  TestSubmissionRecord,
} from '../types/course';
import { generateAiNotesForLesson } from '../services/aiNotes';
import {
  buildModuleTestForLesson,
  getBestModulePassPct,
} from '../utils/moduleTestBuilder';
import {
  buildClass1To10LecturePackage,
  isClass1To10AnimatedLesson,
} from '../utils/class1To10LectureContent';

interface StudyAndQuizDeckProps {
  lesson: CourseLesson;
  course?: CourseRecord;
  isTeacher?: boolean;
  languageMode?: LectureLanguageMode;
  onChangeLanguageMode?: (lang: LectureLanguageMode) => void;
  onOpenQuickQuiz?: () => void;
  teacherAssessments?: ClassAssessmentRecord[];
  studentSubmissions?: TestSubmissionRecord[];
  onSavePersonalNotes: (notesText: string) => void;
  onToggleComplete: () => void;
  onSubmitModuleTest?: (
    lesson: CourseLesson,
    result: {
      testId: string;
      testTitle: string;
      score: number;
      total: number;
      scorePct: number;
      passed: boolean;
    }
  ) => Promise<void>;
}

export const StudyAndQuizDeck: React.FC<StudyAndQuizDeckProps> = ({
  lesson,
  course,
  isTeacher = false,
  languageMode = 'hi',
  onChangeLanguageMode,
  onOpenQuickQuiz,
  teacherAssessments = [],
  studentSubmissions = [],
  onSavePersonalNotes,
  onToggleComplete,
  onSubmitModuleTest,
}) => {
  const [draftNotes, setDraftNotes] = useState(lesson.personalNotes);
  const [copied, setCopied] = useState(false);
  const [generatingAi, setGeneratingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiSuccess, setAiSuccess] = useState(false);
  const [autoModeStatus, setAutoModeStatus] = useState(false);
  const autoAttemptedIdsRef = React.useRef<Set<string>>(new Set());

  const [testAnswers, setTestAnswers] = useState<Record<string, number>>({});
  const [isRetakingTest, setIsRetakingTest] = useState(false);
  const [submittingTest, setSubmittingTest] = useState(false);
  const [lastPreviewResult, setLastPreviewResult] = useState<{
    score: number;
    total: number;
    scorePct: number;
    passed: boolean;
  } | null>(null);

  useEffect(() => {
    setDraftNotes(lesson.personalNotes);
    setAiError(null);
    setAiSuccess(false);
    setTestAnswers({});
    setIsRetakingTest(false);
    setLastPreviewResult(null);
  }, [lesson.id, lesson.personalNotes]);

  const builtModuleTest = useMemo(
    () =>
      buildModuleTestForLesson(lesson, course, teacherAssessments, languageMode),
    [lesson, course, teacherAssessments, languageMode]
  );

  const moduleSubs = useMemo(
    () =>
      studentSubmissions.filter(
        (s) =>
          s.testType === 'module' &&
          (s.moduleId === lesson.id || s.testId === lesson.id)
      ),
    [studentSubmissions, lesson.id]
  );

  const latestSubmission = moduleSubs[0];
  const latestSharedSubmission = moduleSubs.find((s) => s.sharedWithStudent);
  const passStatus = useMemo(
    () => getBestModulePassPct(lesson, studentSubmissions),
    [lesson, studentSubmissions]
  );

  const hasSubmittedModuleTest = Boolean(
    latestSubmission ||
      typeof lesson.moduleTestPct === 'number' ||
      lesson.moduleTestPassed ||
      lastPreviewResult
  );

  const runAiNotesGeneration = React.useCallback(
    async (
      targetLesson: CourseLesson,
      existingDraft: string,
      isAuto: boolean
    ) => {
      setAiError(null);
      setAiSuccess(false);
      setAutoModeStatus(isAuto);
      setGeneratingAi(true);
      try {
        const aiNotes = await generateAiNotesForLesson(targetLesson);
        const merged = existingDraft.trim()
          ? `${existingDraft.trim()}\n\n---\n\n${aiNotes}`.slice(0, 10000)
          : aiNotes.slice(0, 10000);
        setDraftNotes(merged);
        onSavePersonalNotes(merged);
        setAiSuccess(true);
      } catch (err) {
        if (!isAuto) {
          setAiError(
            err instanceof Error
              ? err.message
              : 'Unable to watch video and generate AI notes right now.'
          );
        }
      } finally {
        setGeneratingAi(false);
      }
    },
    [onSavePersonalNotes]
  );

  useEffect(() => {
    const isTeacherUploadedCourseVideo = Boolean(lesson.isTeacherPublished);
    if (
      isTeacherUploadedCourseVideo &&
      !lesson.personalNotes.trim() &&
      !autoAttemptedIdsRef.current.has(lesson.id)
    ) {
      autoAttemptedIdsRef.current.add(lesson.id);
      void runAiNotesGeneration(lesson, '', true);
    }
  }, [lesson, runAiNotesGeneration]);

  const isClass1To10 = useMemo(
    () => isClass1To10AnimatedLesson(lesson, course),
    [lesson, course]
  );

  const lecturePackage = useMemo(
    () =>
      isClass1To10
        ? buildClass1To10LecturePackage(lesson, course, languageMode)
        : null,
    [isClass1To10, lesson, course, languageMode]
  );

  const isDirty = draftNotes !== lesson.personalNotes;
  const allTestAnswered = builtModuleTest.questions.every(
    (q) => typeof testAnswers[q.id] === 'number'
  );

  const handleCopyNotes = async () => {
    const content =
      draftNotes.trim() ||
      lecturePackage?.structuredNotesMarkdown ||
      lesson.topicContext;
    const text = content.startsWith('#') ? content : `# ${lesson.title}\n\n${content}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleDownloadNotes = () => {
    const content =
      draftNotes.trim() ||
      lecturePackage?.structuredNotesMarkdown ||
      `# ${lesson.title}\n\n${lesson.topicContext}`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${lesson.id}-study-notes.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleLoadCompleteNotesToEditor = () => {
    if (!lecturePackage) return;
    const text = lecturePackage.structuredNotesMarkdown.slice(0, 10000);
    setDraftNotes(text);
    onSavePersonalNotes(text);
  };

  const handleGenerateAiNotes = async () => {
    await runAiNotesGeneration(lesson, draftNotes, false);
  };

  const handleModuleTestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!allTestAnswered) return;
    setSubmittingTest(true);
    try {
      let correctCount = 0;
      for (const q of builtModuleTest.questions) {
        if (testAnswers[q.id] === q.correctIndex) {
          correctCount += 1;
        }
      }
      const total = builtModuleTest.questions.length;
      const scorePct = Math.round((correctCount / total) * 100);
      const passed =
        scorePct >=
        Math.max(CERTIFICATE_MIN_PASS_PCT, builtModuleTest.passingScorePct);

      setLastPreviewResult({
        score: correctCount,
        total,
        scorePct,
        passed,
      });

      if (onSubmitModuleTest) {
        await onSubmitModuleTest(lesson, {
          testId: builtModuleTest.testId,
          testTitle: builtModuleTest.title,
          score: correctCount,
          total,
          scorePct,
          passed,
        });
      }
      setIsRetakingTest(false);
    } finally {
      setSubmittingTest(false);
    }
  };

  const showTestResultSummary = hasSubmittedModuleTest && !isRetakingTest;

  return (
    <section
      id="study-deck"
      className="bg-white border border-slate-200 rounded-xl flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <BookOpen className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
          <span>Lecture Guide, Notes &amp; Module Test</span>
        </div>
        <button
          type="button"
          onClick={handleCopyNotes}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-md transition-colors cursor-pointer whitespace-nowrap"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copy Notes</span>
            </>
          )}
        </button>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6 space-y-6">
        {/* Curated Lecture Outline */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-base font-semibold text-slate-900">
              {lecturePackage?.isAdultScience
                ? languageMode === 'hi'
                  ? 'आज का आसान सवाल'
                  : 'Aaj ka Daily Life Sawaal'
                : 'Lecture Overview'}
            </h3>
            {lecturePackage?.isAdultScience && onChangeLanguageMode && (
              <div
                role="group"
                aria-label="Language switch for notes"
                className="inline-flex items-center rounded-lg border border-slate-300 bg-slate-100 p-0.5"
              >
                <button
                  type="button"
                  onClick={() => onChangeLanguageMode('hi')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    languageMode === 'hi'
                      ? 'bg-sky-700 text-white'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  हिंदी
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLanguageMode('hinglish')}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    languageMode === 'hinglish'
                      ? 'bg-sky-700 text-white'
                      : 'text-slate-700 hover:text-slate-900'
                  }`}
                >
                  Hinglish
                </button>
              </div>
            )}
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            {lecturePackage?.isAdultScience && lecturePackage.dailyQuestion
              ? lecturePackage.dailyQuestion
              : lesson.topicContext}
          </p>
        </div>

        {!lecturePackage?.isAdultScience && lesson.keyTopics.length > 0 && (
          <div className="pt-4 border-t border-slate-200 space-y-2.5">
            <h3 className="font-display text-base font-semibold text-slate-900">
              Key Topics Covered
            </h3>
            <ul className="space-y-2 list-disc pl-5 text-sm text-slate-700 leading-relaxed">
              {lesson.keyTopics.map((topic, idx) => (
                <li key={idx}>{topic}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Complete Structured Study Notes (Class 1–10 & Adult Simple Science) */}
        {lecturePackage && (
          <div className="pt-4 border-t border-slate-200 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <h3 className="font-display text-base font-semibold text-slate-900">
                  {lecturePackage.isAdultScience
                    ? languageMode === 'hi'
                      ? 'सरल अध्ययन नोट्स (हिंदी)'
                      : 'Simple Study Notes (Hinglish)'
                    : `Complete Module Study Notes (${lecturePackage.classLabel})`}
                </h3>
                <p className="text-xs text-slate-500">
                  {lecturePackage.isAdultScience
                    ? languageMode === 'hi'
                      ? 'घर का उदाहरण, आसान कहानी, अफवाह बनाम सच और दैनिक टिप'
                      : 'Ghar ka example, cartoon story, myth vs truth aur smart tip'
                    : 'Full formulas, solved classroom examples & revision checklist'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {onOpenQuickQuiz && (
                  <button
                    type="button"
                    onClick={onOpenQuickQuiz}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {lecturePackage.isAdultScience && languageMode === 'hi'
                        ? 'क्विक क्विज़'
                        : 'Quick Quiz'}
                    </span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleLoadCompleteNotesToEditor}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg cursor-pointer whitespace-nowrap"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Save to My Notes</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadNotes}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download (.txt)</span>
                </button>
              </div>
            </div>

            {lecturePackage.isAdultScience ? (
              <div className="space-y-3 bg-slate-50/70 border border-slate-200 rounded-xl p-4 text-xs sm:text-sm text-slate-800 max-h-[460px] overflow-y-auto">
                {lecturePackage.analogyText && (
                  <div className="bg-sky-50/80 border border-sky-200 rounded-lg p-3 space-y-1">
                    <p className="font-semibold text-sky-900 text-xs sm:text-sm">
                      {languageMode === 'hi'
                        ? '1. घर जैसा आसान उदाहरण'
                        : '1. Ghar Jaisa Aasan Example'}
                    </p>
                    <p className="text-slate-800 leading-relaxed">
                      {lecturePackage.analogyText}
                    </p>
                  </div>
                )}

                <div className="space-y-1.5">
                  <p className="font-semibold text-slate-900">
                    {languageMode === 'hi'
                      ? '2. 3 सबसे ज़रूरी बातें'
                      : '2. 3 Sabse Zaroori Baatein'}
                  </p>
                  <ul className="space-y-1.5 list-disc pl-5 text-slate-700 leading-relaxed">
                    {lecturePackage.formulasAndRules.map((rule, idx) => (
                      <li key={idx}>{rule}</li>
                    ))}
                  </ul>
                </div>

                {lecturePackage.workedExamples[0] && (
                  <div className="pt-3 border-t border-slate-200 space-y-1.5">
                    <p className="font-semibold text-slate-900">
                      {languageMode === 'hi'
                        ? '3. कदम-दर-कदम कहानी'
                        : '3. Step-by-Step Story'}
                    </p>
                    <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1.5 text-xs sm:text-sm text-slate-700">
                      {lecturePackage.workedExamples[0].steps.map((s, idx) => (
                        <p key={idx}>{s}</p>
                      ))}
                    </div>
                  </div>
                )}

                {lecturePackage.mythVsTruth && (
                  <div className="pt-3 border-t border-slate-200 space-y-1.5">
                    <p className="font-semibold text-slate-900">
                      {languageMode === 'hi'
                        ? '4. अफवाह बनाम सच'
                        : '4. Myth vs Truth (Afwah aur Sach)'}
                    </p>
                    <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1.5 text-xs sm:text-sm">
                      <p className="text-amber-900">{lecturePackage.mythVsTruth.myth}</p>
                      <p className="text-emerald-900 font-medium">
                        {lecturePackage.mythVsTruth.truth}
                      </p>
                    </div>
                  </div>
                )}

                {lecturePackage.everydayTip && (
                  <div className="bg-emerald-50/80 border border-emerald-200 rounded-lg p-3 space-y-1">
                    <p className="font-semibold text-emerald-900 text-xs sm:text-sm">
                      {languageMode === 'hi'
                        ? '5. आज से अपनाने वाली आसान टिप'
                        : '5. Aaj se Apnane Wali Smart Tip'}
                    </p>
                    <p className="text-emerald-950 leading-relaxed">
                      {lecturePackage.everydayTip}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3 bg-slate-50/70 border border-slate-200 rounded-xl p-4 text-xs sm:text-sm text-slate-800 max-h-96 overflow-y-auto">
                <div className="space-y-1.5">
                  <p className="font-semibold text-slate-900">
                    {lecturePackage.isHindiModule
                      ? '1. मुख्य सूत्र व व्याकरण नियम'
                      : '1. Essential Formulas & Core Rules'}
                  </p>
                  <ul className="space-y-1.5 list-disc pl-5 text-slate-700 leading-relaxed">
                    {lecturePackage.formulasAndRules.map((rule, idx) => (
                      <li key={idx}>{rule}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-200 space-y-2.5">
                  <p className="font-semibold text-slate-900">
                    {lecturePackage.isHindiModule
                      ? '2. हल किए गए कक्षा उदाहरण (Step-by-Step)'
                      : '2. Step-by-Step Solved Classroom Examples'}
                  </p>
                  {lecturePackage.workedExamples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-slate-200 rounded-lg p-3 space-y-1.5"
                    >
                      <p className="font-semibold text-sky-900 text-xs sm:text-sm">
                        {ex.title}
                      </p>
                      <ol className="list-decimal pl-4 space-y-1 text-xs text-slate-700">
                        {ex.steps.map((step, sIdx) => (
                          <li key={sIdx}>{step}</li>
                        ))}
                      </ol>
                      <p className="text-xs font-semibold text-emerald-800 pt-1">
                        {ex.answer}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-200 space-y-1.5">
                  <p className="font-semibold text-slate-900">
                    {lecturePackage.isHindiModule
                      ? '3. सामान्य गलतियाँ जिनसे बचना है'
                      : '3. Common Mistakes to Avoid'}
                  </p>
                  <ul className="space-y-1.5 list-disc pl-5 text-slate-700 leading-relaxed">
                    {lecturePackage.commonMistakes.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Personal Student Notes Editor + AI Video Notes */}
        <div className="pt-4 border-t border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="personal-study-notes"
              className="flex items-center gap-1.5 font-display text-base font-semibold text-slate-900"
            >
              <FileText className="w-4 h-4 text-slate-600" aria-hidden="true" />
              <span>Your Personal Study Notes</span>
            </label>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                disabled={generatingAi}
                onClick={handleGenerateAiNotes}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 disabled:bg-slate-100 disabled:text-slate-400 border border-sky-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                {generatingAi ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    <span>
                      {autoModeStatus
                        ? 'Auto-Watching Course Video...'
                        : 'Watching Video & Writing Notes...'}
                    </span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Generate AI Notes from Video</span>
                  </>
                )}
              </button>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {draftNotes.length}/10000
              </span>
            </div>
          </div>

          {aiError && (
            <div
              role="alert"
              className="flex items-start justify-between gap-3 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-900"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
                <span>{aiError}</span>
              </div>
              <button
                type="button"
                disabled={generatingAi}
                onClick={handleGenerateAiNotes}
                className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-red-800 bg-white hover:bg-red-100 border border-red-300 rounded-md cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Retry</span>
              </button>
            </div>
          )}

          {aiSuccess && (
            <div
              role="status"
              className="flex items-center gap-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-900"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" aria-hidden="true" />
              <span>
                {autoModeStatus
                  ? 'AI automatically watched this teacher-added video and wrote structured study notes below.'
                  : 'AI watched the video and saved structured study notes below.'}
              </span>
            </div>
          )}

          <textarea
            id="personal-study-notes"
            rows={7}
            maxLength={10000}
            value={draftNotes}
            onChange={(e) => setDraftNotes(e.target.value)}
            placeholder="Write your own notes or click 'Generate AI Notes from Video' to let AI watch the lecture and write notes here..."
            className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600 leading-relaxed"
          />

          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-slate-500">
              {isDirty
                ? 'Unsaved changes'
                : lesson.personalNotes.trim()
                ? 'Notes saved to your session'
                : 'Optional personal notes'}
            </span>
            <button
              type="button"
              disabled={!isDirty}
              onClick={() => onSavePersonalNotes(draftNotes)}
              className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer min-h-[36px]"
            >
              Save Notes
            </button>
          </div>
        </div>

        {/* Embedded Module Test (80%+ Required for Module Completion & Certificate) */}
        <div
          id="module-test-panel"
          className="pt-5 border-t border-slate-200 space-y-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800">
                <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                <span>
                  Module Test · Pass {builtModuleTest.passingScorePct}%+ Required
                </span>
              </div>
              <h3 className="font-display text-base font-semibold text-slate-900">
                {builtModuleTest.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {builtModuleTest.description}
              </p>
            </div>
            <span className="font-mono text-[11px] font-semibold px-2.5 py-1 bg-slate-100 text-slate-700 rounded-md tabular-nums shrink-0">
              {builtModuleTest.questions.length} Questions · {CERTIFICATE_MIN_PASS_PCT}%+ Pass
            </span>
          </div>

          {showTestResultSummary ? (
            <div className="space-y-3">
              {isTeacher && lastPreviewResult ? (
                <div
                  className={`p-4 rounded-xl border space-y-2 ${
                    lastPreviewResult.passed
                      ? 'bg-emerald-50/70 border-emerald-200'
                      : 'bg-amber-50/70 border-amber-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">
                      Preview Score: {lastPreviewResult.score}/{lastPreviewResult.total} (
                      {lastPreviewResult.scorePct}%)
                    </span>
                    <span
                      className={`text-xs font-semibold px-2 py-0.5 rounded ${
                        lastPreviewResult.passed
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {lastPreviewResult.passed ? 'Passed (80%+)' : 'Below 80%'}
                    </span>
                  </div>
                </div>
              ) : (
                <div
                  className={`p-4 rounded-xl border space-y-3 ${
                    passStatus.passed
                      ? 'bg-emerald-50/70 border-emerald-200'
                      : 'bg-amber-50/70 border-amber-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            passStatus.passed ? 'text-emerald-700' : 'text-amber-700'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-sm font-semibold text-slate-900">
                          {passStatus.passed
                            ? `Qualified (80%+ Passed) — Module Completed`
                            : `Below ${CERTIFICATE_MIN_PASS_PCT}% — Retake Required`}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {passStatus.passed
                          ? 'Your test answers have been sent to your Teacher. This module now counts toward your Course Certificate.'
                          : `Your attempt was sent to your Teacher, but you need at least ${CERTIFICATE_MIN_PASS_PCT}% to complete this module and unlock the Certificate.`}
                      </p>
                    </div>
                  </div>

                  {latestSharedSubmission ? (
                    <div className="p-3 bg-white border border-sky-200 rounded-lg space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-sky-900">
                          Marks Shared by {latestSharedSubmission.sharedBy || 'Teacher'}:
                        </span>
                        <span className="font-mono font-bold text-slate-900 tabular-nums">
                          {latestSharedSubmission.score}/{latestSharedSubmission.total} (
                          {latestSharedSubmission.scorePct}%)
                        </span>
                      </div>
                      {latestSharedSubmission.teacherNote && (
                        <p className="text-xs text-slate-600">
                          Teacher Note: {latestSharedSubmission.teacherNote}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 p-2.5 bg-white/80 border border-slate-200 rounded-lg text-xs text-slate-600">
                      <Clock className="w-3.5 h-3.5 text-sky-700 shrink-0" aria-hidden="true" />
                      <span>
                        Marks sent to Teacher · Exact score will appear here once your Teacher shares it.
                      </span>
                    </div>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setTestAnswers({});
                  setIsRetakingTest(true);
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Retake Module Test</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleModuleTestSubmit} className="space-y-3.5">
              {builtModuleTest.questions.map((q, qIdx) => (
                <fieldset
                  key={q.id}
                  className="p-3.5 border border-slate-200 rounded-xl space-y-2.5 bg-slate-50/50"
                >
                  <legend className="text-xs sm:text-sm font-semibold text-slate-900 px-1">
                    {qIdx + 1}. {q.prompt}
                  </legend>
                  <div className="space-y-1.5 pt-0.5">
                    {q.options.map((opt, optIdx) => {
                      const selected = testAnswers[q.id] === optIdx;
                      return (
                        <label
                          key={optIdx}
                          className={`flex items-start gap-2.5 p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                            selected
                              ? 'bg-sky-50 border-sky-600 text-slate-900 font-medium'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`modtest_${lesson.id}_${q.id}`}
                            checked={selected}
                            onChange={() =>
                              setTestAnswers((prev) => ({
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

              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="text-xs text-slate-500 font-mono tabular-nums">
                  Answered {Object.keys(testAnswers).length}/
                  {builtModuleTest.questions.length}
                </span>
                <div className="flex items-center gap-2">
                  {isRetakingTest && (
                    <button
                      type="button"
                      onClick={() => setIsRetakingTest(false)}
                      className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={!allTestAnswered || submittingTest}
                    className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer min-h-[40px]"
                  >
                    {submittingTest
                      ? 'Submitting to Teacher...'
                      : 'Submit Module Test'}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Module Completion Footer */}
        <div className="pt-4 border-t border-slate-200">
          {isTeacher ? (
            <button
              type="button"
              onClick={onToggleComplete}
              className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg transition-colors cursor-pointer min-h-[44px] ${
                lesson.completed
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                  : 'bg-sky-700 text-white hover:bg-sky-800'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>
                {lesson.completed
                  ? 'Completed (Preview) — Click to Mark Incomplete'
                  : 'Mark Module Completed (Teacher Preview)'}
              </span>
            </button>
          ) : (
            <div
              className={`w-full flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold rounded-lg border ${
                lesson.completed && passStatus.passed
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              {lesson.completed && passStatus.passed ? (
                <>
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Module Completed via 80%+ Test Pass</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4 shrink-0 text-slate-500" aria-hidden="true" />
                  <span>
                    Pass the Module Test above with {CERTIFICATE_MIN_PASS_PCT}%+ to complete this module
                  </span>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

