import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Copy,
  CreditCard,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  CERTIFICATE_MIN_PASS_PCT,
  CoursePurchaseRecord,
  CourseRecord,
  formatGradeLevelLabel,
  formatLearningGoalLabel,
  formatPriceLabel,
  GRADE_LEVEL_OPTIONS,
  GradeLevel,
  SOLE_TEACHER_NAME,
  StudentDirectoryRecord,
  TestSubmissionRecord,
} from '../types/course';

interface TeacherDirectorySectionProps {
  entries: StudentDirectoryRecord[];
  testSubmissions?: TestSubmissionRecord[];
  coursePurchases?: CoursePurchaseRecord[];
  courses?: CourseRecord[];
  activeTeacherName?: string;
  teacherUid?: string;
}

function isSameLocalDay(iso?: string): boolean {
  if (!iso) return false;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return false;
  const now = new Date();
  return (
    parsed.getFullYear() === now.getFullYear() &&
    parsed.getMonth() === now.getMonth() &&
    parsed.getDate() === now.getDate()
  );
}

function formatDateTimeLabel(iso?: string): string {
  if (!iso) return 'Recorded';
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return 'Recorded';
  return parsed.toLocaleString(undefined, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export const TeacherDirectorySection: React.FC<TeacherDirectorySectionProps> = ({
  entries,
  testSubmissions = [],
  coursePurchases = [],
  courses = [],
  activeTeacherName = SOLE_TEACHER_NAME,
  teacherUid,
}) => {
  const [activityFilter, setActivityFilter] = useState<'all' | 'today'>('all');
  const [gradeFilter, setGradeFilter] = useState<GradeLevel>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedUids, setExpandedUids] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const studentOnlyEntries = useMemo(
    () => entries.filter((e) => e.role !== 'teacher'),
    [entries]
  );

  const submissionsByStudent = useMemo(() => {
    const map = new Map<string, TestSubmissionRecord[]>();
    for (const sub of testSubmissions) {
      const list = map.get(sub.studentUid) || [];
      list.push(sub);
      map.set(sub.studentUid, list);
    }
    for (const list of map.values()) {
      list.sort(
        (a, b) =>
          new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
      );
    }
    return map;
  }, [testSubmissions]);

  const purchasesByStudent = useMemo(() => {
    const map = new Map<string, CoursePurchaseRecord[]>();
    for (const p of coursePurchases) {
      const list = map.get(p.studentUid) || [];
      list.push(p);
      map.set(p.studentUid, list);
    }
    return map;
  }, [coursePurchases]);

  const enrichedEntries = useMemo(() => {
    return entries.map((entry) => {
      const subs = submissionsByStudent.get(entry.uid) || [];
      const todaySubs = subs.filter((s) => isSameLocalDay(s.submittedAt));
      const purchases = purchasesByStudent.get(entry.uid) || [];
      const todayPurchases = purchases.filter((p) => isSameLocalDay(p.createdAt));
      const isDirActiveToday =
        isSameLocalDay(entry.updatedAt) || isSameLocalDay(entry.createdAt);
      const isActiveToday =
        isDirActiveToday || todaySubs.length > 0 || todayPurchases.length > 0;
      const latestActivityAt =
        todaySubs[0]?.submittedAt ||
        subs[0]?.submittedAt ||
        entry.updatedAt ||
        entry.createdAt;
      const avgPct =
        subs.length > 0
          ? Math.round(
              subs.reduce((acc, item) => acc + item.scorePct, 0) / subs.length
            )
          : 0;
      const passedCount = subs.filter(
        (s) => s.passed && s.scorePct >= CERTIFICATE_MIN_PASS_PCT
      ).length;
      const enrolledCourses =
        entry.role === 'teacher'
          ? courses
          : courses.filter(
              (c) => c.gradeLevel === (entry.gradeLevel || 'class-10')
            );

      return {
        entry,
        subs,
        todaySubs,
        purchases,
        todayPurchases,
        isActiveToday,
        latestActivityAt,
        avgPct,
        passedCount,
        enrolledCourses,
      };
    });
  }, [entries, submissionsByStudent, purchasesByStudent, courses]);

  const todayStats = useMemo(() => {
    const activeTodayStudents = enrichedEntries.filter(
      (item) => item.entry.role !== 'teacher' && item.isActiveToday
    ).length;
    const testsSubmittedToday = testSubmissions.filter((s) =>
      isSameLocalDay(s.submittedAt)
    ).length;
    const unlockedCoursesTotal = coursePurchases.filter(
      (p) => p.status === 'unlocked'
    ).length;

    return {
      totalStudents: studentOnlyEntries.length,
      activeTodayStudents,
      testsSubmittedToday,
      unlockedCoursesTotal,
    };
  }, [
    enrichedEntries,
    studentOnlyEntries.length,
    testSubmissions,
    coursePurchases,
  ]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enrichedEntries
      .filter((item) => {
        if (activityFilter === 'today' && !item.isActiveToday) return false;
        if (
          gradeFilter !== 'all' &&
          item.entry.role !== 'teacher' &&
          item.entry.gradeLevel !== gradeFilter
        ) {
          return false;
        }
        if (gradeFilter !== 'all' && item.entry.role === 'teacher') {
          return false;
        }
        if (q) {
          const hay = [
            item.entry.displayName,
            item.entry.uid,
            item.entry.currentProfession,
            item.entry.previousProfession,
            formatGradeLevelLabel(item.entry.gradeLevel),
          ]
            .join(' ')
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (a.isActiveToday !== b.isActiveToday) {
          return a.isActiveToday ? -1 : 1;
        }
        const tA = a.latestActivityAt ? new Date(a.latestActivityAt).getTime() : 0;
        const tB = b.latestActivityAt ? new Date(b.latestActivityAt).getTime() : 0;
        return tB - tA;
      });
  }, [enrichedEntries, activityFilter, gradeFilter, searchQuery]);

  const allExpanded =
    filteredEntries.length > 0 &&
    filteredEntries.every((item) => expandedUids[item.entry.uid]);

  const toggleExpandAll = () => {
    if (allExpanded) {
      setExpandedUids({});
      return;
    }
    const next: Record<string, boolean> = {};
    for (const item of filteredEntries) {
      next[item.entry.uid] = true;
    }
    setExpandedUids(next);
  };

  const buildStudentReportText = (
    item: (typeof enrichedEntries)[number]
  ): string => {
    const { entry, subs, todaySubs, purchases, enrolledCourses, avgPct } = item;
    const completionPct = Math.min(
      100,
      Math.round(
        (entry.completedModules / Math.max(1, entry.totalModules)) * 100
      )
    );
    const lines = [
      `Student Profile: ${entry.displayName} (UID: ${entry.uid})`,
      `Role: ${entry.role === 'teacher' ? 'Teacher' : 'Student'} · Class: ${
        entry.role === 'teacher'
          ? 'All Classes'
          : formatGradeLevelLabel(entry.gradeLevel)
      }${
        entry.learningGoal
          ? ` · Path: ${formatLearningGoalLabel(entry.learningGoal)}`
          : ''
      }`,
      `Current Profession: ${entry.currentProfession} · Previous Profession: ${entry.previousProfession}`,
      `Active Today: ${item.isActiveToday ? 'Yes' : 'No'} · Last Updated: ${formatDateTimeLabel(
        item.latestActivityAt
      )}`,
      `Module Progress: ${entry.completedModules}/${entry.totalModules} Completed (${completionPct}%) · Enrolled Class Courses: ${enrolledCourses.length}`,
      `Tests Submitted Today: ${todaySubs.length} · Total Tests: ${subs.length} · Average Score: ${avgPct}%`,
      ...(subs.length > 0
        ? subs
            .slice(0, 8)
            .map(
              (s) =>
                `  - ${isSameLocalDay(s.submittedAt) ? '[TODAY] ' : ''}${
                  s.testTitle
                }: ${s.score}/${s.total} (${s.scorePct}%) · ${
                  s.passed && s.scorePct >= CERTIFICATE_MIN_PASS_PCT
                    ? 'Passed'
                    : 'Needs Review'
                } · ${
                  s.sharedWithStudent ? 'Shared with Student' : 'Pending Share'
                }`
            )
        : ['  - No test submissions recorded yet.']),
      `Course Unlocks/Payments: ${
        purchases.length > 0
          ? purchases
              .map(
                (p) =>
                  `${p.courseTitle} (${formatPriceLabel(p.amount, p.currency)} · ${p.paymentMethod} · ${p.status})`
              )
              .join('; ')
          : 'All free syllabus courses'
      }`,
    ];
    return lines.join('\n');
  };

  const handleCopyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => {
        setCopiedId((prev) => (prev === key ? null : prev));
      }, 2200);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  const handleCopyAllFilteredReport = () => {
    const header = [
      `GYANA PULSE — COMPLETE STUDENT PROFILES & TODAY'S REPORT`,
      `Generated on: ${new Date().toLocaleString()}`,
      `Teacher: ${activeTeacherName}`,
      `Registered Students: ${todayStats.totalStudents} · Active Today: ${todayStats.activeTodayStudents} · Tests Submitted Today: ${todayStats.testsSubmittedToday}`,
      `------------------------------------------------------------`,
    ].join('\n');
    const body = filteredEntries
      .map((item) => buildStudentReportText(item))
      .join('\n\n------------------------------------------------------------\n\n');
    handleCopyText('all', `${header}\n\n${body}`);
  };

  return (
    <section
      aria-label="Teacher Cohort and Student Profile Dossiers"
      className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5 no-print"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-800">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Teacher Console — {activeTeacherName}</span>
            </div>
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Complete Student Profiles &amp; Today&apos;s Activity (All Registered Learners)
            </h2>
            <p className="text-xs text-slate-600">
              Inspect every student&apos;s full profile, enrolled Class 1–10 syllabus progress, tests submitted today, shared marks, and course unlocks.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleExpandAll}
            disabled={filteredEntries.length === 0}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors cursor-pointer disabled:opacity-50 min-h-[36px]"
          >
            {allExpanded ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Collapse All</span>
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Expand All Dossiers</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleCopyAllFilteredReport}
            disabled={filteredEntries.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer disabled:bg-slate-400 min-h-[36px]"
          >
            {copiedId === 'all' ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copied Report</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy All Students Report</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Today & Overall KPI Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70">
          <p className="text-[11px] font-medium text-slate-500">
            Total Registered Students
          </p>
          <p className="text-xl font-bold text-slate-900 tabular-nums mt-0.5">
            {todayStats.totalStudents}
          </p>
        </div>
        <div className="p-3.5 rounded-lg border border-sky-200 bg-sky-50/60">
          <p className="text-[11px] font-medium text-sky-800">
            Active / Updated Today
          </p>
          <p className="text-xl font-bold text-sky-900 tabular-nums mt-0.5">
            {todayStats.activeTodayStudents}
          </p>
        </div>
        <div className="p-3.5 rounded-lg border border-emerald-200 bg-emerald-50/60">
          <p className="text-[11px] font-medium text-emerald-800">
            Tests Submitted Today
          </p>
          <p className="text-xl font-bold text-emerald-900 tabular-nums mt-0.5">
            {todayStats.testsSubmittedToday}
          </p>
        </div>
        <div className="p-3.5 rounded-lg border border-slate-200 bg-slate-50/70">
          <p className="text-[11px] font-medium text-slate-500">
            Paid / Badge Course Unlocks
          </p>
          <p className="text-xl font-bold text-slate-900 tabular-nums mt-0.5">
            {todayStats.unlockedCoursesTotal}
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActivityFilter('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer min-h-[36px] ${
              activityFilter === 'all'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            All Registered ({entries.length})
          </button>
          <button
            type="button"
            onClick={() => setActivityFilter('today')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer min-h-[36px] ${
              activityFilter === 'today'
                ? 'bg-sky-700 text-white border-sky-700'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              Active Today (
              {enrichedEntries.filter((e) => e.isActiveToday).length})
            </span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <select
            aria-label="Filter students by class level"
            value={gradeFilter}
            onChange={(e) => setGradeFilter(e.target.value as GradeLevel)}
            className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600 min-h-[36px]"
          >
            {GRADE_LEVEL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <div className="relative min-w-[220px]">
            <Search
              className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, UID, or profession..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600 min-h-[36px]"
            />
          </div>
        </div>
      </div>

      {/* Student Profile Cards */}
      {filteredEntries.length === 0 ? (
        <div className="p-8 text-center border border-dashed border-slate-300 rounded-xl text-xs text-slate-500">
          {activityFilter === 'today'
            ? 'No student activity recorded today for the selected class/search filter.'
            : 'No registered learners match your current filter.'}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredEntries.map((item) => {
            const {
              entry,
              subs,
              todaySubs,
              purchases,
              isActiveToday,
              latestActivityAt,
              avgPct,
              passedCount,
              enrolledCourses,
            } = item;
            const isTeacherEntry = entry.role === 'teacher';
            const isCurrentTeacher = Boolean(
              teacherUid && entry.uid === teacherUid
            );
            const isExpanded = Boolean(expandedUids[entry.uid]);
            const completionPct = Math.min(
              100,
              Math.round(
                (entry.completedModules / Math.max(1, entry.totalModules)) * 100
              )
            );

            return (
              <div
                key={entry.uid}
                className="border border-slate-200 rounded-xl overflow-hidden bg-white"
              >
                {/* Compact Summary Row */}
                <div className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-slate-50/40">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-slate-900">
                        {entry.displayName}
                      </span>
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-xs font-semibold text-sky-800">
                        {isTeacherEntry
                          ? isCurrentTeacher
                            ? 'Teacher (You) · All Classes'
                            : 'Teacher · All Classes'
                          : formatGradeLevelLabel(entry.gradeLevel)}
                      </span>
                      {!isTeacherEntry && entry.learningGoal && (
                        <>
                          <span className="text-slate-300" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-xs text-slate-600">
                            {formatLearningGoalLabel(entry.learningGoal)}
                          </span>
                        </>
                      )}
                      {isActiveToday && (
                        <>
                          <span className="text-slate-300" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-xs font-semibold text-emerald-700">
                            Active Today
                          </span>
                        </>
                      )}
                    </div>

                    <p className="text-xs text-slate-600">
                      Current: {entry.currentProfession} · Previous:{' '}
                      {entry.previousProfession} · Last Activity:{' '}
                      <span className="font-mono text-[11px] text-slate-700">
                        {formatDateTimeLabel(latestActivityAt)}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <div className="text-right font-mono text-xs text-slate-800 tabular-nums">
                      <div>
                        {entry.completedModules}/{entry.totalModules} Modules (
                        {completionPct}%)
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {todaySubs.length} Today · {subs.length} Total Tests
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopyText(entry.uid, buildStudentReportText(item))
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg cursor-pointer min-h-[34px]"
                    >
                      {copiedId === entry.uid ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedUids((prev) => ({
                          ...prev,
                          [entry.uid]: !prev[entry.uid],
                        }))
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-sky-800 bg-sky-50 hover:bg-sky-100 border border-sky-200 rounded-lg cursor-pointer min-h-[34px]"
                    >
                      <span>{isExpanded ? 'Hide Profile' : 'Full Profile'}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Expanded Complete Student Profile Dossier */}
                {isExpanded && (
                  <div className="p-4 sm:p-5 border-t border-slate-200 space-y-4 bg-white">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                        <p className="font-semibold text-slate-900">
                          Identity &amp; Enrollment
                        </p>
                        <p className="text-slate-600">
                          UID:{' '}
                          <span className="font-mono text-slate-800">
                            {entry.uid}
                          </span>
                        </p>
                        <p className="text-slate-600">
                          Joined:{' '}
                          <span className="font-mono text-slate-800">
                            {formatDateTimeLabel(entry.createdAt)}
                          </span>
                        </p>
                        <p className="text-slate-600">
                          Last Updated:{' '}
                          <span className="font-mono text-slate-800">
                            {formatDateTimeLabel(entry.updatedAt)}
                          </span>
                        </p>
                      </div>

                      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                            <BookOpen className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                            <span>Syllabus Completion</span>
                          </span>
                          <span className="font-mono font-bold text-slate-900 tabular-nums">
                            {completionPct}%
                          </span>
                        </div>
                        <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-sky-700 transition-all duration-300"
                            style={{ width: `${completionPct}%` }}
                          />
                        </div>
                        <p className="text-slate-600 tabular-nums">
                          {entry.completedModules} of {entry.totalModules}{' '}
                          modules completed · {enrolledCourses.length} class
                          courses
                        </p>
                      </div>

                      <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                        <p className="inline-flex items-center gap-1 font-semibold text-slate-900">
                          <ClipboardCheck className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                          <span>Assessment Record</span>
                        </p>
                        <p className="text-slate-600 tabular-nums">
                          Tests Today: <strong className="text-slate-900">{todaySubs.length}</strong> · All Tests:{' '}
                          <strong className="text-slate-900">{subs.length}</strong>
                        </p>
                        <p className="text-slate-600 tabular-nums">
                          Passed (80%+): <strong className="text-emerald-700">{passedCount}</strong> · Avg Score:{' '}
                          <strong className="text-slate-900">{avgPct}%</strong>
                        </p>
                      </div>
                    </div>

                    {/* All Test Submissions (Highlighting Today) */}
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-slate-800">
                        Test Submissions ({subs.length} total · {todaySubs.length}{' '}
                        submitted today)
                      </p>
                      {subs.length === 0 ? (
                        <p className="text-xs text-slate-500">
                          No module, daily, or class test submissions recorded yet for this learner.
                        </p>
                      ) : (
                        <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
                          {subs.slice(0, 12).map((sub) => {
                            const isToday = isSameLocalDay(sub.submittedAt);
                            const passedGate =
                              sub.passed &&
                              sub.scorePct >= CERTIFICATE_MIN_PASS_PCT;
                            return (
                              <div
                                key={sub.submissionId}
                                className="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs bg-white"
                              >
                                <div className="min-w-0 space-y-0.5">
                                  <p className="font-medium text-slate-900 truncate">
                                    {isToday && (
                                      <span className="font-mono text-sky-700 mr-1.5">
                                        [Today]
                                      </span>
                                    )}
                                    {sub.testTitle}
                                  </p>
                                  <p className="text-[11px] text-slate-500">
                                    {sub.testType.toUpperCase()} · Submitted{' '}
                                    {formatDateTimeLabel(sub.submittedAt)}
                                    {sub.courseTitle
                                      ? ` · ${sub.courseTitle}`
                                      : ''}
                                  </p>
                                </div>

                                <div className="flex items-center gap-3 font-mono tabular-nums shrink-0">
                                  <span
                                    className={
                                      passedGate
                                        ? 'font-bold text-emerald-700'
                                        : 'font-bold text-amber-700'
                                    }
                                  >
                                    {sub.score}/{sub.total} ({sub.scorePct}%)
                                  </span>
                                  <span className="text-slate-300" aria-hidden="true">
                                    ·
                                  </span>
                                  <span
                                    className={
                                      sub.sharedWithStudent
                                        ? 'text-emerald-700'
                                        : 'text-slate-500'
                                    }
                                  >
                                    {sub.sharedWithStudent
                                      ? 'Shared'
                                      : 'Pending Share'}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Course Purchases & Unlocks */}
                    {purchases.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800">
                          <CreditCard className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
                          <span>Course Payments &amp; Badge Unlocks ({purchases.length})</span>
                        </p>
                        <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
                          {purchases.map((p) => (
                            <div
                              key={p.purchaseId}
                              className="px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                            >
                              <span className="font-medium text-slate-900">
                                {p.courseTitle}
                              </span>
                              <span className="font-mono text-slate-600 tabular-nums">
                                {formatPriceLabel(p.amount, p.currency)} ·{' '}
                                {p.paymentMethod}
                                {p.utrReference ? ` · UTR ${p.utrReference}` : ''}{' '}
                                · {p.status.toUpperCase()}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
