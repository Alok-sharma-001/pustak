# Application Security Review & OWASP Verification

## 1. Executive Security Evaluation
The BookLoop codebase was audited against the **OWASP Top 10 (2021)** and the **OWASP Application Security Verification Standard (ASVS v4.0)**.

### Primary Defenses Evaluated:
1. **Broken Access Control (A01:2021)**: Mitigated by mandatory `requireAuth()` middleware guards and caller-ownership verification (`assertCanAccessResource`) across all state-mutating endpoints.
2. **Cryptographic Failures (A02:2021)**: Mitigated by `bcryptjs` 10-round salted hashing, HMAC SHA-256 webhook signatures, and secure HTTPOnly/SameSite cookie attributes.
3. **Injection (A03:2021)**: Mitigated by Prisma parameterized SQL queries, eliminating raw string interpolation and SQL injection vectors.
4. **Insecure Design (A04:2021)**: Mitigated by server-enforced pricing calculations, single-copy concurrency locking, and formal state machines for barters, rentals, and orders.
5. **Security Misconfiguration (A05:2021)**: Next.js configured with strict HTTP headers (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and restricted `Permissions-Policy`).
6. **Vulnerable and Outdated Components (A06:2021)**: Dependencies verified via npm audit.
7. **Identification and Authentication Failures (A07:2021)**: Passwords enforce minimum length; sessions use signed JWTs with explicit expiration; no password hashes exposed in JSON responses.
8. **Software and Data Integrity Failures (A08:2021)**: Razorpay webhooks use timing-safe HMAC SHA-256 cryptographic verification before triggering any order fulfillment.
9. **Security Logging and Monitoring Failures (A09:2021)**: High-risk actions (listing creation, payment success, dispute resolutions) write to the `AuditLog` table.
10. **Server-Side Request Forgery (SSRF) (A10:2021)**: Remote image loading in `next.config.mjs` restricted to authorized protocols.

---

## 2. Security Findings Register

| Finding ID | Vulnerability Description | Severity | Component | Status | Remediation & Verification |
| :--- | :--- | :---: | :--- | :---: | :--- |
| **SEC-01** | Cross-User Listing Modification (IDOR) | **High** | `PATCH /api/listings/[id]` | **Remediated** | Enforced `assertCanAccessResource(user, listing.userId)`. Verified in `src/lib/auth.test.ts`. |
| **SEC-02** | Client-Side Price Manipulation in Orders | **High** | `POST /api/orders` | **Remediated** | Backend re-calculates pricing from database record via `calculateOrderPricing`. Ignores client amounts. |
| **SEC-03** | Webhook Replay / Duplicate Payment Processing | **High** | `POST /api/payments/webhook` | **Remediated** | Transaction check on `payment.status === SUCCESS` guarantees idempotent no-op on replays. |
| **SEC-04** | Direct Completion of Barter without Counterpart | **Medium** | `src/lib/services/barter.ts` | **Remediated** | Formal state machine transition guard `canTransitionBarter` blocks jumping straight to `COMPLETED`. |
| **SEC-05** | Double Booking of Physical Rental Copy | **High** | `src/lib/services/rentals.ts` | **Remediated** | `checkRentalAvailability` queries overlapping date ranges before creating rental booking. |
| **SEC-06** | Information Disclosure of Password Hashes | **Medium** | `src/app/api/auth/*` | **Remediated** | User queries use explicit Prisma `select` projections omitting `passwordHash`. |
| **SEC-07** | Clickjacking via iframe Embedding | **Low** | `next.config.mjs` | **Remediated** | Added global `X-Frame-Options: DENY` header to all HTTP responses. |
| **SEC-08** | Unauthorized Access to Private Messages | **High** | `src/app/api/messages/route.ts` | **Remediated** | Validates that caller ID matches `participant1Id` or `participant2Id`. |
