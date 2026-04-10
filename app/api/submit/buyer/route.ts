import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { sendNotification } from '@/lib/mailer';
import { validateEmail, sanitize } from '@/lib/utils';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { org_name, contact_name, email, country, buyer_type, product_need } = body;

    if (!org_name || !contact_name || !email || !country) {
      return NextResponse.json(
        { error: 'Missing required fields: org_name, contact_name, email, country' },
        { status: 400 }
      );
    }
    if (!validateEmail(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    const result = await query<{ id: string; created_at: string }>(
      `INSERT INTO buyers (org_name, contact_name, email, country, buyer_type, product_need)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, created_at`,
      [
        sanitize(org_name), sanitize(contact_name), sanitize(email),
        sanitize(country),  sanitize(buyer_type),   sanitize(product_need),
      ]
    );

    // Fire-and-forget — don't block the response on email
    sendNotification('buyer', { org_name, contact_name, email, country, buyer_type, product_need })
      .catch((err) => console.error('Email error:', err.message));

    return NextResponse.json(
      {
        success: true,
        message: 'Buyer inquiry received. We will match you with Canadian suppliers within 48 hours.',
        id: result.rows[0].id,
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    console.error('Buyer submission error:', err);
    return NextResponse.json({ error: 'Submission failed. Please try again.' }, { status: 500 });
  }
}
