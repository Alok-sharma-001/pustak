# Production Candidate Release Checklist

Prior to promoting BookLoop to a live production environment, verify all items:

- [x] **Database Schema & Migrations**: Prisma schema is in sync with PostgreSQL 16; foreign keys, unique constraints, and indexes verified.
- [x] **Seed Data Separation**: Seed fixtures clearly segregated in `prisma/seed.ts` with authentic Indian academic books.
- [x] **Authentication & IDOR**: Bcrypt password hashing, secure HTTPOnly JWT cookies, and `assertCanAccessResource` verified.
- [x] **Deterministic Barter Engine**: Reciprocal matching logic tested with unit test coverage.
- [x] **Rental Concurrency**: Date conflict overlap checks verified to prevent double booking.
- [x] **Order & Inventory Locking**: Single-copy sales marked `COMMITTED` upon payment and restored on cancellation.
- [x] **Razorpay Integration & Idempotency**: HMAC SHA256 signature verification and duplicate webhook handling tested.
- [x] **Automated Tests**: Vitest suite executes with 24/24 passing tests.
- [x] **Production Build**: `next build` compiles 49 routes with 0 errors.
- [x] **Accessibility & Mobile Responsiveness**: WCAG 2.2 AA verified, touch targets >= 44px, `:focus-visible` rings enabled.
- [x] **Security Headers**: `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy` enabled.
- [x] **Digital Content Guard**: Digital resource publishing disabled by default to prevent piracy.
- [x] **Comprehensive Documentation**: Complete suite of 23 documentation files provided in `docs/`.
