import React from 'react';
import { Users, ShieldCheck } from 'lucide-react';
import {
  formatGradeLevelLabel,
  formatLearningGoalLabel,
  SOLE_TEACHER_NAME,
  StudentDirectoryRecord,
} from '../types/course';

interface TeacherDirectorySectionProps {
  entries: StudentDirectoryRecord[];
  activeTeacherName?: string;
  teacherUid?: string;
}

export const TeacherDirectorySection: React.FC<TeacherDirectorySectionProps> = ({
  entries,
  activeTeacherName = SOLE_TEACHER_NAME,
  teacherUid,
}) => {
  return (
    <section
      aria-label="Teacher Cohort Overview"
      className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4 no-print"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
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
              Enrolled Learners, Classes, Roles &amp; Professions
            </h2>
          </div>
        </div>
        <span className="text-xs font-mono text-slate-600 tabular-nums">
          {entries.length} Registered Learner{entries.length === 1 ? '' : 's'}
        </span>
      </div>

      <div className="overflow-x-auto border border-slate-200 rounded-lg">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <th className="py-2.5 px-4">Learner</th>
              <th className="py-2.5 px-4">Class / Level</th>
              <th className="py-2.5 px-4">Role</th>
              <th className="py-2.5 px-4">Current Profession</th>
              <th className="py-2.5 px-4">Previous Profession</th>
              <th className="py-2.5 px-4 text-right">Course Progress</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {entries.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-6 px-4 text-center text-xs text-slate-500">
                  No enrolled learners recorded yet.
                </td>
              </tr>
            ) : (
              entries.map((entry) => {
                const isTeacherEntry = entry.role === 'teacher';
                const isCurrentTeacher = Boolean(teacherUid && entry.uid === teacherUid);
                return (
                <tr key={entry.uid} className="hover:bg-slate-50/60">
                  <td className="py-3 px-4 font-medium text-slate-900">
                    {entry.displayName}
                  </td>
                  <td className="py-3 px-4 text-xs font-medium text-sky-800 whitespace-nowrap">
                    {isTeacherEntry ? (
                      'All Classes'
                    ) : (
                      <div>
                        <span>{formatGradeLevelLabel(entry.gradeLevel)}</span>
                        {entry.learningGoal && (
                          <p className="text-[11px] font-normal text-slate-500">
                            {formatLearningGoalLabel(entry.learningGoal)}
                          </p>
                        )}
                      </div>
                    )}
                  </td>
                  <td className="py-3 px-4 text-xs font-semibold text-slate-700">
                    {isTeacherEntry
                      ? isCurrentTeacher
                        ? 'Teacher (You)'
                        : 'Teacher'
                      : 'Student'}
                  </td>
                  <td className="py-3 px-4 text-slate-700">
                    {entry.currentProfession}
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {entry.previousProfession}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-xs text-slate-800 tabular-nums">
                    {entry.completedModules}/{entry.totalModules} Passed
                  </td>
                </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

