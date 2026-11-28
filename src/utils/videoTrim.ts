import { VideoCutSegment } from '../types/course';

export function parseTimestampSeconds(raw: string): number | null {
  const cleaned = raw.trim();
  if (!cleaned) return null;
  if (/^\d+$/.test(cleaned)) {
    const val = Number(cleaned);
    return Number.isFinite(val) && val >= 0 && val <= 7200 ? val : null;
  }
  const parts = cleaned.split(':').map((p) => p.trim());
  if (parts.length < 2 || parts.length > 3) return null;
  if (parts.some((p) => !/^\d+$/.test(p))) return null;
  const nums = parts.map(Number);
  let total = 0;
  if (nums.length === 2) {
    if (nums[1] >= 60) return null;
    total = nums[0] * 60 + nums[1];
  } else {
    if (nums[1] >= 60 || nums[2] >= 60) return null;
    total = nums[0] * 3600 + nums[1] * 60 + nums[2];
  }
  return total >= 0 && total <= 7200 ? total : null;
}

export function formatTimestampSeconds(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(
      2,
      '0'
    )}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function sanitizeCutSegments(raw: unknown): VideoCutSegment[] {
  if (!Array.isArray(raw)) return [];
  const valid: VideoCutSegment[] = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    const startSec = Math.max(0, Math.min(7200, Math.trunc(Number(obj.startSec))));
    const endSec = Math.max(0, Math.min(7200, Math.trunc(Number(obj.endSec))));
    if (Number.isFinite(startSec) && Number.isFinite(endSec) && endSec > startSec) {
      valid.push({ startSec, endSec });
    }
    if (valid.length >= 10) break;
  }
  return valid.sort((a, b) => a.startSec - b.startSec);
}

/**
 * Parses ranges like "00:00-00:12, 04:15-04:32" or "15-30"
 */
export function parseCutSegmentsInput(raw: string): {
  segments: VideoCutSegment[];
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) return { segments: [] };
  const chunks = trimmed
    .split(/[,\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (chunks.length > 10) {
    return {
      segments: [],
      error: 'Maximum 10 middle cut segments are allowed per video.',
    };
  }
  const segments: VideoCutSegment[] = [];
  for (const chunk of chunks) {
    const match = chunk.match(/^([0-9:]+)\s*[-to]+\s*([0-9:]+)$/i);
    if (!match) {
      return {
        segments: [],
        error: `Invalid cut format "${chunk}". Use mm:ss-mm:ss (e.g. 02:10-02:25).`,
      };
    }
    const startSec = parseTimestampSeconds(match[1]);
    const endSec = parseTimestampSeconds(match[2]);
    if (startSec === null || endSec === null || endSec <= startSec) {
      return {
        segments: [],
        error: `Cut range "${chunk}" must have an end time greater than start time.`,
      };
    }
    segments.push({ startSec, endSec });
  }
  return { segments: sanitizeCutSegments(segments) };
}

export function formatCutSegmentsInput(segments?: VideoCutSegment[]): string {
  if (!segments || segments.length === 0) return '';
  return segments
    .map(
      (s) =>
        `${formatTimestampSeconds(s.startSec)}-${formatTimestampSeconds(s.endSec)}`
    )
    .join(', ');
}
