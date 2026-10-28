# BookLoop 📚
### Community-Powered Book Exchange, Rental, Resale and Learning Marketplace

**BookLoop** is a production-oriented web platform built to help students, competitive-exam aspirants (NEET, JEE, UPSC, SSC), and book lovers access physical books affordably across India.

---

## 🌟 Core Product Features

1. **Deterministic Physical Book Barter (Zero-Cash Swaps)**:
   - Matches a student's wanted books against active listings of peers.
   - Discovers reciprocal two-way matches ("Rohit has *Concepts of Physics* and wants *Solomons Chemistry*; Priya has *Solomons Chemistry* and wants *Concepts of Physics*").
   - Strict 7-stage state machine (`PENDING` → `ACCEPTED` → `ARRANGING_HANDOVER` → `IN_PROGRESS` → `COMPLETED` / `CANCELLED` / `DISPUTED`).
2. **Textbook Rentals with Transparent Escrow**:
   - Rent semester textbooks for 14, 30, or 90 days.
   - Upfront price breakdown: Daily rate × days + Refundable Security Deposit + 5% platform maintenance fee.
   - Concurrency locking prevents double booking of identical physical copies.
   - Handover, return inspection, and verified deposit settlement.
3. **Second-Hand Buy & Sell**:
   - Direct purchase of university and competitive exam textbooks.
   - Single-copy inventory locking (`COMMITTED` on payment, `COMPLETED` on delivery).
4. **Free Student Lending & Book Donation**:
   - Senior students and alumni can offer cleared syllabus books at zero cost.
5. **Personal Library & Wanted Books Wishlist**:
   - Maintain private or public owned book records.
   - Toggle barter exchange, rental, or lending availability per book.
6. **Controlled In-App Messaging & Notifications**:
   - Private, abuse-reported communication between exchange participants.
   - In-app notification center + development email outbox recording.
7. **Abuse Reporting & Administrative Moderation**:
   - Takedown workflow for unauthorized commercial photocopies or copyright claims.
   - Administrative dispute mediation console (`/admin`).

---

## 🛠️ Technology Stack

- **Framework**: Next.js 14 with App Router (Strict TypeScript mode)
- **Database**: PostgreSQL 16
- **ORM**: Prisma ORM with version-controlled schema & migrations
- **Styling & Design System**: Tailwind CSS with custom editorial tokens:
  - *Warm Ivory* (`#FAF8F2`), *Forest Green* (`#245C46`), *Soft Terracotta* (`#D98262`), *Charcoal* (`#252923`), *Warm Gray Border* (`#E7E2D8`), *Muted Success Green* (`#367A57`)
- **Typography**: Serif headlines (Merriweather / Georgia) + readable sans-serif body (Inter)
- **Authentication**: JWT session cookies with bcrypt password hashing and IDOR authorization guards
- **Payments**: Razorpay sandbox integration with HMAC SHA256 signature verification and development test simulator
- **Testing**: Vitest for unit & integration tests with jsdom

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18.17+ or Node 20 / 22
- PostgreSQL 16 (or Docker)

### 2. Installation
```bash
git clone <repo-url> pustak
cd pustak
npm install
```

### 3. Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Ensure your PostgreSQL `DATABASE_URL` is set in `.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/bookloop_db"
JWT_SECRET="your_secure_jwt_secret_min_32_chars"
ENABLE_PAYMENT_SIMULATOR="true"
```

### 4. Database Setup & Seeding
Push the Prisma schema to PostgreSQL and seed initial academic fixtures:
```bash
npx prisma db push
npx tsx prisma/seed.ts
```

*Seed fixtures include:*
- **Admin**: `admin@bookloop.in` (Password: `Admin@123`)
- **NEET Student**: `priya.sharma@neet.in` (Password: `Priya@123`)
- **JEE Student**: `rohit.verma@iitb.ac.in` (Password: `Rohit@123`)
- **UPSC Student**: `ananya.iyer@ias.gov.in` (Password: `Ananya@123`)
- **College Student**: `rahul.singh@du.ac.in` (Password: `Rahul@123`)

### 5. Running Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Testing & Quality Assurance

Run the automated Vitest test suite:
```bash
npm run test
```

Run production build check:
```bash
npm run build
```

---

## 📖 Comprehensive Documentation

Exhaustive engineering specifications and audit reports are located in the [`docs/`](./docs) directory:
- [System Architecture](./docs/SYSTEM_ARCHITECTURE.md)
- [Database Schema & ERD](./docs/DATABASE_SCHEMA.md)
- [API Reference](./docs/API_REFERENCE.md)
- [Authentication & IDOR Security](./docs/AUTHENTICATION_AND_AUTHORIZATION.md)
- [Payment & Financial Integrity](./docs/PAYMENT_AND_FINANCIAL_FLOWS.md)
- [Barter Matching Engine Workflow](./docs/BARTER_WORKFLOW.md)
- [Rental Concurrency & Deposit Workflow](./docs/RENTAL_WORKFLOW.md)
- [Order & Refund Lifecycle](./docs/ORDER_AND_REFUND_WORKFLOW.md)
- [Security Review & OWASP Register](./docs/SECURITY_REVIEW.md)
- [Test Strategy & Executed Results](./docs/TEST_RESULTS.md)
- [Accessibility Review (WCAG 2.2 AA)](./docs/ACCESSIBILITY_REVIEW.md)
- [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md)
