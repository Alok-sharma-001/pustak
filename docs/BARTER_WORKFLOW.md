# Physical Book Barter Workflow & Matching Engine

## 1. Overview
The physical book barter system allows students to exchange physical books with zero cash required. It consists of two tightly coupled components:
1. **Deterministic Barter Matching Engine**: Proactively detects matches between user libraries and wishlists.
2. **7-Stage Barter State Machine**: Manages the negotiation, physical handover, and completion lifecycle.

---

## 2. State Machine Diagram

```mermaid
stateDiagram-v2
    [*] --> PENDING: Student A proposes exchange
    PENDING --> ACCEPTED: Student B accepts proposal
    PENDING --> DECLINED: Student B declines
    PENDING --> CANCELLED: Student A withdraws request

    ACCEPTED --> ARRANGING_HANDOVER: Confirm campus meeting or courier
    ACCEPTED --> CANCELLED: Mutually cancelled

    ARRANGING_HANDOVER --> IN_PROGRESS: Books in transit / meeting scheduled
    ARRANGING_HANDOVER --> CANCELLED: Cancelled prior to exchange

    IN_PROGRESS --> COMPLETED: Both parties confirm receipt & condition
    IN_PROGRESS --> DISPUTED: Condition mismatch / lost book

    COMPLETED --> [*]
    DECLINED --> [*]
    CANCELLED --> [*]
    DISPUTED --> COMPLETED: Admin mediated resolution
    DISPUTED --> CANCELLED: Admin voided exchange
```

---

## 3. Matching Engine Scoring Matrix

The deterministic barter engine (`src/lib/services/barter.ts`) computes confidence scores without requiring expensive external AI APIs:

| Criteria | Scoring Weight | Match Description |
| :--- | :---: | :--- |
| **Exact ISBN Match** | +60 Points | Standardized 10 or 13-digit ISBN matches cleanly. |
| **Title Substring Match** | +40 Points | Applied if ISBN is unavailable and normalized titles overlap. |
| **Author Name Match** | +20 Points | Author surnames or full names match. |
| **City Proximity** | +10 Points | Both users reside in the same city for local campus handover. |
| **Reciprocal Match** | +30 Points | **🌟 High Priority**: The candidate owner desires a book that the requester has listed. |

Matches are sorted with **Reciprocal Matches first**, followed by score descending.

---

## 4. Invariant Protection Rules
1. **No Self-Barter**: Users are prevented from proposing exchanges against their own listings.
2. **Active State Verification**: Both requested and offered books must have status `ACTIVE` and type `EXCHANGE` or `FREE_LENDING`.
3. **Inventory Locking**: Upon entering `ACCEPTED`, both listings transition to `COMMITTED` to prevent third-party claims.
4. **Completion Finality**: Upon `COMPLETED`, both listings transition to `COMPLETED` and are recorded in the personal exchange history.
