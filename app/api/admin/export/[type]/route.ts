import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { requireAuth, unauthorized } from '@/lib/auth';
import { VALID_TABLES } from '@/lib/utils';

export async function GET(
  req: NextRequest,
  { params }: { params: { type: string } }
) {
  if (!requireAuth(req)) return unauthorized();

  const table = params.type as typeof VALID_TABLES[number];
  if (!VALID_TABLES.includes(table)) {
    return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
  }

  try {
    const result = await query(`SELECT * FROM ${table} ORDER BY created_at DESC`);
    const rows   = result.rows as Record<string, unknown>[];

    let csv = '';
    if (rows.length) {
      const headers = Object.keys(rows[0]).join(',');
      const csvRows = rows.map((row) =>
        Object.values(row)
          .map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`)
          .join(',')
      );
      csv = [headers, ...csvRows].join('\n');
    }

    return new NextResponse(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv',
        'Content-Disposition': `attachment; filename="canatrado_${table}_${Date.now()}.csv"`,
      },
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
