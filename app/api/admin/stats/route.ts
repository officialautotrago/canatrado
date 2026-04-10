import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { requireAuth, unauthorized } from '@/lib/auth';

export async function GET(req: NextRequest) {
  if (!requireAuth(req)) return unauthorized();

  try {
    const [
      buyers, suppliers, partners,
      recentBuyers, recentSuppliers,
      dailyBuyers, dailySuppliers,
      topCountries, topCategories,
      statusBreakdown,
    ] = await Promise.all([
      query<{ total: string; new_count: string }>(
        `SELECT COUNT(*) as total, COUNT(*) FILTER (WHERE status = $1) as new_count FROM buyers`, ['new']
      ),
      query<{ total: string; new_count: string }>(
        `SELECT COUNT(*) as total, COUNT(*) FILTER (WHERE status = $1) as new_count FROM suppliers`, ['new']
      ),
      query<{ total: string; new_count: string }>(
        `SELECT COUNT(*) as total, COUNT(*) FILTER (WHERE status = $1) as new_count FROM partners`, ['new']
      ),
      query(`SELECT * FROM buyers ORDER BY created_at DESC LIMIT 5`),
      query(`SELECT * FROM suppliers ORDER BY created_at DESC LIMIT 5`),
      // Daily signups for last 14 days — buyers
      query<{ day: string; count: string }>(`
        SELECT DATE(created_at) as day, COUNT(*) as count
        FROM buyers
        WHERE created_at >= NOW() - INTERVAL '14 days'
        GROUP BY DATE(created_at)
        ORDER BY day ASC
      `),
      // Daily signups for last 14 days — suppliers
      query<{ day: string; count: string }>(`
        SELECT DATE(created_at) as day, COUNT(*) as count
        FROM suppliers
        WHERE created_at >= NOW() - INTERVAL '14 days'
        GROUP BY DATE(created_at)
        ORDER BY day ASC
      `),
      // Top buyer countries
      query<{ country: string; count: string }>(`
        SELECT country, COUNT(*) as count
        FROM buyers
        WHERE country IS NOT NULL AND country != ''
        GROUP BY country
        ORDER BY count DESC
        LIMIT 10
      `),
      // Top supplier categories
      query<{ category: string; count: string }>(`
        SELECT category, COUNT(*) as count
        FROM suppliers
        WHERE category IS NOT NULL AND category != ''
        GROUP BY category
        ORDER BY count DESC
        LIMIT 10
      `),
      // Status breakdown across all tables
      query<{ type: string; status: string; count: string }>(`
        SELECT 'buyer' as type, status, COUNT(*) as count FROM buyers GROUP BY status
        UNION ALL
        SELECT 'supplier' as type, status, COUNT(*) as count FROM suppliers GROUP BY status
        UNION ALL
        SELECT 'partner' as type, status, COUNT(*) as count FROM partners GROUP BY status
      `),
    ]);

    return NextResponse.json({
      stats: {
        buyers:    { total: parseInt(buyers.rows[0].total),    new: parseInt(buyers.rows[0].new_count) },
        suppliers: { total: parseInt(suppliers.rows[0].total), new: parseInt(suppliers.rows[0].new_count) },
        partners:  { total: parseInt(partners.rows[0].total),  new: parseInt(partners.rows[0].new_count) },
      },
      recent: {
        buyers:    recentBuyers.rows,
        suppliers: recentSuppliers.rows,
      },
      charts: {
        dailyBuyers:    dailyBuyers.rows.map(r => ({ day: r.day, count: parseInt(r.count) })),
        dailySuppliers: dailySuppliers.rows.map(r => ({ day: r.day, count: parseInt(r.count) })),
        topCountries:   topCountries.rows.map(r => ({ country: r.country, count: parseInt(r.count) })),
        topCategories:  topCategories.rows.map(r => ({ category: r.category, count: parseInt(r.count) })),
        statusBreakdown: statusBreakdown.rows.map(r => ({ type: r.type, status: r.status, count: parseInt(r.count) })),
      },
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
