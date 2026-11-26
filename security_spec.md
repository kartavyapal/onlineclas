# Security Specification — LuminaCourse Firestore Rules

## Data Invariants
1. Only one user (`request.auth.token.email == 'kartavyapal251@gmail.com' && request.auth.token.email_verified == true`) can ever hold `role == 'teacher'` (Kartavya Pal). All other users are strictly enforced to `role == 'student'`.
2. Private PII (`/users/{userId}/private/profile` and `/users/{userId}/emailAccounts/{emailId}`) is readable and writable strictly by the verified owner (`request.auth.uid == userId`).
3. Non-PII learner directory entries (`/studentDirectory/{userId}`) store display name, role, current profession, previous profession, and completion counts (no emails), readable by the owner or the sole teacher (`isTeacher()`).
4. Every write validates strict key allowlists (`hasAll`/`hasOnly`), field types/lengths, immutable identity/creation timestamps, and `request.time`.
5. Shared courses (`/courses/{courseId}`), course modules (`/courseModules/{moduleId}`), live online classes (`/liveClasses/{classId}`), and curriculum settings (`/courseSettings/hiddenBuiltIns`) are writable strictly by `isTeacher()` (Kartavya Pal) and readable by verified users.
6. Course prices and live class prices are bounded numbers (`0` to `1,000,000`) with strict currency allowlists (`INR`, `USD`, `EUR`), and live class URLs strictly enforce `https://` to prevent script-scheme injection.

## Dirty Dozen Adversarial Payloads (Expected: PERMISSION_DENIED)
1. Student self-assigning `role: 'teacher'` in `/users/u2/private/profile`.
2. Student self-assigning `role: 'teacher'` in `/studentDirectory/u2`.
3. Non-teacher reading `/studentDirectory` list query.
4. Teacher or other user reading `/users/u2/emailAccounts` (PII isolation breach).
5. Unverified email user (`email_verified: false`) forging teacher email.
6. Shadow update injecting `isAdmin: true` into `/users/u2/private/profile`.
7. Creating an email account with invalid format or > 254 chars.
8. Student attempting to create, update price on, or delete `/courses/{courseId}`, `/courseModules/{moduleId}`, or `/liveClasses/{classId}`.
9. Student attempting to modify `/courseSettings/hiddenBuiltIns`.
10. Injecting a negative price (`-10`) or unsupported `javascript:` `streamUrl` into `/liveClasses/{classId}`.
11. Unbounded `hiddenIds` array (> 20) in `/courseSettings/hiddenBuiltIns`.
12. Client-forged timestamp on `createdAt` or `updatedAt`.
