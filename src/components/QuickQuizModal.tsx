import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import {
  CourseLesson,
  CourseRecord,
  LectureLanguageMode,
} from '../types/course';
import {
  buildAdultQuickQuizForLesson,
  getAdultScienceMetaByLessonId,
} from '../data/adultScienceCourses';
import { buildBackupQuickQuizForLesson } from '../data/backupCoursesAndScience';
import { buildModuleTestForLesson } from '../utils/moduleTestBuilder';

interface QuickQuizItem {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface QuickQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  lesson: CourseLesson;
  course?: CourseRecord;
  languageMode: LectureLanguageMode;
  onChangeLanguageMode?: (lang: LectureLanguageMode) => void;
  onProceedToModuleTest: () => void;
}

export const QuickQuizModal: React.FC<QuickQuizModalProps> = ({
  isOpen,
  onClose,
  lesson,
  course,
  languageMode,
  onChangeLanguageMode,
  onProceedToModuleTest,
}) => {
  const adultMeta = useMemo(
    () => getAdultScienceMetaByLessonId(lesson.id),
    [lesson.id]
  );

  const questions: QuickQuizItem[] = useMemo(() => {
    const adultQuiz = buildAdultQuickQuizForLesson(lesson.id, languageMode);
    if (adultQuiz.length > 0) return adultQuiz;

    const backupQuiz = buildBackupQuickQuizForLesson(lesson.id);
    if (backupQuiz.length > 0) return backupQuiz;

    const fallbackTest = buildModuleTestForLesson(lesson, course, [], languageMode);
    return fallbackTest.questions.slice(0, 3).map((q) => ({
      id: `qq-${q.id}`,
      prompt: q.prompt,
      options: q.options,
      correctIndex: q.correctIndex,
      explanation: `Correct answer: ${q.options[q.correctIndex]}`,
    }));
  }, [lesson, course, languageMode]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedByQ, setSelectedByQ] = useState<Record<string, number>>({});
  const [showSummary, setShowSummary] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(0);
      setSelectedByQ({});
      setShowSummary(false);
    }
  }, [isOpen, lesson.id]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen || questions.length === 0) return null;

  const isHi = Boolean(adultMeta) && languageMode === 'hi';
  const currentQ = questions[currentIndex] || questions[0];
  const selectedOpt = selectedByQ[currentQ.id];
  const hasAnswered = typeof selectedOpt === 'number';
  const isCorrect = hasAnswered && selectedOpt === currentQ.correctIndex;

  const totalCorrect = questions.reduce(
    (sum, q) => sum + (selectedByQ[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedByQ((prev) => ({
      ...prev,
      [currentQ.id]: idx,
    }));
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedByQ({});
    setShowSummary(false);
  };

  const headerTitle = adultMeta
    ? adultMeta.title[languageMode]
    : lesson.title;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-quiz-title"
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-xl w-full p-5 sm:p-7 shadow-xl space-y-5 my-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-200">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-sky-800">
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isHi
                  ? 'मज़ेदार क्विक क्विज़ (तुरंत समझ जाँचें)'
                  : adultMeta
                  ? 'Fun Quick Quiz (Turant Check Karein)'
                  : 'Quick Concept Check Quiz'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-slate-600">
                {showSummary
                  ? `${totalCorrect}/${questions.length}`
                  : `${currentIndex + 1}/${questions.length}`}
              </span>
            </div>
            <h2
              id="quick-quiz-title"
              className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug"
            >
              {headerTitle}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {adultMeta && onChangeLanguageMode && (
              <div
                role="group"
                aria-label="Language switch"
                className="inline-flex rounded-lg border border-slate-300 bg-slate-100 p-0.5"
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

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Quick Quiz"
              className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Quiz Body or Summary */}
        {showSummary ? (
          <div className="space-y-5 py-2">
            <div className="p-5 rounded-xl border border-emerald-200 bg-emerald-50/70 space-y-2 text-center">
              <CheckCircle2
                className="w-10 h-10 text-emerald-700 mx-auto"
                aria-hidden="true"
              />
              <h3 className="font-display text-xl font-bold text-slate-900">
                {isHi
                  ? `शाबाश! आपका स्कोर: ${totalCorrect}/${questions.length}`
                  : adultMeta
                  ? `Shabaash! Aapka Score: ${totalCorrect}/${questions.length}`
                  : `Quick Quiz Complete: ${totalCorrect}/${questions.length}`}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-md mx-auto">
                {isHi
                  ? 'बहुत बढ़िया! अब आप नीचे दिए गए 80%+ मॉड्यूल टेस्ट को आसानी से पास कर सकते हैं।'
                  : adultMeta
                  ? 'Bahut badhiya! Ab aap neeche diya gaya 80%+ Module Test aasaani se pass kar sakte hain.'
                  : 'Great job! You are ready to complete the Module Test for your certificate.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg cursor-pointer whitespace-nowrap shrink-0 min-h-[42px]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{isHi ? 'फिर से खेलें' : 'Try Again'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onProceedToModuleTest();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg cursor-pointer whitespace-nowrap shrink-0 min-h-[42px]"
              >
                <span>
                  {isHi
                    ? 'मॉड्यूल टेस्ट (80%+) पर जाएं'
                    : adultMeta
                    ? 'Module Test (80%+) par Jaayein'
                    : 'Continue to Module Test'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-start gap-2">
                <HelpCircle
                  className="w-5 h-5 text-sky-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                  {currentQ.prompt}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {currentQ.options.map((opt, idx) => {
                const isChosen = selectedOpt === idx;
                const isAnswer = idx === currentQ.correctIndex;
                let styleClass =
                  'bg-white border-slate-300 hover:border-sky-600 hover:bg-sky-50/50 text-slate-800';

                if (hasAnswered) {
                  if (isAnswer) {
                    styleClass =
                      'bg-emerald-50 border-emerald-600 text-emerald-950 font-semibold';
                  } else if (isChosen) {
                    styleClass =
                      'bg-amber-50 border-amber-500 text-amber-950 font-medium';
                  } else {
                    styleClass =
                      'bg-slate-50 border-slate-200 text-slate-500 opacity-75';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={hasAnswered}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${styleClass}`}
                  >
                    <span>{opt}</span>
                    {hasAnswered && isAnswer && (
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-700 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    {hasAnswered && isChosen && !isAnswer && (
                      <XCircle
                        className="w-4 h-4 text-amber-700 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <div
                role="status"
                className={`p-3.5 rounded-xl border text-xs sm:text-sm leading-relaxed space-y-1 ${
                  isCorrect
                    ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50/80 border-amber-200 text-amber-950'
                }`}
              >
                <p className="font-bold">
                  {isCorrect
                    ? isHi
                      ? 'सही जवाब!'
                      : adultMeta
                      ? 'Bilkul Sahi Jawaab!'
                      : 'Correct!'
                    : isHi
                    ? 'कोई बात नहीं — सही बात समझें:'
                    : adultMeta
                    ? 'Koi baat nahi — Sahi baat samjhein:'
                    : 'Good try — here is why:'}
                </p>
                <p>{currentQ.explanation}</p>
              </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-200">
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {currentIndex + 1} / {questions.length}
              </span>

              <button
                type="button"
                disabled={!hasAnswered}
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
              >
                <span>
                  {currentIndex + 1 < questions.length
                    ? isHi
                      ? 'अगला सवाल'
                      : adultMeta
                      ? 'Agla Sawaal'
                      : 'Next Question'
                    : isHi
                    ? 'रिज़ल्ट देखें'
                    : adultMeta
                    ? 'Result Dekhein'
                    : 'View Result'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
