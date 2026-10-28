# Known Limitations & Boundaries

## 1. External Third-Party Credentials Required for Live Production

| Integration | Sandbox / Development Behavior | Production Requirement |
| :--- | :--- | :--- |
| **Razorpay Payments** | Operates via verified test simulator (`SIMULATED_DEV`) or Sandbox keys (`rzp_test_...`). | Requires an activated Razorpay India Business account with KYC approval to issue `rzp_live_...` credentials. |
| **Outbound Email** | Recorded in the `EmailOutbox` table. | Requires production SMTP / SendGrid / Amazon SES credentials to send live emails to external student inboxes. |
| **S3 Object Storage** | Supports local image URLs or static CDN URLs. | Requires AWS S3 bucket credentials (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_S3_BUCKET_NAME`) for direct multi-part image uploads. |

---

## 2. Intentional Architectural Boundaries

### A. Digital Learning Resources Guard
- In strict adherence to the project prompt, digital resource publishing is **disabled by default** (`ENABLE_DIGITAL_RESOURCES="false"`).
- Unrestricted PDF or textbook uploads are blocked to prevent unauthorized distribution of commercial textbooks or copyright infringement.

### B. Recurring Subscription Billing
- While student subscription tiers (Free, Student Plus ₹49, Power User ₹99) are designed and detailed in `/pricing`, automatic recurring credit-card billing is intentionally deferred to Phase 2 until a recurrent mandate provider is contracted.
- All core search, discovery, barter, rental, and order features remain 100% accessible without a subscription.

### C. Search Engine Architecture
- Search is performed directly using PostgreSQL index matching (`title`, `author`, `isbn`, `category`, and `condition`). No heavy Elasticsearch/Redis cluster is introduced as PostgreSQL indexes are fully adequate for current catalog scale.
