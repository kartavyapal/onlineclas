export interface ParsedAuthError {
  message: string;
  suggestLogin?: boolean;
  suggestSignup?: boolean;
  needsConsoleEnable?: boolean;
}

export function isValidAuthEmail(raw: string): boolean {
  const cleaned = raw.trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleaned) && cleaned.length <= 254;
}

export function validateNewPassword(
  password: string,
  confirmPassword: string
): { valid: boolean; error?: string; strength: 'weak' | 'good' | 'strong' } {
  if (!password || password.length < 6) {
    return {
      valid: false,
      error: 'Password must be at least 6 characters long.',
      strength: 'weak',
    };
  }
  if (password.length > 128) {
    return {
      valid: false,
      error: 'Password must be 128 characters or fewer.',
      strength: 'weak',
    };
  }
  if (password !== confirmPassword) {
    return {
      valid: false,
      error: 'Passwords do not match. Please enter the same password twice.',
      strength: getPasswordStrength(password),
    };
  }
  return {
    valid: true,
    strength: getPasswordStrength(password),
  };
}

export function getPasswordStrength(
  password: string
): 'weak' | 'good' | 'strong' {
  if (!password || password.length < 6) return 'weak';
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;
  if (score >= 3) return 'strong';
  if (score >= 1) return 'good';
  return 'weak';
}

export function parseFirebaseAuthError(err: unknown): ParsedAuthError {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: string }).code)
      : '';
  const fallback =
    err instanceof Error && err.message
      ? err.message
      : 'Authentication failed. Please check your details and try again.';

  switch (code) {
    case 'auth/email-already-in-use':
      return {
        message:
          'An account with this email already exists. Switch to Login and enter your password.',
        suggestLogin: true,
      };
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return {
        message:
          'Incorrect email or password. Please check your password or click "Forgot Password?".',
      };
    case 'auth/user-not-found':
      return {
        message:
          'No account found with this email. Create a new password account first.',
        suggestSignup: true,
      };
    case 'auth/invalid-email':
      return {
        message: 'Please enter a valid email address.',
      };
    case 'auth/weak-password':
      return {
        message: 'Password must be at least 6 characters long.',
      };
    case 'auth/missing-password':
      return {
        message: 'Please enter your password to continue.',
      };
    case 'auth/too-many-requests':
      return {
        message:
          'Too many login attempts. Please wait a minute and try again.',
      };
    case 'auth/operation-not-allowed':
      return {
        message:
          'Email/Password sign-in needs to be enabled once in Firebase Console (Authentication -> Sign-in method -> Email/Password -> Enable).',
        needsConsoleEnable: true,
      };
    case 'auth/requires-recent-login':
      return {
        message:
          'For security, please re-enter your current password or log out and log back in before updating your password.',
      };
    case 'auth/provider-already-linked':
      return {
        message:
          'A password is already set on this account. You can change it below.',
      };
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return {
        message: 'Google sign-in window was closed before completing.',
      };
    case 'auth/unauthorized-domain':
      return {
        message:
          'This domain is not authorized in Firebase Console > Authentication > Settings > Authorized domains.',
      };
    default:
      return { message: fallback };
  }
}
