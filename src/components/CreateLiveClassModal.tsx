import React, { useState } from 'react';
import { AlertCircle, Camera, Globe, Link2, Radio, X } from 'lucide-react';
import { extractExternalMediaKey } from '../services/courseSync';
import {
  CourseRecord,
  CurrencyCode,
  GRADE_LEVEL_OPTIONS,
  GradeLevel,
  LiveClassStatus,
  LiveClassStreamType,
} from '../types/course';

interface CreateLiveClassModalProps {
  isOpen: boolean;
  onClose: () => void;
  courses: CourseRecord[];
  onCreateLiveClass: (data: {
    courseId?: string;
    title: string;
    description: string;
    gradeLevel: GradeLevel;
    scheduledAt: string;
    durationMinutes: number;
    status: LiveClassStatus;
    price: number;
    currency: CurrencyCode;
    streamType: LiveClassStreamType;
    mediaKey?: string;
    streamUrl?: string;
  }) => Promise<void>;
}

function getDefaultScheduleValue(): string {
  const now = new Date(Date.now() + 15 * 60 * 1000);
  const offsetMs = now.getTimezoneOffset() * 60 * 1000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 16);
}

export const CreateLiveClassModal: React.FC<CreateLiveClassModalProps> = ({
  isOpen,
  onClose,
  courses,
  onCreateLiveClass,
}) => {
  const [title, setTitle] = useState('');
  const [courseId, setCourseId] = useState('');
  const [gradeLevel, setGradeLevel] = useState<GradeLevel>('class-1');
  const [description, setDescription] = useState('');
  const [scheduledAt, setScheduledAt] = useState(getDefaultScheduleValue);
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [status, setStatus] = useState<LiveClassStatus>('live');
  const [priceInput, setPriceInput] = useState('0');
  const [currency, setCurrency] = useState<CurrencyCode>('INR');

  const [streamType, setStreamType] =
    useState<LiveClassStreamType>('live_broadcast');
  const [maskedStreamLink, setMaskedStreamLink] = useState('');
  const [directStreamUrl, setDirectStreamUrl] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim()) {
      setError('Please enter a title for the live online class.');
      return;
    }

    const parsedPrice = Number(priceInput);
    if (Number.isNaN(parsedPrice) || parsedPrice < 0 || parsedPrice > 1000000) {
      setError('Please enter a valid price between 0 and 1,000,000.');
      return;
    }

    const parsedDuration = Math.trunc(Number(durationMinutes));
    if (
      Number.isNaN(parsedDuration) ||
      parsedDuration < 5 ||
      parsedDuration > 600
    ) {
      setError('Duration must be between 5 and 600 minutes.');
      return;
    }

    let mediaKey: string | undefined;
    let streamUrl: string | undefined;

    if (streamType === 'live_broadcast') {
      // Built-in Live Studio uses live WebRTC camera/screen broadcast inside Gyana Pulse
    } else if (streamType === 'external_stream') {
      const extracted = extractExternalMediaKey(maskedStreamLink);
      if (!extracted) {
        setError(
          'Please paste a valid YouTube Live link (e.g. https://www.youtube.com/live/... or https://www.youtube.com/watch?v=...). Students will watch it without seeing any YouTube branding.'
        );
        return;
      }
      mediaKey = extracted;
    } else {
      const trimmed = directStreamUrl.trim();
      if (!trimmed.startsWith('https://')) {
        setError(
          'Direct stream or live broadcast room URL must start with https://'
        );
        return;
      }
      try {
        new URL(trimmed);
      } catch {
        setError('Please enter a valid https:// stream URL.');
        return;
      }
      streamUrl = trimmed;
    }

    setSubmitting(true);
    try {
      await onCreateLiveClass({
        courseId: courseId || undefined,
        title: title.trim(),
        description:
          description.trim() ||
          'Interactive live online session conducted by your course teacher.',
        gradeLevel,
        scheduledAt: scheduledAt || getDefaultScheduleValue(),
        durationMinutes: parsedDuration,
        status,
        price: parsedPrice,
        currency,
        streamType,
        mediaKey,
        streamUrl,
      });
      setTitle('');
      setCourseId('');
      setGradeLevel('class-1');
      setDescription('');
      setPriceInput('0');
      setMaskedStreamLink('');
      setDirectStreamUrl('');
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to publish live online class.'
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
      aria-labelledby="create-live-class-title"
    >
      <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden my-6">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <Radio className="w-5 h-5 text-red-600" aria-hidden="true" />
            <h2
              id="create-live-class-title"
              className="font-display text-lg font-semibold text-slate-900"
            >
              Add Live Online Class
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg transition-colors cursor-pointer"
            aria-label="Close live class dialog"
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

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="live-title-input"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Live Class Title
              </label>
              <input
                id="live-title-input"
                type="text"
                maxLength={200}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Class 10 Live Maths & Science"
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>

            <div>
              <label
                htmlFor="live-grade-select"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Class / Level
              </label>
              <select
                id="live-grade-select"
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
                htmlFor="live-course-select"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Linked Course (Optional)
              </label>
              <select
                id="live-course-select"
                value={courseId}
                onChange={(e) => setCourseId(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                <option value="">General Live Session</option>
                {courses.map((c) => (
                  <option key={c.courseId} value={c.courseId}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="live-schedule-input"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Date &amp; Time
              </label>
              <input
                id="live-schedule-input"
                type="datetime-local"
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="w-full px-3 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>

            <div>
              <label
                htmlFor="live-duration-input"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Duration (Minutes)
              </label>
              <input
                id="live-duration-input"
                type="number"
                min={5}
                max={600}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600 font-mono"
              />
            </div>

            <div>
              <label
                htmlFor="live-status-select"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Session Status
              </label>
              <select
                id="live-status-select"
                value={status}
                onChange={(e) => setStatus(e.target.value as LiveClassStatus)}
                className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              >
                <option value="live">LIVE NOW</option>
                <option value="scheduled">Scheduled (Upcoming)</option>
                <option value="ended">Ended (Replay)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="live-price-input"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Online Class Price (0 for Free)
              </label>
              <input
                id="live-price-input"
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
                htmlFor="live-currency-select"
                className="block text-sm font-medium text-slate-800 mb-1.5"
              >
                Currency
              </label>
              <select
                id="live-currency-select"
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
              htmlFor="live-description-input"
              className="block text-sm font-medium text-slate-800 mb-1.5"
            >
              Class Agenda / Description
            </label>
            <textarea
              id="live-description-input"
              rows={2}
              maxLength={1000}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Topics covered during this live online session..."
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
          </div>

          {/* Live Stream Source */}
          <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/70 space-y-3">
            <p className="text-sm font-semibold text-slate-900">
              How Would You Like to Broadcast?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 p-1 bg-slate-200/70 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setStreamType('live_broadcast');
                  setError(null);
                }}
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  streamType === 'live_broadcast'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Camera className="w-3.5 h-3.5 text-red-600" aria-hidden="true" />
                <span>Live Camera / Screen</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setStreamType('external_stream');
                  setError(null);
                }}
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  streamType === 'external_stream'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>YouTube Live (Masked)</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setStreamType('live_url');
                  setError(null);
                }}
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  streamType === 'live_url'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Direct HTTPS URL</span>
              </button>
            </div>

            {streamType === 'live_broadcast' ? (
              <p className="text-xs text-slate-600 leading-relaxed">
                No external link needed. After publishing, click{' '}
                <strong className="font-semibold text-slate-800">
                  Go Live with Camera
                </strong>{' '}
                or{' '}
                <strong className="font-semibold text-slate-800">
                  Share Screen Live
                </strong>{' '}
                right inside Gyana Pulse, and students can watch and chat live immediately.
              </p>
            ) : streamType === 'external_stream' ? (
              <div className="space-y-1.5">
                <input
                  type="text"
                  value={maskedStreamLink}
                  onChange={(e) => setMaskedStreamLink(e.target.value)}
                  placeholder="https://www.youtube.com/live/... or watch?v=..."
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
                <p className="text-xs text-slate-500">
                  Students watch this live stream directly inside Gyana Pulse without seeing any YouTube link or branding.
                </p>
              </div>
            ) : (
              <div className="space-y-1.5">
                <input
                  type="url"
                  value={directStreamUrl}
                  onChange={(e) => setDirectStreamUrl(e.target.value)}
                  placeholder="https://example.com/live-stream.mp4 or https://meet.jit.si/..."
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
                <p className="text-xs text-slate-500">
                  Paste an HTTPS direct video stream (.mp4/.webm) or embeddable live classroom room URL.
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-200">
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
              {submitting ? 'Publishing...' : 'Publish Live Class'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
