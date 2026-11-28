import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  BookPlus,
  Film,
  Link2,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { extractExternalMediaKey } from '../services/courseSync';
import {
  CurrencyCode,
  GRADE_LEVEL_OPTIONS,
  GradeLevel,
  VideoCutSegment,
} from '../types/course';
import { parseCutSegmentsInput } from '../utils/videoTrim';

export interface QueuedCourseModuleDraft {
  id: string;
  title: string;
  subtitle: string;
  kind: 'file' | 'stream';
  file?: File;
  mediaKey?: string;
  clipStartSec?: number;
  cutEndSec?: number;
  cutSegments?: VideoCutSegment[];
  maskSubscribeOverlay?: boolean;
}

interface CreateCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateCourse: (data: {
    title: string;
    track: string;
    gradeLevel: GradeLevel;
    description: string;
    price: number;
    currency: CurrencyCode;
    modules: QueuedCourseModuleDraft[];
  }) => Promise<void>;
}

export const CreateCourseModal: React.FC<CreateCourseModalProps> = ({
  isOpen,
  onClose,
  onCreateCourse,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState('');
  const [track, setTrack] = useState('');
  const [gradeLevel, setGradeLevel] = useState<GradeLevel>('class-1');
  const [description, setDescription] = useState('');
  const [priceInput, setPriceInput] = useState('0');
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [modules, setModules] = useState<QueuedCourseModuleDraft[]>([]);

  const [lectureKind, setLectureKind] = useState<'file' | 'stream'>('file');
  const [lectureTitle, setLectureTitle] = useState('');
  const [lectureSubtitle, setLectureSubtitle] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [clipStartSec, setClipStartSec] = useState('0');
  const [cutEndSec, setCutEndSec] = useState('10');
  const [cutRangesText, setCutRangesText] = useState('');
  const [maskSubscribeOverlay, setMaskSubscribeOverlay] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFilePick = (file: File | undefined) => {
    setError(null);
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      setError('Please select a valid video file (.mp4, .webm, or .mov).');
      return;
    }
    if (file.size > 60 * 1024 * 1024) {
      setError('Video file must be 60 MB or smaller.');
      return;
    }
    setSelectedFile(file);
    if (!lectureTitle.trim()) {
      setLectureTitle(file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' '));
    }
  };

  const handleQueueLecture = () => {
    setError(null);
    const cleanTitle = lectureTitle.trim();
    if (!cleanTitle) {
      setError('Enter a lecture title before adding it to this course.');
      return;
    }

    if (lectureKind === 'file') {
      if (!selectedFile) {
        setError('Please choose a video file (.mp4, .webm, or .mov) to attach.');
        return;
      }
      setModules((prev) => [
        ...prev,
        {
          id: `draft_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          title: cleanTitle,
          subtitle:
            lectureSubtitle.trim() ||
            `Uploaded lecture video (${selectedFile.name})`,
          kind: 'file',
          file: selectedFile,
        },
      ]);
      setSelectedFile(null);
      setLectureTitle('');
      setLectureSubtitle('');
      return;
    }

    const mediaKey = extractExternalMediaKey(youtubeUrl);
    if (!mediaKey) {
      setError(
        'Please paste a valid YouTube link (for example https://www.youtube.com/watch?v=... or https://youtu.be/...).'
      );
      return;
    }

    const parsedRanges = parseCutSegmentsInput(cutRangesText);
    if (parsedRanges.error) {
      setError(parsedRanges.error);
      return;
    }

    setModules((prev) => [
      ...prev,
      {
        id: `draft_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        title: cleanTitle,
        subtitle:
          lectureSubtitle.trim() || 'Course lecture module published by teacher',
        kind: 'stream',
        mediaKey,
        clipStartSec: Math.max(0, Math.min(7200, Math.trunc(Number(clipStartSec) || 0))),
        cutEndSec: Math.max(0, Math.min(7200, Math.trunc(Number(cutEndSec) || 0))),
        cutSegments: parsedRanges.segments,
        maskSubscribeOverlay,
      },
    ]);
    setYoutubeUrl('');
    setLectureTitle('');
    setLectureSubtitle('');
    setClipStartSec('0');
    setCutEndSec('10');
    setCutRangesText('');
    setMaskSubscribeOverlay(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim()) {
      setError('Please enter a course title.');
      return;
    }
    if (!track.trim()) {
      setError('Please enter a subject track or category.');
      return;
    }

    const parsedPrice = Number(priceInput);
    if (Number.isNaN(parsedPrice) || parsedPrice < 0 || parsedPrice > 1000000) {
      setError('Please enter a valid course price between 0 and 1,000,000.');
      return;
    }

    setSubmitting(true);
    try {
      await onCreateCourse({
        title: title.trim(),
        track: track.trim(),
        gradeLevel,
        description:
          description.trim() ||
          'Watch each video lecture, write your personal study notes, and mark modules complete to track your course progress.',
        price: parsedPrice,
        currency,
        modules,
      });
      setTitle('');
      setTrack('');
      setGradeLevel('class-1');
      setDescription('');
      setPriceInput('0');
      setCurrency('INR');
      setModules([]);
      setSelectedFile(null);
      setLectureTitle('');
      setLectureSubtitle('');
      setYoutubeUrl('');
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to upload new course.'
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
      aria-labelledby="create-course-title"
    >
      <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden my-6">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <BookPlus className="w-5 h-5 text-sky-700" aria-hidden="true" />
            <h2
              id="create-course-title"
              className="font-display text-lg font-semibold text-slate-900"
            >
              Upload &amp; Publish New Course
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg transition-colors cursor-pointer"
            aria-label="Close course upload dialog"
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
                htmlFor="course-title-input"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Course Title
              </label>
              <input
                id="course-title-input"
                type="text"
                maxLength={200}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Modern Backend Engineering"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>

            <div>
              <label
                htmlFor="course-track-input"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Track / Subject
              </label>
              <input
                id="course-track-input"
                type="text"
                maxLength={100}
                value={track}
                onChange={(e) => setTrack(e.target.value)}
                placeholder="e.g. Computer Science Track"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="course-grade-select"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Class / Level
              </label>
              <select
                id="course-grade-select"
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

            <div>
              <label
                htmlFor="course-price-input"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Course Price (0 for Free)
              </label>
              <input
                id="course-price-input"
                type="number"
                min={0}
                max={1000000}
                step="any"
                value={priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                placeholder="0"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600 font-mono"
              />
            </div>

            <div>
              <label
                htmlFor="course-currency-select"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Currency
              </label>
              <select
                id="course-currency-select"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="course-description-input"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Course Description
            </label>
            <textarea
              id="course-description-input"
              rows={2}
              maxLength={1000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Briefly describe what students will learn in this course..."
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
          </div>

          {/* Optional Initial Video Lectures Builder */}
          <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/70 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Initial Course Video Lectures (Optional)
                </h3>
                <p className="text-xs text-slate-600">
                  Upload video files or paste masked YouTube links to include lectures immediately. You can also add more videos later.
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
                {modules.length} Queued
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-200/70 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setLectureKind('file');
                  setError(null);
                }}
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  lectureKind === 'file'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Upload Video File</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setLectureKind('stream');
                  setError(null);
                }}
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  lectureKind === 'stream'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>YouTube Link (Masked)</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                maxLength={200}
                value={lectureTitle}
                onChange={(e) => setLectureTitle(e.target.value)}
                placeholder="Lecture Title"
                className="px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
              <input
                type="text"
                maxLength={300}
                value={lectureSubtitle}
                onChange={(e) => setLectureSubtitle(e.target.value)}
                placeholder="Short subtitle (optional)"
                className="px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>

            {lectureKind === 'file' ? (
              <div className="flex flex-wrap items-center gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/mp4,video/webm,video/quicktime,video/*"
                  onChange={(e) => handleFilePick(e.target.files?.[0])}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-xs font-medium text-slate-700 bg-white border border-dashed border-slate-300 hover:border-sky-600 rounded-lg cursor-pointer"
                >
                  <Film className="w-4 h-4 text-sky-700" aria-hidden="true" />
                  <span>
                    {selectedFile
                      ? `${selectedFile.name} (${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB)`
                      : 'Choose .mp4, .webm, or .mov (max 60 MB)'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleQueueLecture}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Queue Lecture</span>
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={youtubeUrl}
                    onChange={(e) => setYoutubeUrl(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="flex-1 min-w-[220px] px-3 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                  />
                  <button
                    type="button"
                    onClick={handleQueueLecture}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Queue Lecture</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <input
                    type="number"
                    min={0}
                    max={7200}
                    value={clipStartSec}
                    onChange={(e) => setClipStartSec(e.target.value)}
                    placeholder="Skip intro (sec)"
                    aria-label="Skip intro seconds"
                    className="px-2.5 py-1.5 font-mono bg-white border border-slate-300 rounded-md"
                  />
                  <input
                    type="number"
                    min={0}
                    max={7200}
                    value={cutEndSec}
                    onChange={(e) => setCutEndSec(e.target.value)}
                    placeholder="Cut end outro (sec)"
                    aria-label="Cut outro seconds"
                    className="px-2.5 py-1.5 font-mono bg-white border border-slate-300 rounded-md"
                  />
                  <input
                    type="text"
                    value={cutRangesText}
                    onChange={(e) => setCutRangesText(e.target.value)}
                    placeholder="Cut mid: 02:10-02:25"
                    aria-label="Middle cut segments"
                    className="px-2.5 py-1.5 font-mono bg-white border border-slate-300 rounded-md"
                  />
                </div>
                <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={maskSubscribeOverlay}
                    onChange={(e) => setMaskSubscribeOverlay(e.target.checked)}
                    className="rounded border-slate-300 text-sky-700"
                  />
                  <span>Stealth mode: hide YouTube branding &amp; &ldquo;Like &amp; Subscribe&rdquo; banners</span>
                </label>
              </div>
            )}

            {modules.length > 0 && (
              <ul className="divide-y divide-slate-200 bg-white border border-slate-200 rounded-lg">
                {modules.map((mod, idx) => (
                  <li
                    key={mod.id}
                    className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 truncate">
                        {String(idx + 1).padStart(2, '0')} · {mod.title}
                      </p>
                      <p className="text-slate-500 truncate">
                        {mod.kind === 'file'
                          ? `Uploaded File: ${mod.file?.name}`
                          : `Stealth Lecture Stream · Outro Cut ${mod.cutEndSec ?? 10}s`}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setModules((prev) =>
                          prev.filter((item) => item.id !== mod.id)
                        )
                      }
                      className="p-1.5 text-slate-400 hover:text-red-700 rounded cursor-pointer"
                      aria-label={`Remove ${mod.title}`}
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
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
              {submitting ? 'Publishing Course...' : 'Publish Course'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
