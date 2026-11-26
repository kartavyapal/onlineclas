import React, { useRef, useState } from 'react';
import { Film, Link2, Upload, X, AlertCircle } from 'lucide-react';
import { extractExternalMediaKey } from '../services/courseSync';

interface UploadVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  isTeacher: boolean;
  activeCourseTitle: string;
  onUploadLesson: (file: File, customTitle: string) => void;
  onPublishUploadedVideoLesson: (data: {
    title: string;
    subtitle: string;
    file: File;
  }) => Promise<void>;
  onPublishStreamLesson: (data: {
    title: string;
    subtitle: string;
    mediaKey: string;
  }) => Promise<void>;
}

export const UploadVideoModal: React.FC<UploadVideoModalProps> = ({
  isOpen,
  onClose,
  isTeacher,
  activeCourseTitle,
  onUploadLesson,
  onPublishUploadedVideoLesson,
  onPublishStreamLesson,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [mode, setMode] = useState<'youtube' | 'file'>(
    isTeacher ? 'file' : 'file'
  );
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [streamTitle, setStreamTitle] = useState('');
  const [streamSubtitle, setStreamSubtitle] = useState('');
  const [publishing, setPublishing] = useState(false);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [customTitle, setCustomTitle] = useState('');
  const [customSubtitle, setCustomSubtitle] = useState('');
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    if (!isOpen) return;
    setMode(isTeacher ? 'file' : 'file');
    setError(null);
  }, [isOpen, isTeacher]);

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
    if (!customTitle.trim()) {
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
      setCustomTitle(cleanName);
    }
  };

  const handleSubmitFile = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!selectedFile) {
      setError('Please select a video file to upload.');
      return;
    }

    const title = customTitle.trim() || 'Uploaded Video Lecture';
    const subtitle =
      customSubtitle.trim() || `Uploaded lecture video (${selectedFile.name})`;

    if (isTeacher) {
      setPublishing(true);
      try {
        await onPublishUploadedVideoLesson({
          title,
          subtitle,
          file: selectedFile,
        });
        setSelectedFile(null);
        setCustomTitle('');
        setCustomSubtitle('');
        onClose();
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to upload and publish video.'
        );
      } finally {
        setPublishing(false);
      }
      return;
    }

    onUploadLesson(selectedFile, title);
    setSelectedFile(null);
    setCustomTitle('');
    setCustomSubtitle('');
    setError(null);
    onClose();
  };

  const handleSubmitYouTube = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const mediaKey = extractExternalMediaKey(youtubeUrl);
    if (!mediaKey) {
      setError(
        'Please paste a valid YouTube link (for example https://www.youtube.com/watch?v=... or https://youtu.be/...).'
      );
      return;
    }
    if (!streamTitle.trim()) {
      setError('Please enter a lecture title for students.');
      return;
    }
    setPublishing(true);
    try {
      await onPublishStreamLesson({
        title: streamTitle.trim(),
        subtitle:
          streamSubtitle.trim() || 'Course lecture module published by teacher',
        mediaKey,
      });
      setYoutubeUrl('');
      setStreamTitle('');
      setStreamSubtitle('');
      setError(null);
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to publish lecture video.'
      );
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-modal-title"
    >
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2
              id="upload-modal-title"
              className="font-display text-lg font-semibold text-slate-900"
            >
              {isTeacher ? 'Add Course Video Lecture' : 'Add Video Lecture'}
            </h2>
            <p className="text-xs text-slate-500 truncate max-w-xs sm:max-w-sm">
              Course: {activeCourseTitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg transition-colors cursor-pointer"
            aria-label="Close upload dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {isTeacher && (
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setMode('file');
                  setError(null);
                }}
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  mode === 'file'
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
                  setMode('youtube');
                  setError(null);
                }}
                className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  mode === 'youtube'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>YouTube Link (Masked)</span>
              </button>
            </div>
          )}

          {error && (
            <div className="flex items-start gap-2.5 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-800">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {isTeacher && mode === 'youtube' ? (
            <form onSubmit={handleSubmitYouTube} className="space-y-4">
              <p className="text-xs text-slate-600 leading-relaxed">
                Paste a YouTube video link below to publish it into{' '}
                <strong className="font-medium text-slate-800">
                  {activeCourseTitle}
                </strong>
                . Students will watch it inside the course player without seeing any YouTube branding or link.
              </p>

              <div>
                <label
                  htmlFor="yt-url-input"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  YouTube Video Link
                </label>
                <input
                  id="yt-url-input"
                  type="text"
                  value={youtubeUrl}
                  onChange={(e) => setYoutubeUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
              </div>

              <div>
                <label
                  htmlFor="yt-title-input"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Lecture Title (shown to students)
                </label>
                <input
                  id="yt-title-input"
                  type="text"
                  maxLength={200}
                  value={streamTitle}
                  onChange={(e) => setStreamTitle(e.target.value)}
                  placeholder="e.g. Introduction to System Design"
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
              </div>

              <div>
                <label
                  htmlFor="yt-subtitle-input"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Short Description (optional)
                </label>
                <input
                  id="yt-subtitle-input"
                  type="text"
                  maxLength={300}
                  value={streamSubtitle}
                  onChange={(e) => setStreamSubtitle(e.target.value)}
                  placeholder="Key topics covered in this lecture"
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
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
                  disabled={publishing}
                  className="px-5 py-2 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-400 rounded-lg transition-colors cursor-pointer min-h-[40px]"
                >
                  {publishing ? 'Publishing...' : 'Publish to Course'}
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmitFile} className="space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                {isTeacher
                  ? `Upload a lecture video (.mp4, .webm, or .mov up to 60 MB) to publish it to "${activeCourseTitle}" for all students.`
                  : 'Upload a lecture video (.mp4, .webm, or .mov up to 60 MB) to study locally in your browser session.'}
              </p>

              <div>
                <label
                  htmlFor="lesson-title-input"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Module Title
                </label>
                <input
                  id="lesson-title-input"
                  type="text"
                  maxLength={200}
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  placeholder="e.g. Organic Chemistry Reaction Mechanisms"
                  className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600 focus:border-sky-600"
                />
              </div>

              {isTeacher && (
                <div>
                  <label
                    htmlFor="lesson-subtitle-input"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Short Description (optional)
                  </label>
                  <input
                    id="lesson-subtitle-input"
                    type="text"
                    maxLength={300}
                    value={customSubtitle}
                    onChange={(e) => setCustomSubtitle(e.target.value)}
                    placeholder="Key concepts covered in this lecture"
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                  />
                </div>
              )}

              <div>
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
                  className="w-full border border-dashed border-slate-300 hover:border-sky-600 bg-slate-50 hover:bg-sky-50/40 rounded-lg px-4 py-6 flex flex-col items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {selectedFile ? (
                    <>
                      <Film className="w-7 h-7 text-sky-700" aria-hidden="true" />
                      <span className="text-sm font-semibold text-slate-900">
                        {selectedFile.name}
                      </span>
                      <span className="text-xs font-mono text-slate-500 tabular-nums">
                        {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB · Click to change
                      </span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-7 h-7 text-slate-500" aria-hidden="true" />
                      <span className="text-sm font-medium text-slate-800">
                        Choose a lecture video file
                      </span>
                      <span className="text-xs text-slate-500">
                        MP4, WebM, or MOV · Maximum 60 MB
                      </span>
                    </>
                  )}
                </button>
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
                  disabled={!selectedFile || publishing}
                  className="px-5 py-2 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer min-h-[40px]"
                >
                  {publishing
                    ? 'Uploading & Publishing...'
                    : isTeacher
                    ? 'Upload & Publish to Course'
                    : 'Add Lecture Video'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
