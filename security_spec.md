# Firestore Security Specification

## 1. Data Invariants
1. Every document under `/users/{userId}` and `/users/{userId}/progress/{progressId}` is strictly private to the authenticated owner (`request.auth.uid == userId`).
2. `list` queries on `/users` are completely forbidden to prevent account enumeration.
3. Only the canonical progress document ID `state` is permitted under `/users/{userId}/progress/{progressId}`.
4. Immutable ownership and creation fields (`userId`, `createdAt`) cannot be modified after creation.
5. All timestamps (`createdAt`, `updatedAt`) must equal server `request.time`.
6. Every string, list, map, and numeric field is strictly type-checked and bounded (`completed.size() <= 50`, `knownCards.size() <= 300`, `weekChecks.size() <= 120`, `quizBest` in `0..100`, `minutes` in `0..1000000`, `streak` in `1..36500`).
7. All creates enforce exact allowed and required keys (`hasAll` + `hasOnly`), and all updates enforce explicit action allowlists via `diff(...).affectedKeys().hasOnly(...)` wrapped by `isValidUserProfile()` / `isValidUserProgress()`.
8. Default-deny catch-all blocks every path not explicitly allowed by the owner-only rules.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Cross-user profile read**: User A calls `get /users/userB` → `PERMISSION_DENIED`.
2. **Cross-user progress write**: User A writes `/users/userB/progress/state` → `PERMISSION_DENIED`.
3. **User enumeration**: Signed-in user calls `list /users` → `PERMISSION_DENIED`.
4. **Shadow field on profile create**: `{ userId, username, ..., role: "admin" }` → `PERMISSION_DENIED`.
5. **Shadow field on progress update**: `{ ..., isAdmin: true }` → `PERMISSION_DENIED`.
6. **Spoofed owner UID**: User A creates `/users/userA` with `userId: "userB"` → `PERMISSION_DENIED`.
7. **Mutated immutable field**: User A updates `createdAt` or `userId` → `PERMISSION_DENIED`.
8. **Spoofed timestamp**: Client sends `updatedAt: new Date('2020-01-01')` instead of `serverTimestamp()` → `PERMISSION_DENIED`.
9. **ID poisoning**: Document ID longer than 128 chars or containing invalid characters → `PERMISSION_DENIED`.
10. **Arbitrary sub-doc ID**: Writing `/users/userA/progress/evil` instead of `state` → `PERMISSION_DENIED`.
11. **Value poisoning / oversized array**: `completed` with 51+ entries or `quizBest: 999` or `minutes: -5` → `PERMISSION_DENIED`.
12. **Unauthenticated read/write**: Calling any operation with `request.auth == null` → `PERMISSION_DENIED`.

