# Payment and Financial Flows

## 1. Overview
BookLoop manages financial transactions for physical book rentals (rental fee + refundable deposit + platform maintenance fee) and second-hand sales (book price + platform escrow fee).

All payment operations use **Razorpay** in sandbox or production mode, backed by a development test simulator for offline verification.

---

## 2. Sequence Diagram: Order Checkout & Payment Lifecycle

```mermaid
sequenceDiagram
    autonumber
    actor Buyer as Student Buyer
    participant Client as Next.js Client
    participant Server as BookLoop API Server
    participant DB as PostgreSQL Database
    participant Gateway as Razorpay Payment Gateway

    Buyer->>Client: Clicks "Buy Now" & Enters Address
    Client->>Server: POST /api/orders (listingId, shippingAddress)
    Server->>DB: Verify listing is ACTIVE & SALE
    Server->>DB: Create Order (status: PENDING)
    Server-->>Client: Returns Order ID

    Client->>Server: POST /api/payments/create-order (orderId)
    Server->>DB: Fetch order total amount
    Server->>Gateway: Create Gateway Order (amount, currency: INR)
    Gateway-->>Server: Returns order_id (orderRef)
    Server->>DB: Create Payment record (status: INITIATED)
    Server-->>Client: Returns orderRef & Razorpay Key ID

    Buyer->>Gateway: Enters payment credentials on Razorpay checkout
    Gateway-->>Client: Returns payment_id & signature

    Client->>Server: POST /api/payments/verify (paymentId, orderId, signature)
    Server->>Server: Verify HMAC SHA256 (order_id|payment_id)
    alt Signature Valid & Not Processed
        Server->>DB: In Transaction: Update Payment (SUCCESS)
        Server->>DB: In Transaction: Update Order (PAID)
        Server->>DB: In Transaction: Update Listing (COMMITTED)
        Server->>DB: In Transaction: Record AuditLog
        Server-->>Client: Payment Verified & Confirmed
    else Signature Invalid
        Server-->>Client: 400 Invalid Payment Signature
    end
```

---

## 3. Financial Fee Calculations

### A. Second-Hand Sales
$$\text{Platform Fee} = \max(₹15.00, \text{Asking Price} \times 0.05)$$
$$\text{Total Amount} = \text{Asking Price} + \text{Platform Fee}$$

### B. Textbook Rentals
$$\text{Rental Fee} = \text{Daily Rate} \times \text{Days}$$
$$\text{Service Fee} = \max(₹25.00, \text{Rental Fee} \times 0.05)$$
$$\text{Total Payable} = \text{Rental Fee} + \text{Deposit Amount} + \text{Service Fee}$$

---

## 4. Webhook Processing & Idempotency Guarantee

Payment callbacks and webhooks (`POST /api/payments/webhook`) are verified cryptographically:
1. Validates `x-razorpay-signature` using HMAC SHA256 with `RAZORPAY_WEBHOOK_SECRET`.
2. Checks if `payment.status === PaymentStatus.SUCCESS`. If already completed, returns HTTP 200 without duplicate state changes.
3. Database transactions guarantee that listing status transitions and payment updates commit atomically.

---

## 5. Development Mode Simulation Mode
When `ENABLE_PAYMENT_SIMULATOR="true"`, developers and automated test suites can execute full checkout and return flows without real credit card charges. The payment provider is marked as `SIMULATED_DEV` in all financial records, clearly distinguished from real banking transactions.
