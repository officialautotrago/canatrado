import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { requireAuth, unauthorized } from '@/lib/auth';
import { sanitize, VALID_STATUSES, VALID_TABLES } from '@/lib/utils';

// ── GET /api/admin/leads/[type] ───────────────────────────────────────────────
export async function GET(
  req: NextRequest,
  { params }: { params: { type: string } }
) {
  if (!requireAuth(req)) return unauthorized();

  const table = params.type as typeof VALID_TABLES[number];
  if (!VALID_TABLES.includes(table)) {
    return NextResponse.json({ error: 'Invalid type. Use: buyers, suppliers, partners' }, { status: 400 });
  }

  const { searchParams } = req.nextUrl;
  const status = searchParams.get('status') ?? '';
  const limit  = Math.min(parseInt(searchParams.get('limit')  ?? '50'),  200);
  const offset = Math.max(parseInt(searchParams.get('offset') ?? '0'),   0);

  const params_arr: unknown[] = [];
  let q = `SELECT * FROM ${table}`;
  if (status) { q += ` WHERE status = $1`; params_arr.push(status); }
  q += ` ORDER BY created_at DESC LIMIT $${params_arr.length + 1} OFFSET $${params_arr.length + 2}`;
  params_arr.push(limit, offset);

  try {
    const [rows, count] = await Promise.all([
      query(q, params_arr),
      query(
        `SELECT COUNT(*) FROM ${table}${status ? ' WHERE status = $1' : ''}`,
        status ? [status] : []
      ),
    ]);

    return NextResponse.json({
      leads:  rows.rows,
      total:  parseInt((count.rows[0] as { count: string }).count),
      limit,
      offset,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

// ── PATCH /api/admin/leads/[type]?id=… ───────────────────────────────────────
export async function PATCH(
  req: NextRequest,
  { params }: { params: { type: string } }
) {
  if (!requireAuth(req)) return unauthorized();

  const table = params.type as typeof VALID_TABLES[number];
  if (!VALID_TABLES.includes(table)) {
    return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
  }

  const id = req.nextUrl.searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id param' }, { status: 400 });

  const body = await req.json();
  const { status, notes } = body as { status?: string; notes?: string };

  if (status && !VALID_STATUSES.includes(status as typeof VALID_STATUSES[number])) {
    return NextResponse.json(
      { error: `Invalid status. Use: ${VALID_STATUSES.join(', ')}` },
      { status: 400 }
    );
  }

  const updates: string[] = [];
  const vals: unknown[]   = [];

  if (status)              { updates.push(`status = $${vals.length + 1}`); vals.push(status); }
  if (notes !== undefined) { updates.push(`notes  = $${vals.length + 1}`); vals.push(sanitize(notes)); }
  updates.push('updated_at = NOW()');

  vals.push(id);

  try {
    const result = await query(
      `UPDATE ${table} SET ${updates.join(', ')} WHERE id = $${vals.length} RETURNING *`,
      vals
    );
    if (!result.rows.length) return NextResponse.json({ error: 'Lead not found' }, { status: 404 });
    return NextResponse.json({ success: true, lead: result.rows[0] });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
