// lib/auth.ts — JWT creation, verification, and request helpers

import jwt from 'jsonwebtoken';
import { NextRequest, NextResponse } from 'next/server';

export interface AdminPayload {
  username: string;
  role: 'admin';
  iat: number;
  exp: number;
}

export function signToken(username: string): string {
  const secret = process.env.JWT_SECRET!;
  const expiresIn = (process.env.JWT_EXPIRES_IN ?? '8h') as `${number}${'s'|'m'|'h'|'d'}`;
  return jwt.sign({ username, role: 'admin' }, secret, { expiresIn });
}

export function verifyToken(token: string): AdminPayload {
  return jwt.verify(token, process.env.JWT_SECRET!) as AdminPayload;
}

export function requireAuth(req: NextRequest): AdminPayload | null {
  const header = req.headers.get('authorization');
  if (!header?.startsWith('Bearer ')) return null;
  try {
    return verifyToken(header.split(' ')[1]);
  } catch {
    return null;
  }
}

export function unauthorized() {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}
