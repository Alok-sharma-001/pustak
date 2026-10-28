# Second-Hand Order and Refund Workflow

## 1. Overview
The second-hand sales flow facilitates direct book purchases between students with platform fee calculations and single-copy inventory locking.

---

## 2. Order Lifecycle State Machine

```mermaid
stateDiagram-v2
    [*] --> PENDING: Buyer checks out with address
    PENDING --> PAID: Payment verified by Razorpay
    PENDING --> CANCELLED: Buyer cancels before payment

    PAID --> CONFIRMED: Seller acknowledges order
    PAID --> CANCELLED: Seller unable to fulfill (Refund triggered)

    CONFIRMED --> SHIPPED_OR_HANDED_OVER: Seller dispatches via courier / campus meeting
    CONFIRMED --> CANCELLED: Mutual cancellation (Refund triggered)

    SHIPPED_OR_HANDED_OVER --> COMPLETED: Buyer confirms delivery & condition
    SHIPPED_OR_HANDED_OVER --> REFUNDED: Admin dispute refund

    COMPLETED --> REFUNDED: Exceptional return warranty claim
    COMPLETED --> [*]
    CANCELLED --> [*]
    REFUNDED --> [*]
```

---

## 3. Inventory Locking Invariant
When an order moves from `PENDING` to `PAID`:
- The listing status transitions to `COMMITTED`.
- It disappears from public search results to prevent conflicting purchases.
- If the order is cancelled or refunded, the listing automatically reverts to `ACTIVE`.
- When marked `COMPLETED`, the listing transitions to `COMPLETED`.
