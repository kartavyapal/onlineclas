import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Scissors, X } from 'lucide-react';
import { CourseLesson, VideoCutSegment } from '../types/course';
import {
  formatCutSegmentsInput,
  parseCutSegmentsInput,
} from '../utils/videoTrim';

interface EditModuleTrimModalProps {
  lesson: CourseLesson | null;
  onClose: () => void;
  onSaveTrim: (
    moduleId: string,
    updates: {
      clipStartSec: number;
      cutEndSec: number;
      cutSegments: VideoCutSegment[];
      maskSubscribeOverlay: boolean;
    }
  ) => Promise<void>;
}

export const EditModuleTrimModal: React.FC<EditModuleTrimModalProps> = ({
  lesson,
  onClose,
  onSaveTrim,
}) => {
  const [clipStartSec, setClipStartSec] = useState('0');
  const [cutEndSec, setCutEndSec] = useState('10');
  const [cutRangesText, setCutRangesText] = useState('');
  const [maskSubscribeOverlay, setMaskSubscribeOverlay] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!lesson) return;
    setClipStartSec(String(lesson.clipStartSec ?? 0));
    setCutEndSec(
      String(
        lesson.cutEndSec ??
          (lesson.sourceType === 'external_stream' ? 10 : 0)
      )
    );
    setCutRangesText(formatCutSegmentsInput(lesson.cutSegments));
    setMaskSubscribeOverlay(
      typeof lesson.maskSubscribeOverlay === 'boolean'
        ? lesson.maskSubscribeOverlay
        : lesson.sourceType === 'external_stream'
    );
    setError(null);
  }, [lesson]);

  if (!lesson) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsedStart = Math.max(
      0,
      Math.min(7200, Math.trunc(Number(clipStartSec) || 0))
    );
    const parsedEnd = Math.max(
      0,
      Math.min(7200, Math.trunc(Number(cutEndSec) || 0))
    );
    const parsedRanges = parseCutSegmentsInput(cutRangesText);
    if (parsedRanges.error) {
      setError(parsedRanges.error);
      return;
    }

    setSaving(true);
    try {
      await onSaveTrim(lesson.id, {
        clipStartSec: parsedStart,
        cutEndSec: parsedEnd,
        cutSegments: parsedRanges.segments,
        maskSubscribeOverlay,
      });
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to save video cut settings.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-trim-title"
    >
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2 min-w-0">
            <Scissors className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <h2
                id="edit-trim-title"
                className="font-display text-base font-semibold text-slate-900 truncate"
              >
                Cut &amp; Hide &ldquo;Like &amp; Subscribe&rdquo;
              </h2>
              <p className="text-xs text-slate-500 truncate">{lesson.title}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg cursor-pointer"
            aria-label="Close cut dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-xs text-slate-600 leading-relaxed">
            Automatically skip intro/outro &ldquo;Like &amp; Subscribe&rdquo; parts, cut middle reminder timestamps, and mask on-screen subscribe banners for students.
          </p>

          {error && (
            <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-900">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="trim-start-sec"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Skip Intro (Seconds from Start)
              </label>
              <input
                id="trim-start-sec"
                type="number"
                min={0}
                max={7200}
                value={clipStartSec}
                onChange={(e) => setClipStartSec(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>

            <div>
              <label
                htmlFor="trim-end-sec"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Cut Outro (Seconds Before End)
              </label>
              <input
                id="trim-end-sec"
                type="number"
                min={0}
                max={7200}
                value={cutEndSec}
                onChange={(e) => setCutEndSec(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="trim-cut-ranges"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Cut Middle &ldquo;Like &amp; Subscribe&rdquo; Segments (Optional)
            </label>
            <input
              id="trim-cut-ranges"
              type="text"
              value={cutRangesText}
              onChange={(e) => setCutRangesText(e.target.value)}
              placeholder="e.g. 02:10-02:25, 08:40-08:55"
              className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              Comma-separated timestamp ranges (mm:ss-mm:ss). Playback jumps straight past these parts.
            </p>
          </div>

          <label className="flex items-start gap-2.5 p-3 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer">
            <input
              type="checkbox"
              checked={maskSubscribeOverlay}
              onChange={(e) => setMaskSubscribeOverlay(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 text-sky-700 focus:ring-sky-600"
            />
            <span className="text-xs text-slate-700 leading-relaxed">
              <strong className="font-semibold text-slate-900">
                Hide Bottom &ldquo;Like &amp; Subscribe&rdquo; Banner &amp; Watermark
              </strong>
              <br />
              Covers the lower-third subscribe popups and corner watermarks inside the video frame with a clean Gyana Pulse lecture strip.
            </span>
          </label>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-400 rounded-lg cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>{saving ? 'Saving...' : 'Apply Cuts to Lecture'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
