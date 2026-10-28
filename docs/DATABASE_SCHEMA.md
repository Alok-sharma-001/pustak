# Database Schema Specification

## 1. Overview
The database for BookLoop is hosted on **PostgreSQL 16** and managed via **Prisma ORM**. The data model strictly separates canonical book identities (`Book`) from individual user offerings (`Listing`), user personal inventory (`UserBook`), and wishlist demands (`WantedBook`).

---

## 2. Mermaid Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    USER ||--o{ LISTING : owns
    USER ||--o{ USER_BOOK : maintains
    USER ||--o{ WANTED_BOOK : desires
    USER ||--o{ BARTER_REQUEST : initiates
    USER ||--o{ BARTER_REQUEST : receives
    USER ||--o{ RENTAL : rents
    USER ||--o{ ORDER : buys
    USER ||--o{ ORDER : sells
    USER ||--o{ NOTIFICATION : receives
    USER ||--o{ MESSAGE : sends

    BOOK ||--o{ LISTING : identifies
    BOOK ||--o{ USER_BOOK : cataloged

    LISTING ||--o{ BARTER_REQUEST : requested
    LISTING ||--o{ BARTER_REQUEST : offered
    LISTING ||--o{ RENTAL : contracted
    LISTING ||--o{ ORDER : purchased
    LISTING ||--o{ SAVED_LISTING : bookmarked

    RENTAL ||--o{ PAYMENT : settles
    ORDER ||--o{ PAYMENT : pays

    CONVERSATION ||--o{ MESSAGE : contains
    CONVERSATION }o--|| LISTING : refers

    USER ||--o{ REPORT : submits
    USER ||--o{ DISPUTE : initiates
```

---

## 3. Entity Details & Constraints

### A. `User`
- **Primary Key**: `id` (cuid)
- **Unique**: `email` (lowercased)
- **Fields**: `passwordHash`, `name`, `role` (`USER` / `ADMIN`), `city`, `state`, `pincode`, `college`, `examFocus`, `isVerified`, `createdAt`, `updatedAt`.
- **Indexes**: `[email]`, `[city, state]`.

### B. `Book` (Canonical Catalog)
- **Primary Key**: `id` (cuid)
- **Fields**: `isbn` (optional standard 10/13 digit number), `title`, `author`, `edition`, `publisher`, `subject`, `category`, `language`, `coverImage`, `description`.
- **Indexes**: `[isbn]`, `[title]`, `[author]`, `[category]`.

### C. `Listing`
- **Primary Key**: `id` (cuid)
- **Foreign Keys**: `userId` -> `User(id)` (ON DELETE CASCADE), `bookId` -> `Book(id)` (ON DELETE RESTRICT).
- **Fields**: `listingType` (`EXCHANGE`, `RENT`, `SALE`, `FREE_LENDING`, `DONATION`), `condition` (`NEW`, `LIKE_NEW`, `GOOD`, `ACCEPTABLE`), `askingPrice`, `rentalRateDaily`, `rentalPeriodDaysMin`, `rentalPeriodDaysMax`, `depositAmount`, `description`, `city`, `state`, `pincode`, `status` (`ACTIVE`, `PAUSED`, `COMMITTED`, `COMPLETED`, `ARCHIVED`), `images` (string array), `viewCount`.
- **Indexes**: `[userId]`, `[bookId]`, `[status, listingType]`, `[city, state]`.

### D. `UserBook` (Personal Library)
- **Foreign Keys**: `userId` -> `User(id)`, `bookId` -> `Book(id)`.
- **Unique Constraint**: `@@unique([userId, bookId])` prevents duplicate catalog entries for the same owner.
- **Fields**: `isAvailableForExchange`, `isAvailableForLend`, `isAvailableForSale`, `isAvailableForRent`, `condition`, `notes`.

### E. `WantedBook`
- **Foreign Keys**: `userId` -> `User(id)`.
- **Fields**: `title`, `author`, `isbn`, `subject`, `preferredCondition`, `preferredTransactionType`, `minEdition`.
- **Indexes**: `[userId]`, `[isbn]`, `[title]`.

### F. `BarterRequest`
- **Foreign Keys**: `requesterId` -> `User(id)`, `responderId` -> `User(id)`, `requestedListingId` -> `Listing(id)`, `offeredListingId` -> `Listing(id)`.
- **Fields**: `status` (`PENDING`, `ACCEPTED`, `DECLINED`, `ARRANGING_HANDOVER`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED`, `DISPUTED`), `meetingNotes`, `completedAt`, `cancelledAt`, `cancellationReason`.
- **Indexes**: `[requesterId]`, `[responderId]`, `[status]`.

### G. `Rental`
- **Foreign Keys**: `renterId` -> `User(id)`, `listingId` -> `Listing(id)`.
- **Fields**: `startDate`, `endDate`, `dailyRate`, `rentalFee`, `depositAmount`, `serviceFee`, `totalAmount`, `status` (`REQUESTED`, `APPROVED`, `PAYMENT_PENDING`, `ACTIVE`, `RETURN_REQUESTED`, `RETURNED`, `DEPOSIT_SETTLED`, `CANCELLED`, `DISPUTED`), `handoverConfirmedAt`, `returnConfirmedAt`, `depositRefundedAmount`, `depositDeductedAmount`, `deductionReason`.
- **Indexes**: `[renterId]`, `[listingId]`, `[status]`.

### H. `Order`
- **Foreign Keys**: `buyerId` -> `User(id)`, `sellerId` -> `User(id)`, `listingId` -> `Listing(id)`.
- **Fields**: `itemPrice`, `platformFee`, `totalAmount`, `status` (`PENDING`, `PAID`, `CONFIRMED`, `SHIPPED_OR_HANDED_OVER`, `COMPLETED`, `CANCELLED`, `REFUNDED`), `shippingAddress`, `trackingNumber`, `handoverNotes`.
- **Indexes**: `[buyerId]`, `[sellerId]`, `[listingId]`, `[status]`.

### I. `Payment`
- **Foreign Keys**: `userId` -> `User(id)`, `orderId` -> `Order(id)` (SetNull), `rentalId` -> `Rental(id)` (SetNull).
- **Fields**: `provider` (`RAZORPAY`, `SIMULATED_DEV`), `transactionId` (unique), `orderRef`, `amount`, `currency`, `status` (`INITIATED`, `SUCCESS`, `FAILED`, `REFUNDED`), `signature`, `webhookEventId`, `rawWebhookEvent`.
- **Indexes**: `[userId]`, `[orderId]`, `[rentalId]`, `[orderRef]`.
