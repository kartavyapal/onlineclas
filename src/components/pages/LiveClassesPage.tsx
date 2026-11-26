import React, { useState } from 'react';
import { User } from 'firebase/auth';
import {
  Calendar,
  Check,
  Clock,
  IndianRupee,
  Link2,
  Play,
  Plus,
  Radio,
  Trash2,
} from 'lucide-react';
import {
  CourseRecord,
  CurrencyCode,
  formatPriceLabel,
  LiveClassRecord,
  LiveClassStatus,
  SOLE_TEACHER_NAME,
} from '../../types/course';
import { buildAbsoluteAppUrl, buildAppPath } from '../../utils/urlRouting';
import { StreamVideoPlayer } from '../StreamVideoPlayer';
import { LiveBroadcastRoom } from '../LiveBroadcastRoom';

interface LiveClassesPageProps {
  liveClasses: LiveClassRecord[];
  courses: CourseRecord[];
  selectedClassId: string;
  onSelectClass: (classId: string) => void;
  isTeacher: boolean;
  currentUser: User | null;
  viewerName: string;
  onOpenCreateLiveClass: () => void;
  onUpdateLiveClassStatus: (
    classId: string,
    status: LiveClassStatus
  ) => Promise<void>;
  onUpdateLiveClassPrice: (
    classId: string,
    price: number,
    currency: CurrencyCode
  ) => Promise<void>;
  onDeleteLiveClass: (liveClass: LiveClassRecord) => Promise<void>;
}

function formatScheduleLabel(raw: string): string {
  if (!raw) return 'Scheduled Session';
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function isDirectVideoFileUrl(url: string): boolean {
  const clean = url.split('?')[0].toLowerCase();
  return (
    clean.endsWith('.mp4') ||
    clean.endsWith('.webm') ||
    clean.endsWith('.mov') ||
    clean.endsWith('.m3u8')
  );
}

export const LiveClassesPage: React.FC<LiveClassesPageProps> = ({
  liveClasses,
  courses,
  selectedClassId,
  onSelectClass,
  isTeacher,
  currentUser,
  viewerName,
  onOpenCreateLiveClass,
  onUpdateLiveClassStatus,
  onUpdateLiveClassPrice,
  onDeleteLiveClass,
}) => {
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [draftPrice, setDraftPrice] = useState('0');
  const [draftCurrency, setDraftCurrency] = useState<CurrencyCode>('INR');
  const [savingPrice, setSavingPrice] = useState(false);
  const [copiedClassId, setCopiedClassId] = useState<string | null>(null);

  const activeClass =
    liveClasses.find((c) => c.classId === selectedClassId) || liveClasses[0];

  const courseNameMap = new Map(courses.map((c) => [c.courseId, c.title]));

  const handleCopyClassUrl = async (classId: string) => {
    const shareUrl = buildAbsoluteAppUrl(
      buildAppPath({ page: 'live', liveClassId: classId })
    );
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedClassId(classId);
      setTimeout(() => {
        setCopiedClassId((prev) => (prev === classId ? null : prev));
      }, 2500);
    } catch {
      // Ignore clipboard failures
    }
  };

  const startPriceEdit = (item: LiveClassRecord) => {
    setEditingPriceId(item.classId);
    setDraftPrice(String(item.price ?? 0));
    setDraftCurrency(item.currency || 'INR');
  };

  const handleSavePrice = async (classId: string) => {
    const parsed = Number(draftPrice);
    if (Number.isNaN(parsed) || parsed < 0 || parsed > 1000000) return;
    setSavingPrice(true);
    try {
      await onUpdateLiveClassPrice(classId, parsed, draftCurrency);
      setEditingPriceId(null);
    } finally {
      setSavingPrice(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Radio className="w-3.5 h-3.5 text-red-600" aria-hidden="true" />
            <span>Live Online Classroom · Teacher: {SOLE_TEACHER_NAME}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Live Online Classes
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Watch live online classes conducted by {SOLE_TEACHER_NAME}, view upcoming class schedules, and check class pricing.
          </p>
        </div>

        {isTeacher && (
          <button
            type="button"
            onClick={onOpenCreateLiveClass}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer shrink-0 min-h-[40px]"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add Live Class</span>
          </button>
        )}
      </section>

      {/* Active Live Class Theater */}
      {activeClass ? (
        <section
          aria-label="Live Class Theater"
          className="bg-white border border-slate-200 rounded-xl overflow-hidden"
        >
          {activeClass.streamType === 'live_broadcast' ? (
            <LiveBroadcastRoom
              key={activeClass.classId}
              classId={activeClass.classId}
              classTitle={activeClass.title}
              isTeacher={isTeacher}
              currentUser={currentUser}
              viewerName={viewerName}
              onBroadcastStateChange={(live) => {
                if (live && activeClass.status !== 'live') {
                  onUpdateLiveClassStatus(activeClass.classId, 'live');
                }
              }}
            />
          ) : (
            <div className="bg-slate-950 aspect-video w-full relative flex items-center justify-center">
              {activeClass.streamType === 'external_stream' &&
              activeClass.mediaKey ? (
                <StreamVideoPlayer
                  key={activeClass.classId}
                  mediaKey={activeClass.mediaKey}
                  title={activeClass.title}
                  onProgressPercent={() => {}}
                />
              ) : activeClass.streamUrl ? (
                isDirectVideoFileUrl(activeClass.streamUrl) ? (
                  <video
                    key={activeClass.classId}
                    src={activeClass.streamUrl}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full object-contain"
                  >
                    Your browser does not support live video playback.
                  </video>
                ) : (
                  <iframe
                    key={activeClass.classId}
                    src={activeClass.streamUrl}
                    title={activeClass.title}
                    allow="camera; microphone; fullscreen; autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                )
              ) : (
                <div className="px-6 text-center text-sm text-slate-300">
                  Live video feed will appear here when the session starts.
                </div>
              )}
            </div>
          )}

          <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                {activeClass.status === 'live' ? (
                  <span className="inline-flex items-center gap-1.5 font-semibold text-red-700">
                    <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                    <span>LIVE NOW</span>
                  </span>
                ) : activeClass.status === 'scheduled' ? (
                  <span className="font-semibold text-sky-800">Scheduled</span>
                ) : (
                  <span className="font-semibold text-slate-500">
                    Ended · Replay
                  </span>
                )}
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-600">
                  {formatScheduleLabel(activeClass.scheduledAt)}
                </span>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono text-slate-600 tabular-nums">
                  {activeClass.durationMinutes} min
                </span>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  Class Price:{' '}
                  {formatPriceLabel(activeClass.price, activeClass.currency)}
                </span>
              </div>

              <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900">
                {activeClass.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
                {activeClass.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopyClassUrl(activeClass.classId)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                {copiedClassId === activeClass.classId ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    <span className="text-emerald-700">Copied Class URL</span>
                  </>
                ) : (
                  <>
                    <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Live URL</span>
                  </>
                )}
              </button>

              {isTeacher && activeClass.status !== 'live' && (
                <button
                  type="button"
                  onClick={() =>
                    onUpdateLiveClassStatus(activeClass.classId, 'live')
                  }
                  className="px-3.5 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                >
                  Go Live Now
                </button>
              )}
              {isTeacher && activeClass.status === 'live' && (
                <button
                  type="button"
                  onClick={() =>
                    onUpdateLiveClassStatus(activeClass.classId, 'ended')
                  }
                  className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
                >
                  End Live Session
                </button>
              )}
            </div>
          </div>
        </section>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <Radio className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
          <h2 className="font-display text-lg font-semibold text-slate-900">
            No Live Online Classes Scheduled Yet
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            {isTeacher
              ? 'Click "Add Live Class" above to schedule or start a live online class and set its class price for students.'
              : `${SOLE_TEACHER_NAME} has not published a live online class yet. Check back soon!`}
          </p>
          {isTeacher && (
            <button
              type="button"
              onClick={onOpenCreateLiveClass}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add First Live Class</span>
            </button>
          )}
        </div>
      )}

      {/* Live Classes Schedule & Pricing Directory */}
      {liveClasses.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              All Live Online Classes
            </h2>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {liveClasses.length} Session{liveClasses.length === 1 ? '' : 's'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {liveClasses.map((item) => {
              const isSelected = activeClass?.classId === item.classId;
              const linkedCourseTitle = item.courseId
                ? courseNameMap.get(item.courseId)
                : undefined;
              const isEditing = editingPriceId === item.classId;

              return (
                <div
                  key={item.classId}
                  className={`bg-white border rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors ${
                    isSelected
                      ? 'border-sky-700 ring-1 ring-sky-700/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      {item.status === 'live' ? (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-red-700">
                          <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                          <span>LIVE NOW</span>
                        </span>
                      ) : item.status === 'scheduled' ? (
                        <span className="font-semibold text-sky-800">
                          Scheduled
                        </span>
                      ) : (
                        <span className="font-semibold text-slate-500">
                          Ended
                        </span>
                      )}

                      <span className="font-mono font-bold text-slate-900 tabular-nums">
                        {formatPriceLabel(item.price, item.currency)}
                      </span>
                    </div>

                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>

                    {linkedCourseTitle && (
                      <p className="text-xs font-medium text-sky-800">
                        Course: {linkedCourseTitle}
                      </p>
                    )}

                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-1">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{formatScheduleLabel(item.scheduledAt)}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{item.durationMinutes}m</span>
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-slate-100">
                    {isEditing && isTeacher && (
                      <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                        <p className="text-[11px] font-semibold text-slate-700">
                          Set Online Class Price
                        </p>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min={0}
                            max={1000000}
                            step="any"
                            value={draftPrice}
                            onChange={(e) => setDraftPrice(e.target.value)}
                            className="w-24 px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-sky-600"
                          />
                          <select
                            value={draftCurrency}
                            onChange={(e) =>
                              setDraftCurrency(e.target.value as CurrencyCode)
                            }
                            className="px-2 py-1.5 text-xs bg-white border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-sky-600"
                          >
                            <option value="INR">INR</option>
                            <option value="USD">USD</option>
                            <option value="EUR">EUR</option>
                          </select>
                          <button
                            type="button"
                            disabled={savingPrice}
                            onClick={() => handleSavePrice(item.classId)}
                            className="px-2.5 py-1.5 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded cursor-pointer"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingPriceId(null)}
                            className="px-2 py-1.5 text-xs text-slate-600 hover:text-slate-900 cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectClass(item.classId);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 rounded-lg transition-colors cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {item.status === 'live'
                              ? 'Watch Live Class'
                              : 'Open Class Stream'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopyClassUrl(item.classId)}
                          className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 border border-slate-200 rounded-lg cursor-pointer"
                          title="Copy live class URL"
                        >
                          {copiedClassId === item.classId ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                              <span className="text-emerald-700">Copied</span>
                            </>
                          ) : (
                            <>
                              <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>URL</span>
                            </>
                          )}
                        </button>
                      </div>

                      {isTeacher && (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => startPriceEdit(item)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 border border-slate-200 rounded-lg cursor-pointer"
                          >
                            <IndianRupee className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Price</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteLiveClass(item)}
                            className="p-1.5 text-slate-400 hover:text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                            title={`Delete ${item.title}`}
                            aria-label={`Delete ${item.title}`}
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
