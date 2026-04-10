// lib/db.ts — PostgreSQL connection pool and schema initialisation

import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.POSTGRES_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  max: 10,
});

// ── SCHEMA ───────────────────────────────────────────────────────────────────

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS buyers (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    org_name      VARCHAR(255) NOT NULL,
    contact_name  VARCHAR(255) NOT NULL,
    email         VARCHAR(255) NOT NULL,
    country       VARCHAR(100) NOT NULL,
    buyer_type    VARCHAR(100),
    product_need  TEXT,
    status        VARCHAR(50) DEFAULT 'new',
    notes         TEXT DEFAULT '',
    created_at    TIMESTAMPTZ DEFAULT NOW(),
    updated_at    TIMESTAMPTZ DEFAULT NOW()
  );

  CREATE TABLE IF NOT EXISTS suppliers (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_name VARCHAR(255) NOT NULL,
    contact_name  VARCHAR(255) NOT NULL,
    email         VARCHAR(255) NOT NULL,
    category      VARCHAR(150),
    province      VARCHAR(100),
    status        VARCHAR(50) DEFAULT 'new',
    notes         TEXT DEFAULT '',
    created_at    TIMESTAMPTZ DEFAULT NOW(),
    updated_at    TIMESTAMPTZ DEFAULT NOW()
  );

  CREATE TABLE IF NOT EXISTS partners (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    org_name      VARCHAR(255) NOT NULL,
    contact_name  VARCHAR(255) NOT NULL,
    email         VARCHAR(255) NOT NULL,
    member_count  VARCHAR(50),
    status        VARCHAR(50) DEFAULT 'new',
    notes         TEXT DEFAULT '',
    created_at    TIMESTAMPTZ DEFAULT NOW(),
    updated_at    TIMESTAMPTZ DEFAULT NOW()
  );
`;

// Status values across all tables:
// 'new' | 'contacted' | 'qualified' | 'onboarded' | 'rejected' | 'archived'

export async function initDB() {
  const client = await pool.connect();
  try {
    await client.query(SCHEMA);
    console.log('✅ Canatrado database tables initialised.');
  } finally {
    client.release();
  }
}

export async function query<T = unknown>(text: string, params?: unknown[]): Promise<{ rows: T[] }> {
  const client = await pool.connect();
  try {
    const result = await client.query(text, params);
    return result as { rows: T[] };
  } finally {
    client.release();
  }
}

export default pool;
