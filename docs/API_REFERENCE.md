# BookLoop API Reference

## Authentication & Authorization

All authenticated endpoints check for the `bookloop_token` HTTPOnly session cookie or an `Authorization: Bearer <token>` header.

### Common Error Codes:
- `400 Bad Request`: Validation failure (detailed in `error` or Zod issues).
- `401 Unauthorized`: Missing or expired session token.
- `403 Forbidden`: Resource ownership failure (IDOR guard) or insufficient role permissions.
- `404 Not Found`: Target entity not found in database.
- `409 Conflict`: Duplicate entry or conflicting active transaction.
- `500 Internal Server Error`: Unhandled database or runtime exception.

---

## 1. Authentication Endpoints

### `POST /api/auth/register`
Creates a new student account and sets a 7-day secure HTTPOnly cookie.
- **Payload**:
  ```json
  {
    "name": "Priya Sharma",
    "email": "priya@neet.in",
    "password": "SecurePassword123",
    "city": "New Delhi",
    "state": "Delhi",
    "pincode": "110016",
    "college": "MAMC",
    "examFocus": "Medical / NEET"
  }
  ```
- **Response `201 Created`**:
  ```json
  { "user": { "id": "...", "name": "...", "email": "...", "role": "USER" }, "message": "Registration successful" }
  ```

### `POST /api/auth/login`
Verifies user credentials and issues a session cookie.
- **Payload**: `{ "email": "priya@neet.in", "password": "SecurePassword123" }`
- **Response `200 OK`**: `{ "user": { ... }, "message": "Login successful" }`

### `POST /api/auth/logout`
Deletes the authentication session cookie.
- **Response `200 OK`**: `{ "message": "Logged out successfully" }`

### `GET /api/auth/me`
Fetches the current authenticated user session and transaction summary counters.
- **Response `200 OK`**: `{ "user": { ... } }` or `{ "user": null }`

---

## 2. Books & Catalog Endpoints

### `GET /api/books`
Searches and filters active listings.
- **Query Parameters**:
  - `q` (string): Title, author, ISBN, or subject text search.
  - `category` (string): Filter by academic category (e.g., `Engineering / JEE`).
  - `type` (string): `EXCHANGE`, `RENT`, `SALE`, `FREE_LENDING`, `DONATION`.
  - `condition` (string): `NEW`, `LIKE_NEW`, `GOOD`, `ACCEPTABLE`.
  - `city` (string): Filter by city.
  - `minPrice` / `maxPrice` (number): Range filter.
  - `sort` (string): `recent`, `price_asc`, `price_desc`.
  - `page` (number, default: 1), `limit` (number, default: 12).
- **Response `200 OK`**:
  ```json
  {
    "listings": [...],
    "pagination": { "total": 45, "page": 1, "limit": 12, "totalPages": 4 }
  }
  ```

### `GET /api/books/[id]`
Retrieves a single listing with book details, owner profile, view count increment, and related recommendations.
- **Response `200 OK`**: `{ "listing": { ... }, "relatedListings": [...] }`

---

## 3. Listing Management Endpoints

### `GET /api/listings`
- **Auth**: Required
- **Response `200 OK`**: `{ "listings": [...] }` (Returns caller's active and archived listings)

### `POST /api/listings`
- **Auth**: Required
- **Payload**:
  ```json
  {
    "title": "Concepts of Physics",
    "author": "Dr. H.C. Verma",
    "isbn": "9788177091878",
    "category": "Engineering / JEE",
    "listingType": "EXCHANGE",
    "condition": "LIKE_NEW",
    "description": "Volumes 1 & 2 in crisp condition.",
    "city": "Mumbai",
    "state": "Maharashtra"
  }
  ```
- **Response `201 Created`**: Returns created listing and automatically adds book to caller's `UserBook` inventory.

### `PATCH /api/listings/[id]`
- **Auth**: Required (Owner or Admin only)
- **Payload**: `{ "status": "PAUSED" }` or `{ "askingPrice": 220 }`

### `DELETE /api/listings/[id]`
- **Auth**: Required (Owner or Admin only)
- **Response `200 OK`**: `{ "message": "Listing archived successfully" }`

---

## 4. Barter Endpoints

### `GET /api/barter/matches`
- **Auth**: Required
- **Response `200 OK`**: Returns reciprocal and one-way match candidates evaluated by the deterministic engine.

### `GET /api/barter/requests`
- **Auth**: Required
- **Response `200 OK`**: `{ "sentRequests": [...], "receivedRequests": [...] }`

### `POST /api/barter/requests`
- **Auth**: Required
- **Payload**: `{ "requestedListingId": "...", "offeredListingId": "...", "meetingNotes": "..." }`
- **Response `201 Created`**: `{ "barterRequest": { ... }, "message": "Barter proposal sent successfully" }`

### `PATCH /api/barter/requests/[id]`
- **Auth**: Required (Participant or Admin)
- **Payload**: `{ "action": "ACCEPT" | "DECLINE" | "ARRANGE_HANDOVER" | "MARK_IN_PROGRESS" | "COMPLETE" | "CANCEL" | "DISPUTE" }`

---

## 5. Rentals & Escrow Endpoints

### `GET /api/rentals`
- **Auth**: Required
- **Response `200 OK`**: `{ "asRenter": [...], "asOwner": [...] }`

### `POST /api/rentals`
- **Auth**: Required
- **Payload**: `{ "listingId": "...", "startDate": "2026-11-01", "endDate": "2026-11-20" }`
- **Response `201 Created`**: Price breakdown and created rental booking in `REQUESTED` state.

### `PATCH /api/rentals/[id]`
- **Auth**: Required (Owner or Renter depending on action)
- **Actions**: `APPROVE`, `CONFIRM_HANDOVER`, `REQUEST_RETURN`, `CONFIRM_RETURN`, `SETTLE_DEPOSIT`, `CANCEL`, `DISPUTE`.

---

## 6. Orders Endpoints

### `GET /api/orders`
- **Auth**: Required
- **Response `200 OK`**: `{ "ordersAsBuyer": [...], "ordersAsSeller": [...] }`

### `POST /api/orders`
- **Auth**: Required
- **Payload**: `{ "listingId": "...", "shippingAddress": "Hostel 4, IIT Bombay..." }`
- **Response `201 Created`**: Creates order in `PENDING` state and locks item price.

### `PATCH /api/orders/[id]`
- **Actions**: `CONFIRM`, `SHIP_OR_HANDOVER`, `COMPLETE`, `CANCEL`, `REFUND`.

---

## 7. Payments & Webhooks

### `POST /api/payments/create-order`
- **Auth**: Required
- **Payload**: `{ "orderId": "..." }` or `{ "rentalId": "..." }`
- **Response `200 OK`**: Razorpay `orderRef`, amount in paise, currency, keyId, and simulator flag.

### `POST /api/payments/verify`
- **Auth**: Required
- **Payload**: `{ "paymentId": "...", "razorpayOrderId": "...", "razorpayPaymentId": "...", "razorpaySignature": "..." }`
- **Response `200 OK`**: Cryptographically verified success response and reconciled order/rental status.

### `POST /api/payments/webhook`
- **Headers**: `x-razorpay-signature`
- **Processing**: Verifies HMAC SHA256 against raw body; idempotent event reconciliation.
