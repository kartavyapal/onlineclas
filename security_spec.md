# Security Specification — LuminaCourse Firestore Rules

## Data Invariants
1. `kartavyapal251@gmail.com` (Kartavya Pal) is the permanent Primary Teacher (`isPrimaryTeacher()`). Additional verified users may hold `role == 'teacher'` if and only if their lowercase email is listed in `/courseSettings/teacherRole.teacherEmails` (bounded list, max 25). Legacy transfer-power demotion is permanently removed: appointing a teacher never demotes the appointing teacher or `kartavyapal251@gmail.com`. All other users (including Email/Password accounts with `email_verified == false`) are strictly enforced to `role == 'student'`.
2. Private PII (`/users/{userId}/private/profile` and `/users/{userId}/emailAccounts/{emailId}`) is readable and writable strictly by the authenticated owner (`isOwner(userId)` via `isAuthenticatedAccount()`, supporting verified Google users and Firebase Email/Password users; plaintext passwords are never stored in Firestore).
3. Non-PII learner directory entries (`/studentDirectory/{userId}`) store display name, role, current profession, previous profession, optional `gradeLevel` (`all`, `fresher`, `intermediate`, `professional`, `class-1`..`class-10`, `adult-science`), optional `learningGoal` (`studying_in_class` | `backup` | `adult_science`), and completion counts (no emails), readable by the owner or an active verified teacher (`isTeacher()`).
4. Every write validates strict key allowlists (`hasAll`/`hasOnly`), field types/lengths, immutable identity/creation timestamps, and `request.time`.
5. Published non-PII catalog documents (`/courses/{courseId}`, `/liveClasses/{classId}` with `isPublished == true`) and `/courseSettings/hiddenBuiltIns` are publicly readable so guest visitors see the advertisement showcase; `/courseModules/{moduleId}` and `/assessments/{assessmentId}` require `isAuthenticatedAccount()`; all writes to courses, modules, live classes, and assessments remain strictly gated to `isTeacher()` (`isVerifiedUser()` required).
6. `/courseSettings/teacherRole` is readable only by authenticated users (`isAuthenticatedAccount()`) via `get` (no `list`) and writable only by an active verified teacher (`isTeacher()`), while strictly requiring `'kartavyapal251@gmail.com'` and the caller's own email to remain in `teacherEmails`.
7. Course prices and live class prices are bounded numbers (`0` to `1,000,000`) with strict currency allowlists (`INR`, `USD`, `EUR`), and live class URLs strictly enforce `https://` to prevent script-scheme injection.
8. Class 1–10, Backup, Adult Simple Science, and Module assessments (`/assessments/{assessmentId}`) validate `gradeLevel`, `frequency` (`daily` | `class` | `module`), optional `moduleId`, `passingScorePct` (1–100), and non-empty `questions` list; students cannot create, edit, or delete assessments.
9. Student test submissions (`/testSubmissions/{submissionId}`) store non-PII test scores (`score`, `total`, `scorePct`, `passed`) created strictly by the owning authenticated student (`studentUid == request.auth.uid`, with `sharedWithStudent == false` enforced on creation). Only active verified Teachers (`isTeacher()`) can read all submissions and toggle/update `sharedWithStudent`, `teacherNote`, `sharedBy`, and `sharedAt`, while raw student scores remain immutable.

## Dirty Dozen Adversarial Payloads (Expected: PERMISSION_DENIED)
1. Student self-assigning `role: 'teacher'` in `/users/u2/private/profile`.
2. Student self-assigning `role: 'teacher'` in `/studentDirectory/u2`.
3. Non-teacher writing to `/courseSettings/teacherRole` to hijack teacher permissions.
4. Non-teacher reading `/studentDirectory` list query.
5. Teacher or other user reading `/users/u2/emailAccounts` (PII isolation breach).
6. Unverified Email/Password user (`email_verified: false`, `sign_in_provider: 'password'`) attempting teacher actions or forging teacher email.
7. Shadow update injecting `isAdmin: true` into `/users/u2/private/profile`.
8. Unauthenticated visitor attempting `get` on `/courseSettings/teacherRole` or `/assessments/a1`.
9. Student attempting to create, update, or delete `/courses/{courseId}`, `/courseModules/{moduleId}`, `/liveClasses/{classId}`, or `/assessments/{assessmentId}`.
10. Student creating `/testSubmissions/sub1` with `sharedWithStudent: true` or updating/modifying their own `score` or reading another student's submission.
11. Injecting an invalid `gradeLevel` (`class-99`), negative price (`-10`), or `javascript:` `streamUrl`.
12. Client-forged timestamp on `createdAt` or `updatedAt`.
13. Student modifying `/courseSettings/paymentConfig` to divert UPI payments to their own UPI ID.
14. Student updating a `revoked` `/coursePurchases/{purchaseId}` record back to `status: 'unlocked'` or reading another student's purchase record.

## Additional Invariants (Paid Courses & Bank QR Payout)
10. `/courseSettings/paymentConfig` stores non-secret Teacher UPI VPA, Payee Name, and optional Bank Name. Authenticated users (`isAuthenticatedAccount()`) can `get` it to render payment QR codes; only active verified Teachers (`isTeacher()`) can create or update it.
11. `/coursePurchases/{purchaseId}` enforces deterministic document ID `studentUid + '__' + courseId`. Authenticated students may only `create` their own `'upi_qr'` purchase (`studentUid == request.auth.uid`, `amount > 0`, valid `utrReference`, no `teacherNote`/`verifiedBy`). Only `isTeacher()` can `update` (e.g., set `status: 'revoked'` or `'unlocked'`), `delete`, or list all purchases.
