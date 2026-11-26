import { CourseLesson } from '../types/course';

export async function generateAiNotesForLesson(
  lesson: CourseLesson
): Promise<string> {
  // Case 1: Local browser blob video uploaded in current session
  if (lesson.videoUrl && lesson.videoUrl.startsWith('blob:')) {
    const blobRes = await fetch(lesson.videoUrl);
    if (!blobRes.ok) {
      throw new Error('Could not read the local video file for AI analysis.');
    }
    const blob = await blobRes.blob();
    const formData = new FormData();
    formData.append('video', blob, 'lecture.mp4');
    formData.append('title', lesson.title);
    formData.append('subtitle', lesson.subtitle);
    formData.append('topicContext', lesson.topicContext || '');

    const res = await fetch('/api/generate-video-notes', {
      method: 'POST',
      body: formData,
    });
    const data = (await res.json().catch(() => ({}))) as {
      notes?: string;
      error?: string;
    };
    if (!res.ok || !data.notes) {
      throw new Error(data.error || 'Failed to generate notes from this video.');
    }
    return data.notes;
  }

  // Case 2: Server-hosted video (/videos/... or /course-media/...) or masked stream (mediaKey)
  const payload: Record<string, string> = {
    title: lesson.title,
    subtitle: lesson.subtitle,
    topicContext: lesson.topicContext || '',
  };

  if (
    lesson.videoUrl &&
    (lesson.videoUrl.startsWith('/videos/') ||
      lesson.videoUrl.startsWith('/course-media/'))
  ) {
    payload.videoPath = lesson.videoUrl;
  } else if (lesson.sourceType === 'external_stream' && lesson.mediaKey) {
    payload.mediaKey = lesson.mediaKey;
  } else {
    throw new Error(
      'This module does not have an attached video available to watch.'
    );
  }

  const res = await fetch('/api/generate-video-notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = (await res.json().catch(() => ({}))) as {
    notes?: string;
    error?: string;
  };
  if (!res.ok || !data.notes) {
    throw new Error(data.error || 'Failed to generate notes from this video.');
  }
  return data.notes;
}
