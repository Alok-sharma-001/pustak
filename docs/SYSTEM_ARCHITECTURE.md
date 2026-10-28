# System Architecture Specification

## 1. High-Level Architecture Topology

BookLoop is structured as a **modular monolith** running on Next.js 14 App Router, PostgreSQL 16, and Prisma ORM.

```mermaid
graph TD
    UserClient[Web Browser / Mobile Viewport] --> |HTTPS / JSON / Form Data| EdgeGateway[Next.js App Router Edge & Server Layer]
    
    subgraph Presentation & Routing
        PublicRoutes[Public Pages: /, /explore, /books/id, /categories/slug]
        AuthRoutes[Authentication: /login, /register]
        DashboardRoutes[Member Dashboard: /dashboard/*]
        AdminRoutes[Admin Moderation: /admin]
    end
    
    EdgeGateway --> PublicRoutes
    EdgeGateway --> AuthRoutes
    EdgeGateway --> DashboardRoutes
    EdgeGateway --> AdminRoutes
    
    subgraph Security & Access Control
        AuthGuard[JWT Cookie & Session Verification]
        RoleGuard[Role Verification: USER, ADMIN]
        IDORGuard[Ownership Assertion: assertCanAccessResource]
        InputValidator[Zod Schema Validation]
    end
    
    DashboardRoutes --> AuthGuard
    AdminRoutes --> RoleGuard
    PublicRoutes --> InputValidator
    
    subgraph Domain Services Layer
        BarterService[Deterministic Barter Engine]
        RentalService[Rental Concurrency & Date Overlap Service]
        OrderService[Order & Inventory Locking Service]
        PaymentService[Razorpay Gateway Adapter & HMAC Verifier]
        NotificationService[In-App Alerts & Email Outbox Service]
        AuditService[Security & Dispute Audit Logger]
    end
    
    AuthGuard --> IDORGuard
    IDORGuard --> DomainServicesLayer
    
    subgraph Data & Storage Persistence
        PrismaClient[Prisma ORM Client]
        PostgreSQL[(PostgreSQL 16 - bookloop_db)]
        DevOutbox[(Email Outbox Table)]
    end
    
    DomainServicesLayer --> PrismaClient
    PrismaClient --> PostgreSQL
    NotificationService --> DevOutbox
```

---

## 2. Domain Service Modules

### A. Deterministic Barter Engine (`src/lib/services/barter.ts`)
- **Purpose**: Evaluates candidate active listings against a user's wanted book list.
- **Algorithm**:
  - ISBN Matching: Exact ISBN string matching (highest confidence, +60 pts).
  - Title/Author Matching: Normalized lowercase substring token matching (+40 pts title, +20 pts author).
  - Geographic Proximity: Same city match (+10 pts).
  - Reciprocal Detection: Scans if the other user has a wanted book matching any active listing offered by the requester (+30 pts + marked `RECIPROCAL`).
- **State Machine**: Enforces strict transitions from `PENDING` through `ARRANGING_HANDOVER`, `IN_PROGRESS`, to `COMPLETED` or `CANCELLED`.

### B. Rental Concurrency Engine (`src/lib/services/rentals.ts`)
- **Purpose**: Enforces date overlap validation and calculates transparent price breakdowns.
- **Concurrency Guard**:
  ```sql
  SELECT * FROM "Rental" 
  WHERE "listingId" = $1 
    AND "status" IN ('APPROVED', 'ACTIVE', 'RETURN_REQUESTED')
    AND "startDate" <= $requestedEndDate 
    AND "endDate" >= $requestedStartDate;
  ```
- **Financial Breakdown**: Computes `rentalFee` (daily rate × days), `serviceFee` (5% platform maintenance, min ₹25), and `depositAmount` (held in escrow).

### C. Order & Inventory Locking Engine (`src/lib/services/orders.ts`)
- **Purpose**: Prevents double-purchase of single-copy second-hand books.
- **Locking Flow**:
  1. Buyer checks out (`status: PENDING`).
  2. Payment verified (`status: PAID`).
  3. Associated `Listing` atomically transitions from `ACTIVE` to `COMMITTED`.
  4. Upon delivery confirmation, listing marks `COMPLETED`. If cancelled, listing reverts to `ACTIVE`.

### D. Payment Gateway Adapter (`src/lib/services/payments.ts`)
- **Gateway**: Razorpay (Sandbox & Production compatible).
- **HMAC Verification**:
  ```typescript
  const expected = crypto.createHmac('sha256', secret).update(`${orderId}|${paymentId}`).digest('hex');
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature));
  ```
- **Idempotency**: Webhook events check `payment.status === SUCCESS`. Duplicate webhook callbacks exit gracefully without duplicate fulfillment or double payouts.

---

## 3. Trust Boundaries & Security Enclosures

| Boundary | Inbound Interface | Security & Authorization Guard |
| :--- | :--- | :--- |
| **Public Marketplace** | `/api/books`, `/explore` | Rate-limited, sanitized input parameters. |
| **User Identification** | `/api/auth/login`, `/api/auth/register` | Bcrypt password hashing (10 salt rounds), secure HTTPOnly JWT cookie. |
| **Personal Data / Orders** | `/api/orders/*`, `/api/rentals/*` | `assertCanAccessResource(user, resourceOwnerId)` prevents IDOR. |
| **Administrative Console** | `/api/reports`, `/api/disputes`, `/admin` | Enforced `role === Role.ADMIN`. |
| **Payment Webhooks** | `/api/payments/webhook` | Cryptographic HMAC SHA256 timing-safe signature comparison. |
