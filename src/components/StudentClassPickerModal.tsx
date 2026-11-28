import React, { useEffect, useState } from 'react';
import { BookOpen, GraduationCap, LogIn, RotateCcw, X } from 'lucide-react';
import {
  BACKUP_LEVEL_OPTIONS,
  CLASS_ONLY_OPTIONS,
  formatGradeLevelLabel,
  GradeLevel,
  LearningGoal,
} from '../types/course';

interface StudentClassPickerModalProps {
  isOpen: boolean;
  mode: 'signup' | 'onboarding';
  studentName?: string;
  initialGrade?: GradeLevel;
  initialGoal?: LearningGoal;
  busy?: boolean;
  onClose?: () => void;
  onConfirmClass: (
    gradeLevel: GradeLevel,
    learningGoal: LearningGoal
  ) => void | Promise<void>;
  onDirectSignIn?: () => void;
}

const isBackupLevel = (g: GradeLevel) =>
  g === 'fresher' || g === 'intermediate' || g === 'professional';

const isSchoolClass = (g: GradeLevel) => g.startsWith('class-');

export const StudentClassPickerModal: React.FC<
  StudentClassPickerModalProps
> = ({
  isOpen,
  mode,
  studentName,
  initialGrade = 'class-10',
  initialGoal = 'studying_in_class',
  busy = false,
  onClose,
  onConfirmClass,
  onDirectSignIn,
}) => {
  const [selectedGoal, setSelectedGoal] = useState<LearningGoal>(initialGoal);
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(() => {
    if (initialGoal === 'backup') {
      return isBackupLevel(initialGrade) ? initialGrade : 'fresher';
    }
    return isSchoolClass(initialGrade) ? initialGrade : 'class-10';
  });

  useEffect(() => {
    if (isOpen) {
      setSelectedGoal(initialGoal);
      if (initialGoal === 'backup') {
        setSelectedGrade(isBackupLevel(initialGrade) ? initialGrade : 'fresher');
      } else {
        setSelectedGrade(isSchoolClass(initialGrade) ? initialGrade : 'class-10');
      }
    }
  }, [isOpen, initialGrade, initialGoal]);

  useEffect(() => {
    if (!isOpen || mode !== 'signup' || !onClose) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !busy) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, mode, busy, onClose]);

  if (!isOpen) return null;

  const handleSelectGoal = (nextGoal: LearningGoal) => {
    setSelectedGoal(nextGoal);
    if (nextGoal === 'backup') {
      if (!isBackupLevel(selectedGrade)) {
        setSelectedGrade('fresher');
      }
    } else if (!isSchoolClass(selectedGrade)) {
      setSelectedGrade('class-10');
    }
  };

  const levelOptions =
    selectedGoal === 'backup' ? BACKUP_LEVEL_OPTIONS : CLASS_ONLY_OPTIONS;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-class-picker-title"
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-xl space-y-5 my-auto">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>
                {mode === 'signup'
                  ? 'Student Sign Up · Gyana Pulse'
                  : 'Complete Your Student Profile'}
              </span>
            </div>
            <h2
              id="student-class-picker-title"
              className="font-display text-xl sm:text-2xl font-bold text-slate-900"
            >
              {mode === 'onboarding' && studentName
                ? `Welcome, ${studentName}! How would you like to learn?`
                : 'Studying in Class or Learn Backup?'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {selectedGoal === 'backup'
                ? 'Choose your experience level (Fresher, Intermediate, or Professional) for backup learning.'
                : 'Choose whether you are studying in Class 1–10 or want to learn backup.'}
            </p>
          </div>

          {mode === 'signup' && onClose && (
            <button
              type="button"
              disabled={busy}
              onClick={onClose}
              aria-label="Close sign-up dialog"
              className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Step 1: Studying in Class vs Learn Backup */}
        <fieldset className="space-y-2">
          <legend className="text-xs font-semibold text-slate-700">
            1. Are you studying in class or do you want to learn backup?
          </legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={busy}
              aria-pressed={selectedGoal === 'studying_in_class'}
              onClick={() => handleSelectGoal('studying_in_class')}
              className={`p-3 rounded-xl border text-left transition-colors cursor-pointer space-y-1 ${
                selectedGoal === 'studying_in_class'
                  ? 'bg-sky-50 border-sky-700 text-slate-900'
                  : 'bg-white border-slate-300 hover:border-sky-600 text-slate-700'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-900">
                <BookOpen
                  className={`w-4 h-4 ${
                    selectedGoal === 'studying_in_class'
                      ? 'text-sky-700'
                      : 'text-slate-500'
                  }`}
                  aria-hidden="true"
                />
                <span>Studying in Class</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Class 1–10 full syllabus, live classes &amp; daily assessments.
              </p>
            </button>

            <button
              type="button"
              disabled={busy}
              aria-pressed={selectedGoal === 'backup'}
              onClick={() => handleSelectGoal('backup')}
              className={`p-3 rounded-xl border text-left transition-colors cursor-pointer space-y-1 ${
                selectedGoal === 'backup'
                  ? 'bg-sky-50 border-sky-700 text-slate-900'
                  : 'bg-white border-slate-300 hover:border-sky-600 text-slate-700'
              }`}
            >
              <div className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-900">
                <RotateCcw
                  className={`w-4 h-4 ${
                    selectedGoal === 'backup' ? 'text-sky-700' : 'text-slate-500'
                  }`}
                  aria-hidden="true"
                />
                <span>I Want to Learn Backup</span>
              </div>
              <p className="text-[11px] text-slate-600 leading-snug">
                Choose Fresher, Intermediate, or Professional level.
              </p>
            </button>
          </div>
        </fieldset>

        {/* Step 2: Dynamic Options (Class 1-10 OR Fresher / Intermediate / Professional) */}
        <fieldset className="space-y-2.5">
          <legend className="text-xs font-semibold text-slate-700">
            {selectedGoal === 'backup'
              ? '2. Select Your Backup Level'
              : '2. Which class are you studying in?'}
          </legend>
          <div
            className={`grid gap-2 ${
              selectedGoal === 'backup'
                ? 'grid-cols-1 sm:grid-cols-3'
                : 'grid-cols-3 sm:grid-cols-4'
            }`}
          >
            {levelOptions.map((opt) => {
              const isSelected = selectedGrade === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  disabled={busy}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedGrade(opt.value)}
                  className={`px-3 py-2.5 text-xs sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-sky-700 text-white border-sky-700'
                      : 'bg-white text-slate-800 border-slate-300 hover:border-sky-600 hover:bg-sky-50/60'
                  }`}
                >
                  {opt.shortLabel}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="pt-2 space-y-3 border-t border-slate-200">
          <button
            type="button"
            disabled={busy}
            onClick={() => onConfirmClass(selectedGrade, selectedGoal)}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-400 rounded-lg transition-colors cursor-pointer min-h-[44px]"
          >
            {mode === 'signup' && <LogIn className="w-4 h-4" aria-hidden="true" />}
            <span>
              {busy
                ? 'Connecting...'
                : mode === 'signup'
                ? `Continue with Google (${formatGradeLevelLabel(selectedGrade)} · ${
                    selectedGoal === 'backup' ? 'Backup' : 'In Class'
                  })`
                : `Save ${formatGradeLevelLabel(selectedGrade)} & Enter Classroom`}
            </span>
          </button>

          {mode === 'signup' && onDirectSignIn && (
            <div className="text-center">
              <button
                type="button"
                disabled={busy}
                onClick={onDirectSignIn}
                className="text-xs font-medium text-slate-600 hover:text-sky-800 hover:underline cursor-pointer"
              >
                Already registered or Teacher? Sign in directly with Google
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
