# Monitoring and Incident Response Playbook

## 1. Operational Telemetry & Monitoring

### A. Health Check Endpoints
- **Application Liveness**: `GET /api/auth/me`
- **Database Connectivity**: `GET /api/books?limit=1`

### B. Audit Log Table (`AuditLog`)
All security-critical actions automatically write immutable audit events:
- `CREATE_LISTING`
- `PAYMENT_SUCCESS_ORDER`
- `PAYMENT_SUCCESS_RENTAL`
- `DISPUTE_RESOLUTION`
- `REPORT_RESOLUTION`

---

## 2. Security Incident Playbooks

### Playbook A: Suspected IDOR or Unauthorized Access Attempt
1. **Identification**: 403 Forbidden errors with `FORBIDDEN_ACCESS_DENIED` logged in application traces.
2. **Containment**: Check `AuditLog` for caller IP and user ID. If automated probing is detected, temporarily deactivate the calling account using the admin console.
3. **Remediation**: Verify whether any sensitive data was disclosed in the response payload.

### Playbook B: Payment Discrepancy or Webhook Signature Failure
1. **Identification**: Webhook returns 400 `Invalid webhook signature`.
2. **Containment**: Verify that the gateway credentials (`RAZORPAY_WEBHOOK_SECRET`) have not drifted.
3. **Reconciliation**: Inspect `Payment` records in `INITIATED` status exceeding 1 hour. Query Razorpay API to reconcile payment status manually before updating database state.

### Playbook C: Commercial Piracy / Copyright Infringement Notice
1. **Identification**: Takedown submitted via `/copyright` or `/api/reports`.
2. **Containment**: Admin logs into `/admin`, reviews reported book title and evidence.
3. **Action**: If violation is verified, mark listing `ARCHIVED` and notify the uploader.
