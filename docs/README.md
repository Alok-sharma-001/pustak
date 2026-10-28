# BookLoop Engineering & Architecture Documentation

Welcome to the technical documentation repository for **BookLoop** — a community-powered physical book exchange, rental, resale, and learning marketplace.

---

## 📚 Documentation Index

| Document | Description |
| :--- | :--- |
| **[PRODUCT_REQUIREMENTS.md](./PRODUCT_REQUIREMENTS.md)** | Requirements traceability matrix, implemented features, and roadmap. |
| **[SYSTEM_ARCHITECTURE.md](./SYSTEM_ARCHITECTURE.md)** | System topology, Mermaid architecture diagram, and domain service boundaries. |
| **[DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)** | Normalized PostgreSQL schema, Mermaid ERD, and referential constraints. |
| **[API_REFERENCE.md](./API_REFERENCE.md)** | Comprehensive REST API endpoint inventory, payloads, and response contracts. |
| **[AUTHENTICATION_AND_AUTHORIZATION.md](./AUTHENTICATION_AND_AUTHORIZATION.md)** | Session management, RBAC, and IDOR prevention controls. |
| **[SECURITY_REVIEW.md](./SECURITY_REVIEW.md)** | Security review against OWASP ASVS and Top 10 with findings register. |
| **[PRIVACY_AND_DATA_HANDLING.md](./PRIVACY_AND_DATA_HANDLING.md)** | Data protection policy complying with the Indian DPDP Act. |
| **[PAYMENT_AND_FINANCIAL_FLOWS.md](./PAYMENT_AND_FINANCIAL_FLOWS.md)** | Razorpay integration, webhook HMAC verification, and idempotency guarantees. |
| **[BARTER_WORKFLOW.md](./BARTER_WORKFLOW.md)** | Deterministic barter matching algorithm and 7-stage state machine. |
| **[RENTAL_WORKFLOW.md](./RENTAL_WORKFLOW.md)** | Textbook rental lifecycle, date overlap prevention, and deposit escrow. |
| **[ORDER_AND_REFUND_WORKFLOW.md](./ORDER_AND_REFUND_WORKFLOW.md)** | Second-hand buy/sell order state machine and single-copy inventory locking. |
| **[TESTING_STRATEGY.md](./TESTING_STRATEGY.md)** | Automated testing philosophy, coverage targets, and test organization. |
| **[TEST_RESULTS.md](./TEST_RESULTS.md)** | Real execution evidence from Vitest unit and integration test runs. |
| **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)** | Infrastructure provisioning, Docker setup, Next.js build, and health checks. |
| **[ENVIRONMENT_VARIABLES.md](./ENVIRONMENT_VARIABLES.md)** | Complete environment variable specification without secrets. |
| **[BACKUP_AND_RECOVERY.md](./BACKUP_AND_RECOVERY.md)** | PostgreSQL database backup, retention policy, and disaster recovery procedures. |
| **[MONITORING_AND_INCIDENT_RESPONSE.md](./MONITORING_AND_INCIDENT_RESPONSE.md)** | Operational telemetry, audit logging, and security incident response playbooks. |
| **[ACCESSIBILITY_REVIEW.md](./ACCESSIBILITY_REVIEW.md)** | WCAG 2.2 AA audit review, keyboard navigation, and contrast tokens. |
| **[THIRD_PARTY_DEPENDENCIES.md](./THIRD_PARTY_DEPENDENCIES.md)** | Dependency audit, licensing review, and justification. |
| **[KNOWN_LIMITATIONS.md](./KNOWN_LIMITATIONS.md)** | Current release boundaries, safe development fallbacks, and pending credentials. |
| **[RELEASE_CHECKLIST.md](./RELEASE_CHECKLIST.md)** | Production candidate verification checklist. |
| **[CHANGELOG.md](./CHANGELOG.md)** | Version 1.0.0 release history. |
