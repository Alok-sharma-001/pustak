# Third-Party Dependencies & Licensing Audit

## 1. Dependency Philosophy
In accordance with BookLoop product principles, no heavy external microservice infrastructure (Redis, Kafka, Elasticsearch) or unneeded packages were added. PostgreSQL with standard database indexing handles search, concurrency, and transactions.

---

## 2. Production Dependencies

| Package | Version | License | Architectural Justification |
| :--- | :---: | :---: | :--- |
| `next` | `^14.2.18` | MIT | Full-stack React framework with App Router, SSR, and API route handlers. |
| `react` & `react-dom` | `^18.3.1` | MIT | Component UI presentation layer. |
| `@prisma/client` | `^5.22.0` | Apache-2.0 | Type-safe ORM connecting to PostgreSQL 16. |
| `bcryptjs` | `^2.4.3` | MIT | Secure salted password hashing for user accounts. |
| `jsonwebtoken` | `^9.0.2` | MIT | Stateless authentication session token signing. |
| `zod` | `^3.23.8` | MIT | Server-side and client-side runtime validation. |
| `lucide-react` | `^0.460.0` | ISC | Accessible, consistent lightweight SVG iconography. |
| `clsx` & `tailwind-merge` | Latest | MIT | Utility class composition without style collision. |

---

## 3. Development & Testing Dependencies

| Package | Version | License | Justification |
| :--- | :---: | :---: | :--- |
| `prisma` | `^5.22.0` | Apache-2.0 | Prisma CLI for database migrations and introspection. |
| `vitest` | `^2.1.4` | MIT | Fast unit and integration test runner. |
| `@testing-library/react` | `^16.0.1` | MIT | DOM component assertion utilities. |
| `jsdom` | `^25.0.1` | MIT | Browser DOM environment emulation for tests. |
| `typescript` | `^5.6.3` | Apache-2.0 | Static type checking in strict mode. |
| `tailwindcss` | `^3.4.14` | MIT | Utility-first CSS engine with custom design system tokens. |
| `tsx` | `^4.19.2` | MIT | TypeScript execution runner for database seed script. |
