# Testing Strategy & Automated Quality Assurance

## 1. Quality Assurance Philosophy
BookLoop requires reliable transaction mechanics. Features are considered complete only when unit and integration tests genuinely pass against the business logic and database layer.

---

## 2. Test Pyramid & Tooling

```
      / \
     / E2E \     --> Playwright browser tests (Handover, Checkout)
    /-------\
   / Integr. \   --> Vitest + PostgreSQL 16 (DB queries, Webhooks, IDOR)
  /-----------\
 /  Unit Tests \ --> Vitest (Pricing math, Date calculations, State machines)
/---------------\
```

- **Runner**: [Vitest](https://vitest.dev/) with `jsdom` environment.
- **Assertions**: `expect` assertions with strict type checking.
- **Database Testing**: Real PostgreSQL container connection verifying Prisma query patterns.

---

## 3. Test Suites Inventory

1. **`src/lib/services/barter.test.ts`**:
   - Validates state transitions (`PENDING` -> `ACCEPTED`, `ARRANGING_HANDOVER` -> `IN_PROGRESS` -> `COMPLETED`).
   - Rejects illegal shortcuts (e.g. `PENDING` -> `COMPLETED`).
   - Ensures terminal states (`DECLINED`, `CANCELLED`) cannot be mutated.
2. **`src/lib/services/rentals.test.ts`**:
   - Calculates daily rental fees, minimum service fees (₹25), deposit amounts.
   - Applies proportional 5% fees for larger textbooks.
   - Throws descriptive errors when return date is before or equal to start date.
   - Validates rental lifecycle transitions.
3. **`src/lib/services/orders.test.ts`**:
   - Tests order price and platform fee calculations.
   - Prohibits negative asking prices.
   - Enforces sequential order state progression.
4. **`src/lib/auth.test.ts`**:
   - Hashes passwords using bcrypt with salt verification.
   - Tests JWT signing and payload extraction.
   - Enforces IDOR security (`assertCanAccessResource`) blocking cross-user tampering.
5. **`src/test/api.test.ts`**:
   - Queries live PostgreSQL database to fetch seeded books.
   - Verifies deterministic barter matching engine identifies reciprocal swaps.
   - Tests Razorpay signature verification.
   - Verifies webhook idempotency (preventing double fulfillment).
