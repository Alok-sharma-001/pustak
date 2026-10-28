# Changelog

All notable changes to the BookLoop project are documented here.

## [1.0.0] - 2026-10-28

### Added
- **Core Platform**: Next.js 14 App Router application with strict TypeScript, Tailwind CSS, and Prisma ORM.
- **Database**: PostgreSQL 16 schema with 17 normalized models (`User`, `Book`, `Listing`, `UserBook`, `WantedBook`, `BarterRequest`, `Rental`, `Order`, `Payment`, `Review`, `Conversation`, `Message`, `Notification`, `Report`, `Dispute`, `AuditLog`, `EmailOutbox`).
- **Academic Seed Data**: Seed script (`prisma/seed.ts`) containing realistic Indian textbooks (H.C. Verma, Laxmikanth Polity, MTG NCERT Biology, B.S. Grewal Maths, Solomons Organic Chemistry) with reciprocal barter match pairs.
- **Deterministic Barter Matching Engine**: Algorithmic scoring evaluating ISBN, author, title, and reciprocal swaps.
- **Textbook Rental Concurrency**: Date overlap conflict detection and transparent pricing calculator with refundable deposit escrow.
- **Second-Hand Buy & Sell**: Order checkout, platform fee math, and single-copy inventory locking.
- **Razorpay Integration**: Server-side order creation, HMAC SHA256 cryptographic verification, idempotent webhooks, and development test simulator.
- **Controlled In-App Messaging**: Threaded messaging with participant authentication and rate limiting.
- **In-App Notification Center**: Real-time notifications and development email outbox recording.
- **Abuse & Copyright Moderation**: DMCA takedown notice form and administrative moderation console (`/admin`).
- **Design System & Accessibility**: Warm Ivory, Forest Green, Soft Terracotta palette adhering to WCAG 2.2 AA.
- **Automated Testing**: 24 Vitest unit and integration tests covering pricing, auth, IDOR, matching, and payment idempotency.
- **Documentation**: Comprehensive 23-document engineering and architectural suite in `docs/`.
