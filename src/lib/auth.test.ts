import { describe, it, expect } from 'vitest';
import { hashPassword, comparePassword, signAuthToken, verifyAuthToken, assertCanAccessResource } from './auth';
import { Role } from '@prisma/client';

describe('Auth & IDOR Security', () => {
  it('hashes passwords securely and verifies match', async () => {
    const raw = 'SecureSecretPass123!';
    const hash = await hashPassword(raw);
    expect(hash).not.toBe(raw);
    expect(await comparePassword(raw, hash)).toBe(true);
    expect(await comparePassword('WrongPassword', hash)).toBe(false);
  });

  it('signs and verifies JWT authentication tokens', () => {
    const payload = {
      id: 'usr_test_123',
      email: 'test@delhi.edu',
      name: 'Test Student',
      role: Role.USER,
    };
    const token = signAuthToken(payload);
    expect(token).toBeTruthy();

    const decoded = verifyAuthToken(token);
    expect(decoded).not.toBeNull();
    expect(decoded?.id).toBe(payload.id);
    expect(decoded?.email).toBe(payload.email);
    expect(decoded?.role).toBe(Role.USER);
  });

  it('allows resource access when user ID matches owner ID', () => {
    const userSession = {
      id: 'usr_alpha',
      email: 'alpha@test.com',
      name: 'Alpha',
      role: Role.USER,
    };
    expect(() => assertCanAccessResource(userSession, 'usr_alpha')).not.toThrow();
  });

  it('blocks IDOR violation when user tries to access another user resource', () => {
    const userSession = {
      id: 'usr_attacker',
      email: 'attacker@test.com',
      name: 'Attacker',
      role: Role.USER,
    };
    expect(() => assertCanAccessResource(userSession, 'usr_victim')).toThrow('FORBIDDEN_ACCESS_DENIED');
  });

  it('allows administrator to access any user resource', () => {
    const adminSession = {
      id: 'usr_admin',
      email: 'admin@bookloop.in',
      name: 'Admin',
      role: Role.ADMIN,
    };
    expect(() => assertCanAccessResource(adminSession, 'usr_any_user')).not.toThrow();
  });
});
