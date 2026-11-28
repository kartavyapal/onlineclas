import React, { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import {
  AlertCircle,
  Award,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  KeyRound,
  Lock,
  QrCode,
  ShieldAlert,
  X,
} from 'lucide-react';
import {
  ClaimedFreeCourseReward,
  CoursePurchaseRecord,
  CourseRecord,
  formatPriceLabel,
  SOLE_TEACHER_NAME,
  TeacherPaymentConfig,
} from '../types/course';
import { FREE_COURSE_ACHIEVEMENT_TARGET } from '../data/achievementBadges';
import {
  buildUpiPaymentUri,
  formatUnlockNumberDisplay,
  normalizeUnlockNumber,
  validateUtrReference,
} from '../utils/badgeUnlockCode';

interface CourseUnlockModalProps {
  course: CourseRecord | null;
  isOpen: boolean;
  onClose: () => void;
  activeTeacherName?: string;
  paymentConfig: TeacherPaymentConfig | null;
  unlockedBadgeCount: number;
  eligibleForFreeCourse: boolean;
  claimedFreeCourse: ClaimedFreeCourseReward | null;
  badgeUnlockNumber: string | null;
  existingPurchase?: CoursePurchaseRecord;
  onUnlockWithBadgeNumber: (
    course: CourseRecord,
    enteredNumber: string
  ) => Promise<void>;
  onPayWithUpiQr: (course: CourseRecord, utrReference: string) => Promise<void>;
  onOpenBadgesPage?: () => void;
}

export const CourseUnlockModal: React.FC<CourseUnlockModalProps> = ({
  course,
  isOpen,
  onClose,
  activeTeacherName = SOLE_TEACHER_NAME,
  paymentConfig,
  unlockedBadgeCount,
  eligibleForFreeCourse,
  claimedFreeCourse,
  badgeUnlockNumber,
  existingPurchase,
  onUnlockWithBadgeNumber,
  onPayWithUpiQr,
  onOpenBadgesPage,
}) => {
  const canUseBadgeUnlock =
    eligibleForFreeCourse && !claimedFreeCourse && Boolean(badgeUnlockNumber);

  const [mode, setMode] = useState<'badge' | 'qr'>(
    canUseBadgeUnlock ? 'badge' : 'qr'
  );
  const [enteredNumber, setEnteredNumber] = useState('');
  const [showMyNumber, setShowMyNumber] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [utrInput, setUtrInput] = useState('');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setMode(canUseBadgeUnlock ? 'badge' : 'qr');
      setEnteredNumber('');
      setUtrInput('');
      setError(null);
      setShowMyNumber(false);
    }
  }, [isOpen, course?.courseId, canUseBadgeUnlock]);

  const upiUri = useMemo(() => {
    if (!course || !paymentConfig?.upiId) return '';
    return buildUpiPaymentUri(
      paymentConfig,
      course.price,
      course.currency,
      course.title
    );
  }, [course, paymentConfig]);

  useEffect(() => {
    let active = true;
    if (!upiUri || !isOpen) {
      setQrDataUrl('');
      return;
    }
    QRCode.toDataURL(upiUri, {
      width: 240,
      margin: 2,
      color: {
        dark: '#0f172a',
        light: '#ffffff',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [upiUri, isOpen]);

  if (!isOpen || !course) return null;

  const isRevoked = existingPurchase?.status === 'revoked';

  const handleCopyBadgeNumber = async () => {
    if (!badgeUnlockNumber) return;
    try {
      await navigator.clipboard.writeText(badgeUnlockNumber);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Ignore clipboard error
    }
  };

  const handleCopyUpi = async () => {
    if (!paymentConfig?.upiId) return;
    try {
      await navigator.clipboard.writeText(paymentConfig.upiId);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2000);
    } catch {
      // Ignore clipboard error
    }
  };

  const handleBadgeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const cleaned = normalizeUnlockNumber(enteredNumber);
    if (!cleaned) {
      setError('Please enter your 8-digit 5-Badge Unlock Number.');
      return;
    }
    setSubmitting(true);
    try {
      await onUnlockWithBadgeNumber(course, cleaned);
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Invalid 5-Badge Unlock Number. Please check and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleQrPaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!paymentConfig?.upiId) {
      setError(
        `Teacher (${activeTeacherName}) has not linked a Bank UPI ID yet.`
      );
      return;
    }
    const utrCheck = validateUtrReference(utrInput);
    if (!utrCheck.valid) {
      setError(utrCheck.error || 'Please enter a valid UPI Transaction ID / UTR.');
      return;
    }
    setSubmitting(true);
    try {
      await onPayWithUpiQr(course, utrCheck.cleaned);
      onClose();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to verify payment right now.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="unlock-course-title"
    >
      <div className="w-full max-w-lg bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden my-6">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2.5 min-w-0">
            <Lock className="w-5 h-5 text-sky-700 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <h2
                id="unlock-course-title"
                className="font-display text-lg font-semibold text-slate-900 truncate"
              >
                Unlock Priced Course
              </h2>
              <p className="text-xs text-slate-500 truncate">
                {course.title} · {formatPriceLabel(course.price, course.currency)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg cursor-pointer"
            aria-label="Close unlock dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[82vh] overflow-y-auto">
          {error && (
            <div className="flex items-start gap-2.5 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-900">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {isRevoked ? (
            <div className="p-4 bg-red-50 border border-red-200 rounded-xl space-y-2 text-xs text-red-900">
              <div className="flex items-center gap-2 font-semibold text-sm">
                <ShieldAlert className="w-4 h-4 text-red-700" aria-hidden="true" />
                <span>Course Access Paused by Teacher</span>
              </div>
              <p>
                Your previous payment entry (UTR:{' '}
                <span className="font-mono font-semibold">
                  {existingPurchase?.utrReference || 'N/A'}
                </span>
                ) was paused by {activeTeacherName}.
              </p>
              {existingPurchase?.teacherNote && (
                <p className="font-medium">
                  Teacher Note: {existingPurchase.teacherNote}
                </p>
              )}
              <p className="text-red-800">
                Please contact your Teacher to verify the bank receipt and restore access.
              </p>
            </div>
          ) : (
            <>
              {/* Switcher if student has 5+ badges available */}
              {canUseBadgeUnlock && (
                <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                  <button
                    type="button"
                    onClick={() => {
                      setMode('badge');
                      setError(null);
                    }}
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      mode === 'badge'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <KeyRound className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                    <span>5-Badge Free Number</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('qr');
                      setError(null);
                    }}
                    className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      mode === 'qr'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <QrCode className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                    <span>Scan QR &amp; Pay</span>
                  </button>
                </div>
              )}

              {mode === 'badge' && canUseBadgeUnlock ? (
                <form onSubmit={handleBadgeSubmit} className="space-y-4">
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl space-y-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                      <Award className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {unlockedBadgeCount}/{FREE_COURSE_ACHIEVEMENT_TARGET}+ Badges Earned!
                      </span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      Because you earned 5 Achievement Badges, you received a personal 8-digit Unlock Number. Enter that number below to open{' '}
                      <strong>{course.title}</strong> FREE!
                    </p>

                    <div className="pt-1 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowMyNumber((prev) => !prev)}
                        className="text-xs font-semibold text-emerald-800 hover:underline cursor-pointer"
                      >
                        {showMyNumber
                          ? 'Hide My 5-Badge Number'
                          : 'View My 5-Badge Unlock Number'}
                      </button>
                      {showMyNumber && badgeUnlockNumber && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-emerald-300 rounded-md">
                          <span className="font-mono text-xs font-bold text-slate-900 tracking-wider">
                            {formatUnlockNumberDisplay(badgeUnlockNumber)}
                          </span>
                          <button
                            type="button"
                            onClick={handleCopyBadgeNumber}
                            className="p-1 text-emerald-700 hover:text-emerald-900 cursor-pointer"
                            title="Copy Unlock Number"
                          >
                            {copiedCode ? (
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="badge-unlock-number-input"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Enter Your 5-Badge Unlock Number
                    </label>
                    <input
                      id="badge-unlock-number-input"
                      type="text"
                      inputMode="numeric"
                      maxLength={14}
                      value={enteredNumber}
                      onChange={(e) => setEnteredNumber(e.target.value)}
                      placeholder="e.g. 58429103"
                      className="w-full px-3.5 py-2.5 text-sm font-mono tracking-wider text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-400 rounded-lg cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {submitting ? 'Unlocking...' : 'Verify Number & Unlock Free'}
                      </span>
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleQrPaymentSubmit} className="space-y-4">
                  {/* Status note about 5 badges */}
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700">
                    <span>
                      {claimedFreeCourse
                        ? 'You already claimed your 1 free 5-Badge course. Scan the QR code to unlock additional priced courses.'
                        : `Badges earned: ${unlockedBadgeCount}/${FREE_COURSE_ACHIEVEMENT_TARGET}. Earn 5 badges for a free unlock number, or scan & pay now.`}
                    </span>
                    {!claimedFreeCourse && onOpenBadgesPage && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenBadgesPage();
                        }}
                        className="font-semibold text-sky-700 hover:underline cursor-pointer"
                      >
                        View Badges
                      </button>
                    )}
                  </div>

                  {!paymentConfig?.upiId ? (
                    <div className="p-5 bg-amber-50 border border-amber-200 rounded-xl space-y-2 text-xs text-amber-900">
                      <p className="font-semibold text-sm">
                        Teacher Bank QR Not Configured Yet
                      </p>
                      <p>
                        {activeTeacherName} has not added their Bank-linked UPI ID in Teacher Console yet. Once the Teacher saves their UPI ID, the payment QR code will appear right here.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="p-4 sm:p-5 bg-slate-50 border border-slate-200 rounded-xl flex flex-col items-center text-center space-y-3">
                        <div className="text-xs font-semibold text-sky-800">
                          Scan with GPay, PhonePe, Paytm, BHIM or any Bank App
                        </div>

                        {qrDataUrl ? (
                          <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-xs">
                            <img
                              src={qrDataUrl}
                              alt={`UPI QR code to pay ${formatPriceLabel(
                                course.price,
                                course.currency
                              )} to ${paymentConfig.payeeName}`}
                              className="w-48 h-48 object-contain"
                            />
                          </div>
                        ) : (
                          <div className="w-48 h-48 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-xs text-slate-500">
                            Generating QR...
                          </div>
                        )}

                        <div className="space-y-1 text-xs text-slate-700">
                          <p className="font-display text-lg font-bold text-slate-900 tabular-nums">
                            Amount: {formatPriceLabel(course.price, course.currency)}
                          </p>
                          <p>
                            Payee Account:{' '}
                            <strong className="text-slate-900">
                              {paymentConfig.payeeName}
                            </strong>
                            {paymentConfig.bankName
                              ? ` (${paymentConfig.bankName})`
                              : ''}
                          </p>
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-slate-200 rounded-md">
                            <span className="font-mono text-slate-800">
                              {paymentConfig.upiId}
                            </span>
                            <button
                              type="button"
                              onClick={handleCopyUpi}
                              className="p-0.5 text-sky-700 hover:text-sky-900 cursor-pointer"
                              title="Copy Teacher UPI ID"
                            >
                              {copiedUpi ? (
                                <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        </div>

                        {upiUri && (
                          <a
                            href={upiUri}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg"
                          >
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Open UPI App on Mobile</span>
                          </a>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="upi-utr-input"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          After Payment, Enter 12-Digit UPI Ref / UTR Number
                        </label>
                        <input
                          id="upi-utr-input"
                          type="text"
                          maxLength={40}
                          value={utrInput}
                          onChange={(e) => setUtrInput(e.target.value)}
                          placeholder="e.g. 432819405812"
                          className="w-full px-3.5 py-2.5 text-sm font-mono text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                        />
                        <p className="text-[11px] text-slate-500 mt-1">
                          Money goes straight to {paymentConfig.payeeName}&apos;s bank account. Your UTR reference is shared with the Teacher for bank verification.
                        </p>
                      </div>
                    </>
                  )}

                  <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      Cancel
                    </button>
                    {paymentConfig?.upiId && (
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-400 rounded-lg cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {submitting
                            ? 'Confirming...'
                            : 'Confirm Payment & Unlock Course'}
                        </span>
                      </button>
                    )}
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
