# Authentication, Authorization, and IDOR Security

## 1. Authentication Architecture

BookLoop implements secure, stateful-compatible token authentication:
- **Hashing**: Passwords hashed with `bcryptjs` using 10 salt rounds (`hashPassword`).
- **Token**: JSON Web Token signed with `JWT_SECRET` (minimum 32-character key).
- **Cookie Security**:
  ```typescript
  response.cookies.set(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
  ```
  - `httpOnly: true` prevents cross-site scripting (XSS) token exfiltration.
  - `sameSite: 'lax'` protects against Cross-Site Request Forgery (CSRF).
  - `secure: true` in production guarantees HTTPS-only transport.

---

## 2. Insecure Direct Object Reference (IDOR) Prevention

A critical security vulnerability in multi-tenant marketplaces is IDOR (e.g., User A editing User B's listing or viewing User B's private shipping addresses by changing URL IDs).

BookLoop enforces the `assertCanAccessResource` barrier on all resource mutations and queries:
```typescript
export function assertCanAccessResource(
  sessionUser: AuthUserSession, 
  resourceOwnerId: string
): void {
  if (sessionUser.role === Role.ADMIN) return;
  if (sessionUser.id !== resourceOwnerId) {
    throw new Error('FORBIDDEN_ACCESS_DENIED');
  }
}
```

### Verified IDOR Guards:
1. **Listings**: Users cannot edit or archive listings belonging to other users.
2. **Orders**: Only the buyer, seller, or an administrator can view or update order statuses.
3. **Rentals**: Only the renter or book owner can view or execute state machine actions.
4. **Messages**: Users cannot read or send messages in conversations where they are not participants.
5. **Wanted Books**: Users can only delete their own wishlist entries.

---

## 3. Permissions Matrix

| Resource / Action | Guest (Unauthenticated) | Registered Member (`USER`) | Administrator (`ADMIN`) |
| :--- | :---: | :---: | :---: |
| **Browse / Search Marketplace** | ✅ Full Access | ✅ Full Access | ✅ Full Access |
| **View Listing Details** | ✅ Full Access | ✅ Full Access | ✅ Full Access |
| **Create Listing** | ❌ 401 Unauthorized | ✅ Permitted | ✅ Permitted |
| **Edit / Archive Listing** | ❌ 401 Unauthorized | ✅ Owner Only (IDOR Protected) | ✅ Permitted (Moderation) |
| **Propose Barter Swap** | ❌ 401 Unauthorized | ✅ Permitted | ✅ Permitted |
| **Accept / Decline Barter** | ❌ 401 Unauthorized | ✅ Target Owner Only | ✅ Permitted |
| **Book Textbook Rental** | ❌ 401 Unauthorized | ✅ Permitted | ✅ Permitted |
| **Confirm Rental Handover / Return** | ❌ 401 Unauthorized | ✅ Participants Only | ✅ Permitted |
| **Place Purchase Order** | ❌ 401 Unauthorized | ✅ Permitted (Non-owner) | ✅ Permitted |
| **Initiate Payment** | ❌ 401 Unauthorized | ✅ Buyer / Renter Only | ✅ Permitted |
| **In-App Messaging** | ❌ 401 Unauthorized | ✅ Conversation Participants | ✅ Permitted |
| **Submit Abuse / Copyright Report** | ❌ 401 Unauthorized | ✅ Permitted | ✅ Permitted |
| **Review & Resolve Reports** | ❌ 401 / 403 | ❌ 403 Forbidden | ✅ Full Access |
| **Mediate Disputes & Settle Refunds** | ❌ 401 / 403 | ❌ 403 Forbidden | ✅ Full Access |
| **Access Audit Logs** | ❌ 401 / 403 | ❌ 403 Forbidden | ✅ Full Access |
