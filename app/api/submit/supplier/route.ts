import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { sendNotification } from '@/lib/mailer';
import { validateEmail, sanitize } from '@/lib/utils';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { business_name, contact_name, email, category, province } = body;

    if (!business_name || !contact_name || !email) {
      return NextResponse.json(
        { error: 'Missing required fields: business_name, contact_name, email' },
        { status: 400 }
      );
    }
    if (!validateEmail(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    const result = await query<{ id: string; created_at: string }>(
      `INSERT INTO suppliers (business_name, contact_name, email, category, province)
       VALUES ($1, $2, $3, $4, $5) RETURNING id, created_at`,
      [
        sanitize(business_name), sanitize(contact_name), sanitize(email),
        sanitize(category),      sanitize(province),
      ]
    );

    sendNotification('supplier', { business_name, contact_name, email, category, province })
      .catch((err) => console.error('Email error:', err.message));

    return NextResponse.json(
      {
        success: true,
        message: 'Supplier registration received. We will be in touch within 24 hours.',
        id: result.rows[0].id,
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    console.error('Supplier submission error:', err);
    return NextResponse.json({ error: 'Submission failed. Please try again.' }, { status: 500 });
  }
}
