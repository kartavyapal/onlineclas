import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  AlertCircle,
  CheckCircle2,
  Landmark,
  QrCode,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import {
  CoursePurchaseRecord,
  CoursePurchaseStatus,
  formatPriceLabel,
  SOLE_TEACHER_NAME,
  TeacherPaymentConfig,
} from '../types/course';
import { buildUpiPaymentUri, isValidUpiIdFormat } from '../utils/badgeUnlockCode';

interface TeacherPaymentSettingsPanelProps {
  paymentConfig: TeacherPaymentConfig | null;
  purchases: CoursePurchaseRecord[];
  activeTeacherName?: string;
  onSavePaymentConfig: (config: TeacherPaymentConfig) => Promise<void>;
  onUpdatePurchaseStatus: (
    purchase: CoursePurchaseRecord,
    status: CoursePurchaseStatus,
    teacherNote?: string
  ) => Promise<void>;
  onDeletePurchase: (purchase: CoursePurchaseRecord) => Promise<void>;
}

export const TeacherPaymentSettingsPanel: React.FC<
  TeacherPaymentSettingsPanelProps
> = ({
  paymentConfig,
  purchases,
  activeTeacherName = SOLE_TEACHER_NAME,
  onSavePaymentConfig,
  onUpdatePurchaseStatus,
  onDeletePurchase,
}) => {
  const [upiId, setUpiId] = useState(paymentConfig?.upiId || '');
  const [payeeName, setPayeeName] = useState(
    paymentConfig?.payeeName || activeTeacherName
  );
  const [bankName, setBankName] = useState(paymentConfig?.bankName || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [previewQrUrl, setPreviewQrUrl] = useState<string>('');
  const [busyPurchaseId, setBusyPurchaseId] = useState<string | null>(null);

  useEffect(() => {
    if (paymentConfig) {
      setUpiId(paymentConfig.upiId);
      setPayeeName(paymentConfig.payeeName);
      setBankName(paymentConfig.bankName || '');
    }
  }, [paymentConfig]);

  useEffect(() => {
    let active = true;
    const trimmed = upiId.trim();
    if (!isValidUpiIdFormat(trimmed)) {
      setPreviewQrUrl('');
      return;
    }
    const sampleUri = buildUpiPaymentUri(
      {
        upiId: trimmed,
        payeeName: payeeName.trim() || activeTeacherName,
        bankName: bankName.trim() || undefined,
      },
      499,
      'INR',
      'Course Fee Preview'
    );
    QRCode.toDataURL(sampleUri, {
      width: 180,
      margin: 2,
      color: { dark: '#0f172a', light: '#ffffff' },
    })
      .then((url) => {
        if (active) setPreviewQrUrl(url);
      })
      .catch(() => {
        if (active) setPreviewQrUrl('');
      });
    return () => {
      active = false;
    };
  }, [upiId, payeeName, bankName, activeTeacherName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!isValidUpiIdFormat(upiId)) {
      setError(
        'Enter a valid bank-linked UPI ID (for example kartavyapal@oksbi or 9876543210@ybl).'
      );
      return;
    }
    if (!payeeName.trim()) {
      setError('Enter the Bank Account Holder / Payee Name.');
      return;
    }

    setSaving(true);
    try {
      await onSavePaymentConfig({
        upiId: upiId.trim(),
        payeeName: payeeName.trim(),
        bankName: bankName.trim() || undefined,
      });
      setSuccess(
        'Bank UPI QR payout settings saved! Students will scan this QR to pay straight to your bank account.'
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to save UPI QR settings.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center shrink-0">
            <Landmark className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Bank Account UPI QR Payout &amp; Student Course Payments
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Teachers open all priced courses FREE with no payment gate. Link your bank&apos;s UPI ID below so students without 5 badges scan one QR code and fees arrive directly in your bank account.
            </p>
          </div>
        </div>
        <span className="font-mono text-xs text-slate-600 tabular-nums">
          {purchases.filter((p) => p.status === 'unlocked').length} Active QR Unlocks
        </span>
      </div>

      {error && (
        <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-900">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
      {success && (
        <div className="flex items-start gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-900">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" aria-hidden="true" />
          <span>{success}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleSubmit} className="lg:col-span-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="teacher-upi-id"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Bank-Linked UPI ID (VPA)
              </label>
              <input
                id="teacher-upi-id"
                type="text"
                maxLength={120}
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="e.g. kartavyapal@oksbi"
                className="w-full px-3.5 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>

            <div>
              <label
                htmlFor="teacher-payee-name"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Bank Account Holder / Payee Name
              </label>
              <input
                id="teacher-payee-name"
                type="text"
                maxLength={120}
                value={payeeName}
                onChange={(e) => setPayeeName(e.target.value)}
                placeholder="Kartavya Pal"
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end gap-3">
            <div className="flex-1">
              <label
                htmlFor="teacher-bank-name"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Bank Name (Optional, shown to students)
              </label>
              <input
                id="teacher-bank-name"
                type="text"
                maxLength={120}
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                placeholder="e.g. State Bank of India"
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-400 rounded-lg transition-colors cursor-pointer min-h-[40px]"
            >
              {saving ? 'Saving...' : 'Save Bank UPI QR'}
            </button>
          </div>
        </form>

        <div className="lg:col-span-4 p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col items-center text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700">
            <QrCode className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
            <span>Student Scan Preview</span>
          </div>
          {previewQrUrl ? (
            <img
              src={previewQrUrl}
              alt="Teacher UPI QR preview"
              className="w-36 h-36 rounded-lg bg-white p-1.5 border border-slate-200 object-contain"
            />
          ) : (
            <div className="w-36 h-36 rounded-lg bg-white border border-dashed border-slate-300 flex items-center justify-center px-3 text-[11px] text-slate-500">
              Enter a valid UPI ID to preview QR
            </div>
          )}
          <p className="text-[11px] text-slate-500">
            Course price is auto-filled in the QR when a student pays.
          </p>
        </div>
      </div>

      {/* Student QR Payments & Course Unlocks Table */}
      <div className="pt-4 border-t border-slate-200 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-slate-900">
            Student QR Payments &amp; Paid Course Unlocks
          </h3>
          <span className="font-mono text-xs text-slate-500 tabular-nums">
            {purchases.length} Record{purchases.length === 1 ? '' : 's'}
          </span>
        </div>

        {purchases.length === 0 ? (
          <p className="text-xs text-slate-500 py-2">
            No student QR course payments recorded yet.
          </p>
        ) : (
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
            {purchases.map((p) => (
              <div
                key={p.purchaseId}
                className="px-4 py-3 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm"
              >
                <div className="space-y-0.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-slate-900">
                      {p.studentName}
                    </span>
                    <span className="text-slate-400">·</span>
                    <span className="font-medium text-sky-800">
                      {p.courseTitle}
                    </span>
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      {formatPriceLabel(p.amount, p.currency)}
                    </span>
                    <span
                      className={`px-2 py-0.5 text-[11px] font-semibold rounded ${
                        p.status === 'unlocked'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {p.status === 'unlocked' ? 'Unlocked' : 'Paused / Revoked'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-mono">
                    UTR/Ref: {p.utrReference || 'N/A'}
                    {p.payeeUpiId ? ` · To: ${p.payeeUpiId}` : ''}
                    {p.createdAt
                      ? ` · ${new Date(p.createdAt).toLocaleString()}`
                      : ''}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {p.status === 'unlocked' ? (
                    <button
                      type="button"
                      disabled={busyPurchaseId === p.purchaseId}
                      onClick={async () => {
                        setBusyPurchaseId(p.purchaseId);
                        try {
                          await onUpdatePurchaseStatus(
                            p,
                            'revoked',
                            'Payment UTR not matched in bank statement.'
                          );
                        } finally {
                          setBusyPurchaseId(null);
                        }
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg cursor-pointer"
                    >
                      <ShieldAlert className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Revoke</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={busyPurchaseId === p.purchaseId}
                      onClick={async () => {
                        setBusyPurchaseId(p.purchaseId);
                        try {
                          await onUpdatePurchaseStatus(p, 'unlocked');
                        } finally {
                          setBusyPurchaseId(null);
                        }
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Restore Access</span>
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={busyPurchaseId === p.purchaseId}
                    onClick={async () => {
                      setBusyPurchaseId(p.purchaseId);
                      try {
                        await onDeletePurchase(p);
                      } finally {
                        setBusyPurchaseId(null);
                      }
                    }}
                    className="p-1.5 text-slate-400 hover:text-red-700 hover:bg-red-50 rounded-lg cursor-pointer"
                    title="Delete payment record"
                    aria-label={`Delete payment record for ${p.studentName}`}
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
