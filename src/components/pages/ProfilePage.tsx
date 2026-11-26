import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  History,
  LogIn,
  LogOut,
  Mail,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  EmailAccountRecord,
  SOLE_TEACHER_NAME,
  UserProfileData,
} from '../../types/course';

interface ProfilePageProps {
  profile: UserProfileData;
  emailAccounts: EmailAccountRecord[];
  isSignedIn: boolean;
  authReady: boolean;
  authBusy: boolean;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onSaveProfile: (updates: {
    displayName: string;
    currentProfession: string;
    previousProfession: string;
  }) => Promise<void>;
  onAddEmail: (
    email: string,
    label: string,
    setAsActive: boolean
  ) => Promise<void>;
  onSetActiveEmail: (emailId: string) => Promise<void>;
  onDeleteEmail: (emailId: string) => Promise<void>;
}

const CURRENT_PROFESSION_SUGGESTIONS = [
  'Software Engineer',
  'College Student',
  'Medical Aspirant',
  'Data Analyst',
  'Working Professional',
];

const PREVIOUS_PROFESSION_SUGGESTIONS = [
  'High School Student',
  'Mechanical Engineer',
  'Banking Associate',
  'Fresher / None',
  'Operations Executive',
];

export const ProfilePage: React.FC<ProfilePageProps> = ({
  profile,
  emailAccounts,
  isSignedIn,
  authReady,
  authBusy,
  onSignIn,
  onSignOut,
  onSaveProfile,
  onAddEmail,
  onSetActiveEmail,
  onDeleteEmail,
}) => {
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [currentProfession, setCurrentProfession] = useState(
    profile.currentProfession
  );
  const [previousProfession, setPreviousProfession] = useState(
    profile.previousProfession
  );
  const [newEmail, setNewEmail] = useState('');
  const [newLabel, setNewLabel] = useState('Work');
  const [savingProfile, setSavingProfile] = useState(false);
  const [addingEmail, setAddingEmail] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    setDisplayName(profile.displayName);
    setCurrentProfession(profile.currentProfession);
    setPreviousProfession(profile.previousProfession);
  }, [profile]);

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);
    if (
      !displayName.trim() ||
      !currentProfession.trim() ||
      !previousProfession.trim()
    ) {
      setErrorMessage(
        'Name, Current Profession, and Previous Profession are all required.'
      );
      return;
    }
    setSavingProfile(true);
    try {
      await onSaveProfile({
        displayName: displayName.trim(),
        currentProfession: currentProfession.trim(),
        previousProfession: previousProfession.trim(),
      });
      setStatusMessage('Role & profession details saved.');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to save profile details.'
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const handleAddEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);
    const cleaned = newEmail.trim().toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(cleaned)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (
      cleaned === profile.email.toLowerCase() ||
      emailAccounts.some((a) => a.email.toLowerCase() === cleaned)
    ) {
      setErrorMessage('This email ID is already added to your account.');
      return;
    }
    setAddingEmail(true);
    try {
      await onAddEmail(
        cleaned,
        newLabel.trim() || 'Alternate',
        emailAccounts.length === 0
      );
      setNewEmail('');
      setStatusMessage(`Added email ID: ${cleaned}`);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to add email ID.'
      );
    } finally {
      setAddingEmail(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500">
            Sole Course Teacher: {SOLE_TEACHER_NAME} · All other learners hold Student role
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Account, Role, Professions &amp; Email IDs
          </h1>
        </div>

        <div>
          {isSignedIn ? (
            <button
              type="button"
              disabled={authBusy}
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer min-h-[40px]"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={!authReady || authBusy}
              onClick={onSignIn}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 rounded-lg transition-colors cursor-pointer min-h-[40px]"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>{authBusy ? 'Signing In...' : 'Sign In with Google'}</span>
            </button>
          )}
        </div>
      </div>

      {errorMessage && (
        <div className="flex items-start gap-2.5 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-900">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}
      {statusMessage && (
        <div className="flex items-start gap-2.5 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-900">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" aria-hidden="true" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Role Banner */}
      <div className="p-5 bg-white border border-slate-200 rounded-xl flex items-start gap-3">
        <ShieldCheck
          className={`w-5 h-5 shrink-0 mt-0.5 ${
            profile.role === 'teacher' ? 'text-sky-700' : 'text-slate-700'
          }`}
          aria-hidden="true"
        />
        <div className="space-y-0.5 text-sm">
          <p className="font-semibold text-slate-900">
            Assigned Role:{' '}
            {profile.role === 'teacher'
              ? `Teacher (${SOLE_TEACHER_NAME})`
              : 'Student'}
          </p>
          <p className="text-xs text-slate-600 leading-relaxed">
            {profile.role === 'teacher'
              ? 'You are authenticated as the sole designated Teacher for LuminaCourse. You can upload courses, add lecture videos, and delete modules.'
              : `Course policy restricts Teacher permissions strictly to ${SOLE_TEACHER_NAME}. Your account role is Student.`}
          </p>
        </div>
      </div>

      {/* Profession & Background Form */}
      <form
        onSubmit={handleProfileSubmit}
        className="bg-white border border-slate-200 rounded-xl p-6 space-y-5"
      >
        <h2 className="font-display text-lg font-semibold text-slate-900">
          Profession &amp; Background
        </h2>

        <div>
          <label
            htmlFor="prof-display-name"
            className="block text-xs font-semibold text-slate-700 mb-1"
          >
            Full Name
          </label>
          <input
            id="prof-display-name"
            type="text"
            maxLength={120}
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label
              htmlFor="prof-current"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"
            >
              <Briefcase className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              <span>Current Profession</span>
            </label>
            <input
              id="prof-current"
              type="text"
              maxLength={100}
              value={currentProfession}
              onChange={(e) => setCurrentProfession(e.target.value)}
              placeholder="e.g. Software Engineer"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
            <div className="flex flex-wrap gap-1.5">
              {CURRENT_PROFESSION_SUGGESTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCurrentProfession(item)}
                  className="text-[11px] px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded cursor-pointer transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="prof-previous"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700"
            >
              <History className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              <span>Previous Profession</span>
            </label>
            <input
              id="prof-previous"
              type="text"
              maxLength={100}
              value={previousProfession}
              onChange={(e) => setPreviousProfession(e.target.value)}
              placeholder="e.g. Mechanical Engineer"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
            <div className="flex flex-wrap gap-1.5">
              {PREVIOUS_PROFESSION_SUGGESTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPreviousProfession(item)}
                  className="text-[11px] px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded cursor-pointer transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-slate-200">
          <button
            type="submit"
            disabled={savingProfile}
            className="px-4 py-2 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-300 rounded-lg transition-colors cursor-pointer min-h-[40px]"
          >
            {savingProfile ? 'Saving...' : 'Save Profession Details'}
          </button>
        </div>
      </form>

      {/* Multiple Email IDs */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="space-y-1">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Multiple Email IDs
          </h2>
          <p className="text-xs text-slate-600">
            {isSignedIn
              ? 'Add multiple email IDs (Work, College, Personal) linked to your account. You can also sign out and switch Google accounts anytime.'
              : 'Add multiple email IDs for your local session, or sign in with Google to save them permanently to your account.'}
          </p>
        </div>

        <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 flex items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2.5 min-w-0">
              <Mail className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
              <span className="font-mono text-xs text-slate-900 truncate">
                {profile.email || 'guest@local.session'}
              </span>
            </div>
            <span className="text-xs font-medium text-slate-600 whitespace-nowrap shrink-0">
              {isSignedIn ? 'Primary Google Auth' : 'Guest Session'}
            </span>
          </div>

          {emailAccounts.map((acc) => (
            <div
              key={acc.emailId}
              className="px-4 py-3 bg-white flex flex-wrap items-center justify-between gap-3 text-sm"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="w-4 h-4 text-sky-700 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-mono text-xs text-slate-900 truncate">
                    {acc.email}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {acc.label}
                    {acc.isActiveContact ? ' · Active Contact Email' : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {!acc.isActiveContact && (
                  <button
                    type="button"
                    onClick={() => onSetActiveEmail(acc.emailId)}
                    className="px-2.5 py-1 text-xs font-medium text-sky-700 hover:bg-sky-50 border border-sky-200 rounded cursor-pointer transition-colors"
                  >
                    Set Active
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onDeleteEmail(acc.emailId)}
                  className="p-1.5 text-slate-500 hover:text-red-700 rounded cursor-pointer transition-colors"
                  aria-label={`Remove ${acc.email}`}
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleAddEmailSubmit}
          className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3"
        >
          <div className="flex-1">
            <label
              htmlFor="add-email-input"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              New Email ID
            </label>
            <input
              id="add-email-input"
              type="email"
              maxLength={254}
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
          </div>

          <div className="sm:w-36">
            <label
              htmlFor="add-email-label"
              className="block text-xs font-semibold text-slate-700 mb-1"
            >
              Label
            </label>
            <select
              id="add-email-label"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
            >
              <option value="Work">Work</option>
              <option value="College">College</option>
              <option value="Personal">Personal</option>
              <option value="Alternate">Alternate</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={addingEmail}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 rounded-lg transition-colors whitespace-nowrap cursor-pointer min-h-[40px]"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{addingEmail ? 'Adding...' : 'Add Email ID'}</span>
          </button>
        </form>
      </section>
    </div>
  );
};
