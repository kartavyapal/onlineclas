import { CurrencyCode, TeacherPaymentConfig } from '../types/course';

/**
 * Generates a consistent, easy-to-enter 8-digit unlock number for a verified student
 * once they have earned 5+ Achievement Badges.
 */
export function deriveFiveBadgeUnlockNumber(uid: string): string {
  const cleanUid = (uid || 'student').trim();
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < cleanUid.length; i += 1) {
    const code = cleanUid.charCodeAt(i);
    h1 ^= code;
    h1 = Math.imul(h1, 0x01000193) >>> 0;
    h2 = (Math.imul(h2 ^ code, 0x85ebca6b) + i) >>> 0;
  }
  const combined = ((h1 ^ h2) >>> 0) % 90000000;
  return String(10000000 + combined);
}

export function normalizeUnlockNumber(raw: string): string {
  return raw.replace(/[^0-9]/g, '').slice(0, 12);
}

export function formatUnlockNumberDisplay(code: string): string {
  const digits = normalizeUnlockNumber(code);
  if (digits.length === 8) {
    return `${digits.slice(0, 4)}-${digits.slice(4)}`;
  }
  return digits;
}

export function isValidUpiIdFormat(upiId: string): boolean {
  const trimmed = upiId.trim();
  return (
    trimmed.length >= 5 &&
    trimmed.length <= 120 &&
    /^[a-zA-Z0-9._\-]+@[a-zA-Z0-9.]+$/.test(trimmed)
  );
}

export function buildUpiPaymentUri(
  config: TeacherPaymentConfig,
  amount: number,
  currency: CurrencyCode,
  courseTitle: string
): string {
  const safeAmount = Math.max(1, Number(amount) || 0);
  // Standard Indian UPI deep-link URI; UPI settles in INR.
  const note = `Course: ${courseTitle}`
    .replace(/[^a-zA-Z0-9 .:_-]/g, ' ')
    .trim()
    .slice(0, 60);

  const params = new URLSearchParams({
    pa: config.upiId.trim(),
    pn: (config.payeeName || 'Course Teacher').trim().slice(0, 60),
    am: safeAmount.toFixed(2),
    cu: currency === 'INR' ? 'INR' : 'INR',
    tn: note || 'Gyana Pulse Course Fee',
  });
  return `upi://pay?${params.toString()}`;
}

export function validateUtrReference(raw: string): {
  valid: boolean;
  cleaned: string;
  error?: string;
} {
  const cleaned = raw.trim().replace(/\s+/g, '').toUpperCase();
  if (!cleaned) {
    return {
      valid: false,
      cleaned,
      error: 'Please enter the UPI Transaction ID / 12-digit UTR number after paying.',
    };
  }
  if (!/^[A-Z0-9\-]{6,40}$/.test(cleaned)) {
    return {
      valid: false,
      cleaned,
      error:
        'UTR / Transaction ID must be 6–40 letters or digits (for example 432819405812).',
    };
  }
  if (/^(.)\1+$/.test(cleaned) || cleaned === '123456789012' || cleaned === '1234567890') {
    return {
      valid: false,
      cleaned,
      error: 'Please enter your genuine UPI / Bank Transaction Reference (UTR) number.',
    };
  }
  return { valid: true, cleaned };
}
