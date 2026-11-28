import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { CourseLesson } from '../types/course';
import { generateAiNotesForLesson } from '../services/aiNotes';

interface StudyAndQuizDeckProps {
  lesson: CourseLesson;
  onSavePersonalNotes: (notesText: string) => void;
  onToggleComplete: () => void;
}

export const StudyAndQuizDeck: React.FC<StudyAndQuizDeckProps> = ({
  lesson,
  onSavePersonalNotes,
  onToggleComplete,
}) => {
  const [draftNotes, setDraftNotes] = useState(lesson.personalNotes);
  const [copied, setCopied] = useState(false);
  const [generatingAi, setGeneratingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiSuccess, setAiSuccess] = useState(false);
  const [autoModeStatus, setAutoModeStatus] = useState(false);
  const autoAttemptedIdsRef = React.useRef<Set<string>>(new Set());

  useEffect(() => {
    setDraftNotes(lesson.personalNotes);
    setAiError(null);
    setAiSuccess(false);
  }, [lesson.id, lesson.personalNotes]);

  const runAiNotesGeneration = React.useCallback(
    async (targetLesson: CourseLesson, existingDraft: string, isAuto: boolean) => {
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
        setAiError(
          err instanceof Error
            ? err.message
            : 'Unable to watch video and generate AI notes right now.'
        );
      } finally {
        setGeneratingAi(false);
      }
    },
    [onSavePersonalNotes]
  );

  useEffect(() => {
    const isTeacherUploadedCourseVideo =
      Boolean(lesson.isTeacherPublished) ||
      (lesson.courseId && lesson.courseId !== 'default-systems-track');
    if (
      isTeacherUploadedCourseVideo &&
      !lesson.personalNotes.trim() &&
      !autoAttemptedIdsRef.current.has(lesson.id)
    ) {
      autoAttemptedIdsRef.current.add(lesson.id);
      void runAiNotesGeneration(lesson, '', true);
    }
  }, [lesson, runAiNotesGeneration]);

  const isDirty = draftNotes !== lesson.personalNotes;

  const handleCopyNotes = async () => {
    const content = draftNotes.trim() || lesson.topicContext;
    const text = `# ${lesson.title}\n\n${content}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleGenerateAiNotes = async () => {
    await runAiNotesGeneration(lesson, draftNotes, false);
  };

  return (
    <section
      id="study-deck"
      className="bg-white border border-slate-200 rounded-xl flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <BookOpen className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
          <span>Lecture Guide &amp; Personal Notes</span>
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
          <h3 className="font-display text-base font-semibold text-slate-900">
            Lecture Overview
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            {lesson.topicContext}
          </p>
        </div>

        {lesson.keyTopics.length > 0 && (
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
              className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-900"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
              <span>{aiError}</span>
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
            rows={9}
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

        {/* Module Completion Action */}
        <div className="pt-4 border-t border-slate-200">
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
                ? 'Completed — Click to Mark Incomplete'
                : 'Mark This Module as Completed'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
