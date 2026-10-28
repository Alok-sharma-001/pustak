# Privacy and Data Handling Policy

## 1. Compliance Framework
BookLoop adheres to the principles of the **Digital Personal Data Protection Act (DPDP Act, India, 2023)** and global data protection standards.

---

## 2. Core Privacy Principles

### A. Data Minimization
- We collect only the data necessary to provide peer-to-peer exchange services: Name, Email, Password Hash, City, State, optional Pincode, and optional College.
- No government identity numbers (Aadhaar, PAN), biometric data, or financial account credentials are requested or stored on BookLoop servers.

### B. Location Privacy Protection
- **No Continuous Tracking**: BookLoop does not request or track continuous background GPS coordinates.
- **City-Level Discovery**: Listings display only the user's voluntary city and state.
- **Physical Address Protection**: Detailed delivery addresses entered during checkout are visible only to the seller fulfilling the specific order.

### C. Financial Data Boundary
- BookLoop complies with RBI guidelines and PCI-DSS requirements.
- No raw credit card numbers, CVVs, debit card PINs, or UPI passcodes touch or persist on BookLoop infrastructure.
- Payment transactions are handled via authorized aggregators (Razorpay), exchanging only opaque transaction IDs and cryptographic signatures.

### D. Private Messaging Controls
- In-app communications between exchange partners are encrypted in transit via TLS.
- Messages are accessible solely to the two conversation participants and authorized administrators investigating reported fraud or abuse complaints.

---

## 3. Data Retention and Account Deletion

1. **User Profile**: Retained while the student account is active. Users may request account anonymization via `/dashboard/profile`.
2. **Transaction Audit Logs**: Financial and order fulfillment records are retained for statutory accounting audit periods as required under Indian commercial regulations.
3. **Messages & Notifications**: Historical read notifications are subject to automated 90-day pruning cycles.
