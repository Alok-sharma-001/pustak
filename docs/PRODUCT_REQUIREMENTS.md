# Product Requirements & Traceability Matrix

## 1. Product Vision
BookLoop is a community-powered learning marketplace that helps students, competitive-exam aspirants (NEET, JEE, UPSC, SSC), and book lovers access physical books affordably across India.

### Core Goals:
1. Enable physical book exchanges through barter without cash barriers.
2. Enable affordable textbook rentals for defined academic durations with transparent deposit escrow.
3. Facilitate safe second-hand physical book resale.
4. Support free lending and donation of cleared exam modules.
5. Provide a deterministic matching engine that highlights reciprocal two-way swap opportunities.
6. Guard intellectual property by barring unauthorized commercial photocopies.

---

## 2. Requirements Traceability Matrix

| Requirement | Implementation Component / File | Verification & Test Coverage | Status |
| :--- | :--- | :--- | :--- |
| **User Authentication & Session Management** | `src/lib/auth.ts`, `src/app/api/auth/*` | `src/lib/auth.test.ts` (Password hashing, JWT signing, IDOR protection) | **Fully Implemented** |
| **Catalog & Multi-Facet Search** | `src/app/api/books/route.ts`, `src/app/explore/page.tsx` | `src/test/api.test.ts` (Database search, category & condition filtering) | **Fully Implemented** |
| **Listing Creation & Management** | `src/app/api/listings/*`, `src/app/dashboard/listings/*` | Verified in Vitest & Production Build (upsert to UserBook) | **Fully Implemented** |
| **Personal Library & Wanted Wishlist** | `src/app/api/library/*`, `src/app/api/wanted/*` | API route handlers & schema constraints verified | **Fully Implemented** |
| **Deterministic Barter Matching Engine** | `src/lib/services/barter.ts`, `src/app/api/barter/matches` | `src/lib/services/barter.test.ts`, `src/test/api.test.ts` (reciprocal match) | **Fully Implemented** |
| **Barter Request State Machine** | `src/lib/services/barter.ts`, `src/app/api/barter/requests/*` | `src/lib/services/barter.test.ts` (7-state transition matrix) | **Fully Implemented** |
| **Rental Calculation & Concurrency Engine** | `src/lib/services/rentals.ts`, `src/app/api/rentals/*` | `src/lib/services/rentals.test.ts` (Fee calculation, date conflict checks) | **Fully Implemented** |
| **Order & Sale Management** | `src/lib/services/orders.ts`, `src/app/api/orders/*` | `src/lib/services/orders.test.ts` (5% platform fee, single-copy inventory lock) | **Fully Implemented** |
| **Razorpay Payment Adapter & Sandbox** | `src/lib/services/payments.ts`, `src/app/api/payments/*` | `src/test/api.test.ts` (HMAC verification, idempotent webhook processing) | **Fully Implemented** |
| **Controlled In-App Messaging** | `src/app/api/messages/route.ts`, `src/app/dashboard/messages` | Verified with participant authorization checks | **Fully Implemented** |
| **In-App Notification Center & Outbox** | `src/lib/services/notifications.ts`, `src/app/api/notifications` | Verified with development outbox and unread counts | **Fully Implemented** |
| **Abuse & Copyright Takedown Reporting** | `src/app/api/reports/route.ts`, `src/app/copyright/page.tsx` | Verified with admin resolution endpoints | **Fully Implemented** |
| **Admin Moderation & Dispute Mediation** | `src/app/admin/page.tsx`, `src/app/api/disputes/route.ts` | Verified with admin role checks | **Fully Implemented** |
| **Responsive Design System (WCAG 2.2 AA)** | `src/components/*`, `tailwind.config.ts`, `globals.css` | Verified with responsive breakpoints and semantic elements | **Fully Implemented** |
| **Digital Resource Distribution** | Policy in `src/app/copyright/page.tsx` | Kept disabled by default (`ENABLE_DIGITAL_RESOURCES=false`) | **Safeguarded** |
| **Subscription Billing Engine** | Hypotheses in `src/app/pricing/page.tsx` | Displayed transparently as optional, awaiting live billing provider | **Scoped for Phase 2** |
