// lib/utils.ts — Shared validation and sanitisation helpers

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function sanitize(str: unknown): string {
  if (!str) return '';
  return String(str).trim().slice(0, 1000);
}

export function unauthorized() {
  return Response.json({ error: 'Unauthorized' }, { status: 401 });
}

export function badRequest(message: string) {
  return Response.json({ error: message }, { status: 400 });
}

export function serverError(message = 'Internal server error') {
  return Response.json({ error: message }, { status: 500 });
}

// XSS-safe HTML escaping (used in admin page)
export function esc(str: unknown): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const VALID_STATUSES = ['new', 'contacted', 'qualified', 'onboarded', 'rejected', 'archived'] as const;
export type LeadStatus = typeof VALID_STATUSES[number];

export const VALID_TABLES = ['buyers', 'suppliers', 'partners'] as const;
export type TableName = typeof VALID_TABLES[number];
