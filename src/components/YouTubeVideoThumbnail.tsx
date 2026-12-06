import React, { useMemo, useState } from 'react';
import { CheckCircle2, Lock, Play } from 'lucide-react';
import {
  CourseLesson,
  CourseRecord,
  LectureLanguageMode,
  SOLE_TEACHER_NAME,
} from '../types/course';
import { getAdultScienceMetaByLessonId } from '../data/adultScienceCourses';
import { getBackupModuleMetaByLessonId } from '../data/backupCoursesAndScience';
import {
  buildClass1To10LecturePackage,
  LectureSubjectKind,
} from '../utils/class1To10LectureContent';

interface YouTubeVideoThumbnailProps {
  lesson: CourseLesson;
  course?: CourseRecord;
  languageMode?: LectureLanguageMode;
  channelName?: string;
  size?: 'sm' | 'md';
  isActive?: boolean;
  isLocked?: boolean;
  watchedPercent?: number;
  className?: string;
}

interface PaletteTheme {
  bgFrom: string;
  bgTo: string;
  accent: string;
  badgeBg: string;
  badgeText: string;
  tag: string;
}

function getSubjectPalette(
  subjectKind: LectureSubjectKind,
  isAdultScience?: boolean,
  isHindiModule?: boolean
): PaletteTheme {
  if (isAdultScience) {
    return {
      bgFrom: '#1e1b4b',
      bgTo: '#7c2d12',
      accent: '#fbbf24',
      badgeBg: '#dc2626',
      badgeText: '#ffffff',
      tag: 'SIMPLE SCIENCE',
    };
  }
  if (isHindiModule || subjectKind === 'hindi') {
    return {
      bgFrom: '#450a0a',
      bgTo: '#9a3412',
      accent: '#fde047',
      badgeBg: '#dc2626',
      badgeText: '#ffffff',
      tag: 'HINDI STORY',
    };
  }
  switch (subjectKind) {
    case 'maths':
      return {
        bgFrom: '#0f172a',
        bgTo: '#1d4ed8',
        accent: '#38bdf8',
        badgeBg: '#0284c7',
        badgeText: '#ffffff',
        tag: 'MATHS VISUAL',
      };
    case 'science':
      return {
        bgFrom: '#052e16',
        bgTo: '#0f766e',
        accent: '#34d399',
        badgeBg: '#059669',
        badgeText: '#ffffff',
        tag: 'SCIENCE LAB',
      };
    case 'cs':
      return {
        bgFrom: '#1e1b4b',
        bgTo: '#4c1d95',
        accent: '#a78bfa',
        badgeBg: '#7c3aed',
        badgeText: '#ffffff',
        tag: 'CODE & TECH',
      };
    case 'social':
      return {
        bgFrom: '#27272a',
        bgTo: '#854d0e',
        accent: '#facc15',
        badgeBg: '#ca8a04',
        badgeText: '#ffffff',
        tag: 'WORLD & HISTORY',
      };
    case 'english':
    default:
      return {
        bgFrom: '#0c4a6e',
        bgTo: '#1e3a8a',
        accent: '#7dd3fc',
        badgeBg: '#0369a1',
        badgeText: '#ffffff',
        tag: 'ENGLISH STORY',
      };
  }
}

function renderSceneVectorArt(
  subjectKind: LectureSubjectKind,
  isAdultScience: boolean,
  accent: string
) {
  if (isAdultScience) {
    return (
      <svg
        viewBox="0 0 120 90"
        className="w-full h-full opacity-90"
        aria-hidden="true"
      >
        <circle cx="60" cy="45" r="34" fill={accent} fillOpacity="0.16" />
        <circle cx="60" cy="45" r="24" stroke={accent} strokeWidth="2.5" fill="none" />
        <path
          d="M42 46 C42 35, 55 31, 60 40 C65 31, 78 35, 78 46 C78 58, 60 68, 60 68 C60 68, 42 58, 42 46 Z"
          fill="#ef4444"
          stroke="#fee2e2"
          strokeWidth="2"
        />
        <circle cx="24" cy="24" r="6" fill="#38bdf8" fillOpacity="0.85" />
        <circle cx="96" cy="24" r="5" fill="#4ade80" fillOpacity="0.85" />
        <path d="M22 68 L36 68 L41 60 L47 75 L53 68 L98 68" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  switch (subjectKind) {
    case 'maths':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-full opacity-90" aria-hidden="true">
          <polygon points="34,68 58,20 82,68" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="2.5" />
          <circle cx="84" cy="36" r="16" fill="#facc15" fillOpacity="0.2" stroke="#facc15" strokeWidth="2.5" />
          <path d="M18 72 Q60 12 104 68" stroke="#f472b6" strokeWidth="2.5" fill="none" strokeDasharray="4 3" />
          <text x="20" y="34" fill="#ffffff" fontSize="14" fontWeight="700" fontFamily="monospace">
            π = 3.14
          </text>
        </svg>
      );
    case 'science':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-full opacity-90" aria-hidden="true">
          <ellipse cx="60" cy="45" rx="34" ry="13" transform="rotate(28 60 45)" stroke={accent} strokeWidth="2.2" fill="none" />
          <ellipse cx="60" cy="45" rx="34" ry="13" transform="rotate(-28 60 45)" stroke="#38bdf8" strokeWidth="2.2" fill="none" />
          <circle cx="60" cy="45" r="8" fill="#facc15" />
          <circle cx="88" cy="31" r="4" fill="#38bdf8" />
          <circle cx="32" cy="58" r="4" fill={accent} />
        </svg>
      );
    case 'cs':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-full opacity-90" aria-hidden="true">
          <rect x="26" y="20" width="68" height="46" rx="10" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="2.5" />
          <circle cx="46" cy="42" r="5.5" fill="#34d399" />
          <circle cx="74" cy="42" r="5.5" fill="#34d399" />
          <path d="M46 55 Q60 62 74 55" stroke="#ffffff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <text x="14" y="80" fill="#fde047" fontSize="13" fontWeight="700" fontFamily="monospace">
            {'{ 01 }'}
          </text>
        </svg>
      );
    case 'social':
      return (
        <svg viewBox="0 0 120 90" className="w-full h-full opacity-90" aria-hidden="true">
          <circle cx="60" cy="45" r="27" fill="#0284c7" fillOpacity="0.55" stroke={accent} strokeWidth="2.5" />
          <path d="M44 35 Q58 28 67 42 Q76 48 64 59 Q51 64 44 50 Z" fill="#4ade80" fillOpacity="0.8" />
          <ellipse cx="60" cy="45" rx="36" ry="10" stroke="#fde047" strokeWidth="1.8" fill="none" />
        </svg>
      );
    case 'hindi':
    case 'english':
    default:
      return (
        <svg viewBox="0 0 120 90" className="w-full h-full opacity-90" aria-hidden="true">
          <rect x="24" y="20" width="34" height="48" rx="4" fill={accent} fillOpacity="0.24" stroke={accent} strokeWidth="2.2" />
          <rect x="62" y="20" width="34" height="48" rx="4" fill="#ffffff" fillOpacity="0.14" stroke="#ffffff" strokeWidth="2" />
          <line x1="31" y1="34" x2="50" y2="34" stroke="#ffffff" strokeWidth="2" />
          <line x1="31" y1="43" x2="48" y2="43" stroke="#ffffff" strokeWidth="2" />
          <line x1="69" y1="34" x2="88" y2="34" stroke={accent} strokeWidth="2" />
          <line x1="69" y1="43" x2="86" y2="43" stroke={accent} strokeWidth="2" />
          <polygon points="84,14 88,22 97,22 90,28 92,36 84,31 76,36 78,28 71,22 80,22" fill="#facc15" />
        </svg>
      );
  }
}

export const YouTubeVideoThumbnail: React.FC<YouTubeVideoThumbnailProps> = ({
  lesson,
  course,
  languageMode = 'hi',
  channelName = SOLE_TEACHER_NAME,
  size = 'md',
  isActive = false,
  isLocked = false,
  watchedPercent = 0,
  className = '',
}) => {
  const [ytImageError, setYtImageError] = useState(false);

  const meta = useMemo(() => {
    const adultMeta = getAdultScienceMetaByLessonId(lesson.id);
    const backupMeta = getBackupModuleMetaByLessonId(lesson.id);
    const pkg = buildClass1To10LecturePackage(lesson, course, languageMode);
    const displayTitle = adultMeta
      ? adultMeta.title[languageMode]
      : backupMeta
      ? backupMeta.title
      : lesson.title;
    const palette = getSubjectPalette(
      pkg.subjectKind,
      Boolean(pkg.isAdultScience),
      pkg.isHindiModule
    );
    const durationText =
      lesson.sourceType === 'builtin' ? pkg.durationFormatted : lesson.durationLabel || '12:00';
    return {
      displayTitle,
      palette,
      pkg,
      durationText,
      isAdult: Boolean(pkg.isAdultScience),
    };
  }, [lesson, course, languageMode]);

  const progressBarPct = lesson.completed
    ? 100
    : Math.min(100, Math.max(0, watchedPercent));

  const externalThumbUrl =
    lesson.sourceType === 'external_stream' && lesson.mediaKey && !ytImageError
      ? `https://i.ytimg.com/vi/${lesson.mediaKey}/hqdefault.jpg`
      : lesson.posterUrl || null;

  const isCompact = size === 'sm';

  return (
    <div
      className={`relative aspect-video w-full overflow-hidden rounded-lg bg-slate-950 select-none group ${
        isActive ? 'ring-2 ring-red-600' : ''
      } ${className}`}
    >
      {externalThumbUrl ? (
        <img
          src={externalThumbUrl}
          alt={meta.displayTitle}
          onError={() => setYtImageError(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div
          className="w-full h-full relative flex items-center justify-between overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${meta.palette.bgFrom} 0%, #090d16 55%, ${meta.palette.bgTo} 100%)`,
          }}
        >
          {/* Studio spotlight glow */}
          <div
            aria-hidden="true"
            className="absolute -right-6 -top-8 w-36 h-36 rounded-full blur-2xl opacity-35 pointer-events-none"
            style={{ backgroundColor: meta.palette.accent }}
          />
          <div
            aria-hidden="true"
            className="absolute -left-8 -bottom-8 w-28 h-28 rounded-full blur-2xl opacity-25 pointer-events-none"
            style={{ backgroundColor: '#ef4444' }}
          />

          {/* Left Creator Hook Text */}
          <div
            className={`relative z-10 flex flex-col justify-between h-full ${
              isCompact ? 'p-2 w-[62%]' : 'p-3.5 sm:p-4 w-[62%]'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <span
                className={`inline-block font-mono font-bold uppercase tracking-wider rounded ${
                  isCompact ? 'text-[8px] px-1 py-0.5' : 'text-[10px] px-1.5 py-0.5'
                }`}
                style={{
                  backgroundColor: meta.palette.badgeBg,
                  color: meta.palette.badgeText,
                }}
              >
                EP {String(lesson.order).padStart(2, '0')}
              </span>
              {!isCompact && (
                <span className="text-[10px] font-mono font-semibold text-white/80 tracking-wide truncate">
                  {meta.palette.tag}
                </span>
              )}
            </div>

            <p
              className={`font-display font-extrabold text-white leading-tight drop-shadow-sm ${
                isCompact ? 'text-[10px] line-clamp-2' : 'text-sm sm:text-base line-clamp-2'
              }`}
            >
              {meta.displayTitle}
            </p>

            {!isCompact && (
              <div className="flex items-center gap-1.5 text-[10px] text-slate-200/90 font-medium truncate">
                <span className="w-4 h-4 rounded-full bg-red-600 text-white font-bold flex items-center justify-center text-[8px] shrink-0">
                  {(channelName || 'G').charAt(0).toUpperCase()}
                </span>
                <span className="truncate">{channelName}</span>
              </div>
            )}
          </div>

          {/* Right Animated Topic Graphic */}
          <div
            className={`relative z-10 h-full flex items-center justify-center ${
              isCompact ? 'w-[38%] pr-1' : 'w-[38%] pr-2.5'
            }`}
          >
            {renderSceneVectorArt(
              meta.pkg.subjectKind,
              meta.isAdult,
              meta.palette.accent
            )}
          </div>
        </div>
      )}

      {/* Top-left Active Playing or Completed Badge */}
      {isActive && (
        <div
          className={`absolute top-1.5 left-1.5 z-20 flex items-center gap-1 rounded bg-red-600 text-white font-mono font-bold uppercase tracking-wider shadow ${
            isCompact ? 'text-[8px] px-1.5 py-0.5' : 'text-[10px] px-2 py-0.5'
          }`}
        >
          <span>Playing</span>
        </div>
      )}

      {!isActive && lesson.completed && (
        <div
          className={`absolute top-1.5 left-1.5 z-20 flex items-center gap-1 rounded bg-emerald-600/95 text-white font-mono font-semibold shadow ${
            isCompact ? 'text-[8px] px-1 py-0.5' : 'text-[10px] px-1.5 py-0.5'
          }`}
        >
          <CheckCircle2 className={isCompact ? 'w-2.5 h-2.5' : 'w-3 h-3'} aria-hidden="true" />
          {!isCompact && <span>Watched</span>}
        </div>
      )}

      {/* Bottom-Right Duration Stamp (YouTube style) */}
      <div
        className={`absolute bottom-1.5 right-1.5 z-20 rounded bg-black/85 text-white font-mono font-semibold tabular-nums ${
          isCompact ? 'text-[9px] px-1 py-0.5' : 'text-[11px] px-1.5 py-0.5'
        }`}
      >
        {meta.durationText}
      </div>

      {/* Hover Play / Lock Center Icon */}
      <div
        className={`absolute inset-0 z-10 flex items-center justify-center transition-opacity ${
          isLocked
            ? 'bg-slate-950/60 opacity-100'
            : 'bg-black/25 opacity-0 group-hover:opacity-100'
        }`}
      >
        <div
          className={`rounded-full flex items-center justify-center shadow-lg ${
            isLocked
              ? 'bg-amber-600 text-white'
              : 'bg-red-600 text-white'
          } ${isCompact ? 'w-7 h-7' : 'w-11 h-11'}`}
        >
          {isLocked ? (
            <Lock className={isCompact ? 'w-3.5 h-3.5' : 'w-5 h-5'} aria-hidden="true" />
          ) : (
            <Play className={`${isCompact ? 'w-3.5 h-3.5' : 'w-5 h-5'} fill-current ml-0.5`} aria-hidden="true" />
          )}
        </div>
      </div>

      {/* Bottom Red YouTube Progress Line */}
      {progressBarPct > 0 && (
        <div className="absolute inset-x-0 bottom-0 h-1 bg-white/25 z-20">
          <div
            className="h-full bg-red-600"
            style={{ width: `${progressBarPct}%` }}
          />
        </div>
      )}
    </div>
  );
};
