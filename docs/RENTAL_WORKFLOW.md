# Textbook Rental Workflow & Deposit Escrow

## 1. Overview
The rental workflow enables students to borrow textbooks for short periods (e.g., 14 to 90 days) during semester exams or competitive entrance test cycles.

---

## 2. Rental State Machine

```mermaid
stateDiagram-v2
    [*] --> REQUESTED: Student submits dates
    REQUESTED --> APPROVED: Book owner confirms availability
    REQUESTED --> CANCELLED: Declined or withdrawn

    APPROVED --> PAYMENT_PENDING: Initializing gateway payment
    PAYMENT_PENDING --> ACTIVE: Payment verified via HMAC webhook

    ACTIVE --> RETURN_REQUESTED: Student finishes & returns book
    ACTIVE --> DISPUTED: Overdue without contact

    RETURN_REQUESTED --> RETURNED: Owner inspects physical condition
    RETURN_REQUESTED --> DISPUTED: Severe damage / missing pages

    RETURNED --> DEPOSIT_SETTLED: Deposit refund authorized to student
    DEPOSIT_SETTLED --> [*]

    DISPUTED --> DEPOSIT_SETTLED: Admin mediation settlement
    CANCELLED --> [*]
```

---

## 3. Concurrency Protection & Conflict Detection

To guarantee that a single physical book copy cannot be double-booked for overlapping periods, `checkRentalAvailability` enforces:

```typescript
const conflictingRentals = await prisma.rental.findMany({
  where: {
    listingId,
    status: { in: ['APPROVED', 'ACTIVE', 'RETURN_REQUESTED'] },
    AND: [
      { startDate: { lte: requestedEndDate } },
      { endDate: { gte: requestedStartDate } }
    ]
  }
});
```
If conflicting records exist, the reservation attempt is rejected with HTTP 400 and a clear conflict explanation.

---

## 4. Security Deposit Settlement Invariants
1. **No Phantom Deductions**: Deposit deductions require verifiable condition evidence (e.g., torn binding, liquid damage).
2. **Settlement Accounting**: The system records `depositRefundedAmount` and `depositDeductedAmount`.
3. **Escrow Guarantee**: The platform never claims a deposit is refunded until the corresponding refund transaction has been cryptographically confirmed.
