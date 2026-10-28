import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';
import { prisma } from './prisma';
import { Role } from '@prisma/client';

const JWT_SECRET = process.env.JWT_SECRET || 'bookloop_super_secret_jwt_key_2026_dev_mode';
export const AUTH_COOKIE_NAME = 'bookloop_token';

export interface AuthUserSession {
  id: string;
  email: string;
  name: string;
  role: Role;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function signAuthToken(user: AuthUserSession): string {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

export function verifyAuthToken(token: string): AuthUserSession | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AuthUserSession;
  } catch {
    return null;
  }
}

/**
 * Extracts current authenticated user from request cookies or Bearer Authorization header
 */
export async function getCurrentUser(request?: NextRequest): Promise<AuthUserSession | null> {
  let token: string | undefined;

  if (request) {
    // 1. Check Cookie header
    token = request.cookies.get(AUTH_COOKIE_NAME)?.value;
    
    // 2. Check Authorization header
    if (!token) {
      const authHeader = request.headers.get('Authorization');
      if (authHeader && authHeader.startsWith('Bearer ')) {
        token = authHeader.substring(7);
      }
    }
  } else {
    // Server component or route handler using next/headers
    try {
      const cookieStore = cookies();
      token = cookieStore.get(AUTH_COOKIE_NAME)?.value;
    } catch {
      // In non-request context
    }
  }

  if (!token) return null;
  return verifyAuthToken(token);
}

/**
 * Strict authentication guard
 */
export async function requireAuth(request?: NextRequest): Promise<AuthUserSession> {
  const user = await getCurrentUser(request);
  if (!user) {
    throw new Error('UNAUTHORIZED');
  }
  return user;
}

/**
 * Admin role guard
 */
export async function requireAdmin(request?: NextRequest): Promise<AuthUserSession> {
  const user = await requireAuth(request);
  if (user.role !== Role.ADMIN) {
    throw new Error('FORBIDDEN_ADMIN_ONLY');
  }
  return user;
}

/**
 * IDOR prevention: ensures the caller owns the resource or is an admin
 */
export function assertCanAccessResource(sessionUser: AuthUserSession, resourceOwnerId: string): void {
  if (sessionUser.role === Role.ADMIN) return;
  if (sessionUser.id !== resourceOwnerId) {
    throw new Error('FORBIDDEN_ACCESS_DENIED');
  }
}
