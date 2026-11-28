import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  EyeOff,
  Search,
  Send,
  Trash2,
} from 'lucide-react';
import {
  CERTIFICATE_MIN_PASS_PCT,
  formatGradeLevelLabel,
  TestSubmissionRecord,
  TestSubmissionType,
} from '../types/course';

interface TeacherTestResultsPanelProps {
  submissions: TestSubmissionRecord[];
  activeTeacherName: string;
  onShareSubmission: (
    submission: TestSubmissionRecord,
    updates: {
      sharedWithStudent: boolean;
      teacherNote?: string;
    }
  ) => Promise<void>;
  onDeleteSubmission: (submission: TestSubmissionRecord) => Promise<void>;
}

const TEST_TYPE_LABELS: Record<TestSubmissionType, string> = {
  module: 'Module Test',
  course: 'Course Mastery',
  daily: 'Daily Test',
  class: 'Class / Subject Test',
};

export const TeacherTestResultsPanel: React.FC<
  TeacherTestResultsPanelProps
> = ({
  submissions,
  activeTeacherName,
  onShareSubmission,
  onDeleteSubmission,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | TestSubmissionType>('all');
  const [shareFilter, setShareFilter] = useState<'all' | 'pending' | 'shared'>(
    'all'
  );
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [busyId, setBusyId] = useState<string | null>(null);
  const [batchBusy, setBatchBusy] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const stats = useMemo(() => {
    const total = submissions.length;
    const passed = submissions.filter(
      (s) => s.passed && s.scorePct >= CERTIFICATE_MIN_PASS_PCT
    ).length;
    const belowThreshold = total - passed;
    const pendingShare = submissions.filter((s) => !s.sharedWithStudent).length;
    const shared = total - pendingShare;
    return { total, passed, belowThreshold, pendingShare, shared };
  }, [submissions]);

  const filteredSubmissions = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return submissions.filter((s) => {
      if (typeFilter !== 'all' && s.testType !== typeFilter) return false;
      if (shareFilter === 'pending' && s.sharedWithStudent) return false;
      if (shareFilter === 'shared' && !s.sharedWithStudent) return false;
      if (!q) return true;
      return (
        s.studentName.toLowerCase().includes(q) ||
        s.testTitle.toLowerCase().includes(q) ||
        (s.courseTitle || '').toLowerCase().includes(q) ||
        (s.moduleTitle || '').toLowerCase().includes(q) ||
        formatGradeLevelLabel(s.gradeLevel).toLowerCase().includes(q)
      );
    });
  }, [submissions, searchTerm, typeFilter, shareFilter]);

  const pendingSubmissions = useMemo(
    () => submissions.filter((s) => !s.sharedWithStudent),
    [submissions]
  );

  const handleShareAllPending = async () => {
    if (pendingSubmissions.length === 0) return;
    setBatchBusy(true);
    try {
      for (const item of pendingSubmissions) {
        await onShareSubmission(item, {
          sharedWithStudent: true,
          teacherNote: noteDrafts[item.submissionId] ?? item.teacherNote,
        });
      }
    } finally {
      setBatchBusy(false);
    }
  };

  const handleCopyReport = async (item: TestSubmissionRecord) => {
    const lines = [
      `Gyana Pulse Score Card (${activeTeacherName})`,
      `Student: ${item.studentName} (${formatGradeLevelLabel(item.gradeLevel)})`,
      `Test: ${item.testTitle} [${TEST_TYPE_LABELS[item.testType]}]`,
      item.courseTitle ? `Course: ${item.courseTitle}` : '',
      item.moduleTitle ? `Module: ${item.moduleTitle}` : '',
      `Marks: ${item.score}/${item.total} (${item.scorePct}%) — ${
        item.passed ? 'PASSED (80%+)' : 'BELOW 80%'
      }`,
      item.teacherNote ? `Teacher Note: ${item.teacherNote}` : '',
      `Submitted: ${new Date(item.submittedAt).toLocaleString()}`,
    ].filter(Boolean);
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedId(item.submissionId);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <section
      aria-label="Student Test Marks Inbox"
      className="bg-white border border-sky-200 rounded-xl p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center shrink-0">
            <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Student Test Marks Inbox &amp; Teacher Score Sharing
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every module, course, daily, and class test taken by students arrives here with exact marks. Share marks back to students whenever you choose.
            </p>
          </div>
        </div>

        {pendingSubmissions.length > 0 && (
          <button
            type="button"
            disabled={batchBusy}
            onClick={handleShareAllPending}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-400 rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[38px] shrink-0"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {batchBusy
                ? 'Sharing...'
                : `Share All Pending Marks (${pendingSubmissions.length})`}
            </span>
          </button>
        )}
      </div>

      {/* Summary Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
          <p className="text-[11px] font-medium text-slate-500">Total Tests</p>
          <p className="font-mono text-lg font-bold text-slate-900 tabular-nums">
            {stats.total}
          </p>
        </div>
        <div className="p-3 rounded-lg bg-emerald-50/70 border border-emerald-200">
          <p className="text-[11px] font-medium text-emerald-800">Passed (80%+)</p>
          <p className="font-mono text-lg font-bold text-emerald-900 tabular-nums">
            {stats.passed}
          </p>
        </div>
        <div className="p-3 rounded-lg bg-amber-50/70 border border-amber-200">
          <p className="text-[11px] font-medium text-amber-800">Below 80%</p>
          <p className="font-mono text-lg font-bold text-amber-900 tabular-nums">
            {stats.belowThreshold}
          </p>
        </div>
        <div className="p-3 rounded-lg bg-sky-50/70 border border-sky-200">
          <p className="text-[11px] font-medium text-sky-800">Pending Share</p>
          <p className="font-mono text-lg font-bold text-sky-900 tabular-nums">
            {stats.pendingShare}
          </p>
        </div>
        <div className="p-3 rounded-lg bg-white border border-slate-200">
          <p className="text-[11px] font-medium text-slate-500">Shared to Students</p>
          <p className="font-mono text-lg font-bold text-slate-900 tabular-nums">
            {stats.shared}
          </p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search student name, course, module, or class..."
            className="w-full pl-9 pr-3.5 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
          />
        </div>

        <select
          aria-label="Filter by test type"
          value={typeFilter}
          onChange={(e) =>
            setTypeFilter(e.target.value as 'all' | TestSubmissionType)
          }
          className="px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
        >
          <option value="all">All Test Types</option>
          <option value="module">Module Tests</option>
          <option value="course">Course Mastery Tests</option>
          <option value="daily">Daily Assessments</option>
          <option value="class">Class / Subject Tests</option>
        </select>

        <select
          aria-label="Filter by share status"
          value={shareFilter}
          onChange={(e) =>
            setShareFilter(e.target.value as 'all' | 'pending' | 'shared')
          }
          className="px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
        >
          <option value="all">All Share Status</option>
          <option value="pending">Pending Share</option>
          <option value="shared">Shared with Student</option>
        </select>
      </div>

      {/* Submissions List */}
      {filteredSubmissions.length === 0 ? (
        <div className="py-10 px-4 text-center border border-dashed border-slate-200 rounded-xl text-xs sm:text-sm text-slate-500">
          {submissions.length === 0
            ? 'No student test submissions yet. Whenever a student submits a Module, Daily, Class, or Course test, their marks will appear right here.'
            : 'No student test submissions match your current filter.'}
        </div>
      ) : (
        <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
          {filteredSubmissions.map((item) => {
            const isBusy = busyId === item.submissionId;
            const currentNote =
              noteDrafts[item.submissionId] !== undefined
                ? noteDrafts[item.submissionId]
                : item.teacherNote || '';
            const passedThreshold =
              item.passed && item.scorePct >= CERTIFICATE_MIN_PASS_PCT;

            return (
              <div
                key={item.submissionId}
                className="p-4 bg-white hover:bg-slate-50/50 space-y-3"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-slate-900 text-sm">
                        {item.studentName}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                        {formatGradeLevelLabel(item.gradeLevel)}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-sky-50 text-sky-800 border border-sky-200 font-medium">
                        {TEST_TYPE_LABELS[item.testType]}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded font-mono font-bold tabular-nums ${
                          passedThreshold
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {item.score}/{item.total} ({item.scorePct}%) ·{' '}
                        {passedThreshold ? 'PASSED 80%+' : 'BELOW 80%'}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm font-medium text-slate-800">
                      {item.testTitle}
                      {item.courseTitle ? ` · ${item.courseTitle}` : ''}
                    </p>

                    <p className="text-[11px] text-slate-500">
                      Submitted {new Date(item.submittedAt).toLocaleString()}
                      {item.sharedWithStudent && item.sharedAt
                        ? ` · Shared with student on ${new Date(
                            item.sharedAt
                          ).toLocaleDateString()}`
                        : ' · Not yet shared with student'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {item.sharedWithStudent ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Shared</span>
                      </span>
                    ) : null}

                    <button
                      type="button"
                      onClick={() => handleCopyReport(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg cursor-pointer"
                    >
                      {copiedId === item.submissionId ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Report</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={async () => {
                        setBusyId(item.submissionId);
                        try {
                          await onDeleteSubmission(item);
                        } finally {
                          setBusyId(null);
                        }
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg cursor-pointer"
                      aria-label={`Delete submission from ${item.studentName}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Teacher Note + Share / Unshare Controls */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                  <input
                    type="text"
                    maxLength={500}
                    value={currentNote}
                    onChange={(e) =>
                      setNoteDrafts((prev) => ({
                        ...prev,
                        [item.submissionId]: e.target.value,
                      }))
                    }
                    placeholder="Optional teacher feedback or remark for this student..."
                    aria-label={`Teacher note for ${item.studentName}`}
                    className="flex-1 px-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                  />

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={async () => {
                        setBusyId(item.submissionId);
                        try {
                          await onShareSubmission(item, {
                            sharedWithStudent: true,
                            teacherNote: currentNote,
                          });
                        } finally {
                          setBusyId(null);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-400 rounded-lg cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {isBusy
                          ? 'Saving...'
                          : item.sharedWithStudent
                          ? 'Update Shared Marks'
                          : 'Share Marks with Student'}
                      </span>
                    </button>

                    {item.sharedWithStudent && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={async () => {
                          setBusyId(item.submissionId);
                          try {
                            await onShareSubmission(item, {
                              sharedWithStudent: false,
                              teacherNote: currentNote,
                            });
                          } finally {
                            setBusyId(null);
                          }
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg cursor-pointer"
                      >
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Unshare</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
