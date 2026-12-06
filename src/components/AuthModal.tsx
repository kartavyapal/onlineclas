import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Lock,
  LogIn,
  Mail,
  RotateCcw,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import {
  ADULT_SCIENCE_OPTIONS,
  BACKUP_LEVEL_OPTIONS,
  CLASS_ONLY_OPTIONS,
  formatGradeLevelLabel,
  GradeLevel,
  LearningGoal,
} from '../types/course';
import {
  getPasswordStrength,
  isValidAuthEmail,
  parseFirebaseAuthError,
  validateNewPassword,
} from '../utils/authHelpers';

export type AuthModalTab = 'login' | 'signup';

interface AuthModalProps {
  isOpen: boolean;
  initialTab?: AuthModalTab;
  initialGrade?: GradeLevel;
  initialGoal?: LearningGoal;
  busy?: boolean;
  externalError?: string | null;
  onClose: () => void;
  onEmailSignUp: (payload: {
    displayName: string;
    email: string;
    password: string;
    gradeLevel: GradeLevel;
    learningGoal: LearningGoal;
  }) => Promise<void>;
  onEmailSignIn: (payload: { email: string; password: string }) => Promise<void>;
  onSendPasswordReset: (email: string) => Promise<void>;
  onGoogleSignIn: (
    preferredGradeLevel?: GradeLevel,
    preferredLearningGoal?: LearningGoal
  ) => void;
}

const isBackupLevel = (g: GradeLevel) =>
  g === 'fresher' || g === 'intermediate' || g === 'professional';

const isSchoolClass = (g: GradeLevel) => g.startsWith('class-');

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialTab = 'login',
  initialGrade = 'class-10',
  initialGoal = 'studying_in_class',
  busy = false,
  externalError = null,
  onClose,
  onEmailSignUp,
  onEmailSignIn,
  onSendPasswordReset,
  onGoogleSignIn,
}) => {
  const [activeTab, setActiveTab] = useState<AuthModalTab>(initialTab);
  const [resetMode, setResetMode] = useState(false);

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [selectedGoal, setSelectedGoal] = useState<LearningGoal>(initialGoal);
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(() => {
    if (initialGoal === 'adult_science') return 'adult-science';
    if (initialGoal === 'backup') {
      return isBackupLevel(initialGrade) ? initialGrade : 'fresher';
    }
    return isSchoolClass(initialGrade) ? initialGrade : 'class-10';
  });

  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [suggestLoginSwitch, setSuggestLoginSwitch] = useState(false);
  const [suggestSignupSwitch, setSuggestSignupSwitch] = useState(false);
  const [resetSuccessMsg, setResetSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(initialTab);
    setResetMode(false);
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setShowConfirmPassword(false);
    setLocalError(null);
    setSuggestLoginSwitch(false);
    setSuggestSignupSwitch(false);
    setResetSuccessMsg(null);
    setSelectedGoal(initialGoal);
    if (initialGoal === 'adult_science') {
      setSelectedGrade('adult-science');
    } else if (initialGoal === 'backup') {
      setSelectedGrade(isBackupLevel(initialGrade) ? initialGrade : 'fresher');
    } else {
      setSelectedGrade(isSchoolClass(initialGrade) ? initialGrade : 'class-10');
    }
  }, [isOpen, initialTab, initialGrade, initialGoal]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !busy && !submitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, busy, submitting, onClose]);

  if (!isOpen) return null;

  const isWorking = busy || submitting;
  const displayedError = localError || externalError;
  const passwordStrength = getPasswordStrength(password);

  const switchTab = (next: AuthModalTab) => {
    setActiveTab(next);
    setResetMode(false);
    setPassword('');
    setConfirmPassword('');
    setLocalError(null);
    setSuggestLoginSwitch(false);
    setSuggestSignupSwitch(false);
    setResetSuccessMsg(null);
  };

  const handleSelectGoal = (nextGoal: LearningGoal) => {
    setSelectedGoal(nextGoal);
    if (nextGoal === 'adult_science') {
      setSelectedGrade('adult-science');
    } else if (nextGoal === 'backup') {
      if (!isBackupLevel(selectedGrade)) {
        setSelectedGrade('fresher');
      }
    } else if (!isSchoolClass(selectedGrade)) {
      setSelectedGrade('class-10');
    }
  };

  const levelOptions =
    selectedGoal === 'adult_science'
      ? ADULT_SCIENCE_OPTIONS
      : selectedGoal === 'backup'
      ? BACKUP_LEVEL_OPTIONS
      : CLASS_ONLY_OPTIONS;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setSuggestLoginSwitch(false);
    setSuggestSignupSwitch(false);
    setResetSuccessMsg(null);

    const cleanedEmail = email.trim().toLowerCase();
    if (!isValidAuthEmail(cleanedEmail)) {
      setLocalError('Please enter a valid email address.');
      return;
    }

    if (resetMode) {
      setSubmitting(true);
      try {
        await onSendPasswordReset(cleanedEmail);
        setResetSuccessMsg(
          `Password reset link sent to ${cleanedEmail}. Check your inbox (and spam folder), set your new password, and log back in here.`
        );
      } catch (err) {
        const parsed = parseFirebaseAuthError(err);
        setLocalError(parsed.message);
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (!password) {
      setLocalError('Please enter your password to log in.');
      return;
    }

    setSubmitting(true);
    try {
      await onEmailSignIn({ email: cleanedEmail, password });
      setPassword('');
      onClose();
    } catch (err) {
      const parsed = parseFirebaseAuthError(err);
      setLocalError(parsed.message);
      setSuggestSignupSwitch(Boolean(parsed.suggestSignup));
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setSuggestLoginSwitch(false);
    setSuggestSignupSwitch(false);
    setResetSuccessMsg(null);

    const cleanedName = displayName.trim();
    const cleanedEmail = email.trim().toLowerCase();

    if (cleanedName.length < 2) {
      setLocalError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!isValidAuthEmail(cleanedEmail)) {
      setLocalError('Please enter a valid email address.');
      return;
    }
    const pwdCheck = validateNewPassword(password, confirmPassword);
    if (!pwdCheck.valid) {
      setLocalError(pwdCheck.error || 'Please choose a stronger password.');
      return;
    }

    setSubmitting(true);
    try {
      await onEmailSignUp({
        displayName: cleanedName,
        email: cleanedEmail,
        password,
        gradeLevel: selectedGrade,
        learningGoal: selectedGoal,
      });
      setPassword('');
      setConfirmPassword('');
      onClose();
    } catch (err) {
      const parsed = parseFirebaseAuthError(err);
      setLocalError(parsed.message);
      setSuggestLoginSwitch(Boolean(parsed.suggestLogin));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-xl space-y-5 my-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-800">
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
              <span>Gyana Pulse · Password &amp; Account Portal</span>
            </div>
            <h2
              id="auth-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-slate-900"
            >
              {resetMode
                ? 'Reset Your Password'
                : activeTab === 'login'
                ? 'Login with Your Password'
                : 'Create Your Password & Account'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {resetMode
                ? 'Enter your registered email to receive a password reset link.'
                : activeTab === 'login'
                ? 'अपना ईमेल और पासवर्ड डालकर फिर से लॉगिन करें। Enter your email and password to sign back in.'
                : 'खुद का पासवर्ड बनाएं ताकि लॉग आउट करने के बाद भी आप आसानी से लॉगिन कर सकें।'}
            </p>
          </div>

          <button
            type="button"
            disabled={isWorking}
            onClick={onClose}
            aria-label="Close login dialog"
            className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Mode Switch Tabs */}
        <div
          role="tablist"
          aria-label="Account mode"
          className="grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-100 p-1 gap-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'login'}
            disabled={isWorking}
            onClick={() => switchTab('login')}
            className={`inline-flex items-center justify-center gap-1.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
              activeTab === 'login'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <KeyRound className="w-4 h-4" aria-hidden="true" />
            <span>Login (Password)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'signup'}
            disabled={isWorking}
            onClick={() => switchTab('signup')}
            className={`inline-flex items-center justify-center gap-1.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
              activeTab === 'signup'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserPlus className="w-4 h-4" aria-hidden="true" />
            <span>Create Password</span>
          </button>
        </div>

        {/* Feedback Banners */}
        {displayedError && (
          <div
            role="alert"
            className="flex flex-col gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-900"
          >
            <div className="flex items-start gap-2">
              <AlertCircle
                className="w-4 h-4 shrink-0 mt-0.5 text-red-700"
                aria-hidden="true"
              />
              <span>{displayedError}</span>
            </div>
            {suggestLoginSwitch && (
              <button
                type="button"
                onClick={() => switchTab('login')}
                className="self-start text-xs font-semibold text-sky-800 hover:underline cursor-pointer"
              >
                Switch to Login with Password →
              </button>
            )}
            {suggestSignupSwitch && (
              <button
                type="button"
                onClick={() => switchTab('signup')}
                className="self-start text-xs font-semibold text-sky-800 hover:underline cursor-pointer"
              >
                Create a New Password Account →
              </button>
            )}
          </div>
        )}

        {resetSuccessMsg && (
          <div
            role="status"
            className="flex items-start gap-2 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900"
          >
            <CheckCircle2
              className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700"
              aria-hidden="true"
            />
            <span>{resetSuccessMsg}</span>
          </div>
        )}

        {/* LOGIN TAB */}
        {activeTab === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-1">
              <label
                htmlFor="auth-login-email"
                className="block text-xs font-semibold text-slate-700"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="auth-login-email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
              </div>
            </div>

            {!resetMode && (
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="auth-login-password"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Password (पासवर्ड)
                  </label>
                  <button
                    type="button"
                    disabled={isWorking}
                    onClick={() => {
                      setResetMode(true);
                      setLocalError(null);
                      setResetSuccessMsg(null);
                    }}
                    className="text-xs font-medium text-sky-700 hover:text-sky-900 hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <Lock
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="auth-login-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    maxLength={128}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-10 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-2.5 pt-1">
              <button
                type="submit"
                disabled={isWorking}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-400 rounded-lg transition-colors cursor-pointer min-h-[44px]"
              >
                <LogIn className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isWorking
                    ? resetMode
                      ? 'Sending Reset Email...'
                      : 'Logging In...'
                    : resetMode
                    ? 'Send Password Reset Link'
                    : 'Login with Password'}
                </span>
              </button>

              {resetMode && (
                <button
                  type="button"
                  disabled={isWorking}
                  onClick={() => {
                    setResetMode(false);
                    setLocalError(null);
                    setResetSuccessMsg(null);
                  }}
                  className="w-full py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  ← Back to Password Login
                </button>
              )}
            </div>
          </form>
        ) : (
          /* SIGN UP (CREATE PASSWORD) TAB */
          <form onSubmit={handleSignupSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label
                  htmlFor="auth-signup-name"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Full Name
                </label>
                <input
                  id="auth-signup-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={120}
                  autoComplete="name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="auth-signup-email"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Email Address
                </label>
                <input
                  id="auth-signup-email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label
                  htmlFor="auth-signup-password"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Create Password (पासवर्ड बनाएं)
                </label>
                <div className="relative">
                  <input
                    id="auth-signup-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    maxLength={128}
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min. 6 characters"
                    className="w-full pl-3.5 pr-9 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {password.length > 0 && (
                  <p
                    className={`text-[11px] font-medium ${
                      passwordStrength === 'strong'
                        ? 'text-emerald-700'
                        : passwordStrength === 'good'
                        ? 'text-sky-700'
                        : 'text-amber-700'
                    }`}
                  >
                    Strength:{' '}
                    {passwordStrength === 'strong'
                      ? 'Strong'
                      : passwordStrength === 'good'
                      ? 'Good'
                      : password.length < 6
                      ? 'Need at least 6 characters'
                      : 'Basic (add numbers/letters to strengthen)'}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="auth-signup-confirm"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="auth-signup-confirm"
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    maxLength={128}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full pl-3.5 pr-9 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={
                      showConfirmPassword
                        ? 'Hide confirm password'
                        : 'Show confirm password'
                    }
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                {confirmPassword.length > 0 && (
                  <p
                    className={`text-[11px] font-medium ${
                      password === confirmPassword
                        ? 'text-emerald-700'
                        : 'text-red-700'
                    }`}
                  >
                    {password === confirmPassword
                      ? 'Passwords match'
                      : 'Passwords do not match'}
                  </p>
                )}
              </div>
            </div>

            {/* Learning Path & Class */}
            <fieldset className="space-y-2">
              <legend className="text-xs font-semibold text-slate-700">
                1. Choose Your Learning Path
              </legend>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  disabled={isWorking}
                  aria-pressed={selectedGoal === 'studying_in_class'}
                  onClick={() => handleSelectGoal('studying_in_class')}
                  className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer space-y-0.5 ${
                    selectedGoal === 'studying_in_class'
                      ? 'bg-sky-50 border-sky-700 text-slate-900'
                      : 'bg-white border-slate-300 hover:border-sky-600 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1 text-xs font-semibold text-slate-900">
                    <BookOpen className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                    <span>Class 1–10</span>
                  </div>
                </button>

                <button
                  type="button"
                  disabled={isWorking}
                  aria-pressed={selectedGoal === 'adult_science'}
                  onClick={() => handleSelectGoal('adult_science')}
                  className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer space-y-0.5 ${
                    selectedGoal === 'adult_science'
                      ? 'bg-sky-50 border-sky-700 text-slate-900'
                      : 'bg-white border-slate-300 hover:border-sky-600 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1 text-xs font-semibold text-slate-900">
                    <Sparkles className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                    <span>Adult Science</span>
                  </div>
                </button>

                <button
                  type="button"
                  disabled={isWorking}
                  aria-pressed={selectedGoal === 'backup'}
                  onClick={() => handleSelectGoal('backup')}
                  className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer space-y-0.5 ${
                    selectedGoal === 'backup'
                      ? 'bg-sky-50 border-sky-700 text-slate-900'
                      : 'bg-white border-slate-300 hover:border-sky-600 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1 text-xs font-semibold text-slate-900">
                    <RotateCcw className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                    <span>Backup</span>
                  </div>
                </button>
              </div>
            </fieldset>

            {selectedGoal !== 'adult_science' && (
              <fieldset className="space-y-2">
                <legend className="text-xs font-semibold text-slate-700">
                  {selectedGoal === 'backup'
                    ? '2. Select Backup Level'
                    : '2. Select Your Class'}
                </legend>
                <div
                  className={`grid gap-1.5 ${
                    selectedGoal === 'backup'
                      ? 'grid-cols-3'
                      : 'grid-cols-4 sm:grid-cols-5'
                  }`}
                >
                  {levelOptions.map((opt) => {
                    const isSelected = selectedGrade === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        disabled={isWorking}
                        aria-pressed={isSelected}
                        onClick={() => setSelectedGrade(opt.value)}
                        className={`px-2 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-sky-700 text-white border-sky-700'
                            : 'bg-white text-slate-800 border-slate-300 hover:border-sky-600 hover:bg-sky-50/60'
                        }`}
                      >
                        {opt.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            )}

            <button
              type="submit"
              disabled={isWorking}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-sky-700 hover:bg-sky-800 disabled:bg-slate-400 rounded-lg transition-colors cursor-pointer min-h-[44px]"
            >
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              <span>
                {isWorking
                  ? 'Creating Account...'
                  : `Create Account & Enter (${formatGradeLevelLabel(selectedGrade)})`}
              </span>
            </button>
          </form>
        )}

        {/* Secondary Google Option */}
        <div className="pt-3 border-t border-slate-200 space-y-2.5">
          <button
            type="button"
            disabled={isWorking}
            onClick={() => {
              onClose();
              onGoogleSignIn(
                activeTab === 'signup' ? selectedGrade : undefined,
                activeTab === 'signup' ? selectedGoal : undefined
              );
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors cursor-pointer min-h-[40px]"
          >
            <LogIn className="w-4 h-4 text-slate-600" aria-hidden="true" />
            <span>
              {activeTab === 'login'
                ? 'Or Sign In with Google (Teacher / Student)'
                : 'Or Sign Up with Google'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
