import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { sendNotification } from '@/lib/mailer';
import { validateEmail, sanitize } from '@/lib/utils';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { org_name, contact_name, email, member_count } = body;

    if (!org_name || !contact_name || !email) {
      return NextResponse.json(
        { error: 'Missing required fields: org_name, contact_name, email' },
        { status: 400 }
      );
    }
    if (!validateEmail(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    const result = await query<{ id: string; created_at: string }>(
      `INSERT INTO partners (org_name, contact_name, email, member_count)
       VALUES ($1, $2, $3, $4) RETURNING id, created_at`,
      [
        sanitize(org_name), sanitize(contact_name),
        sanitize(email),    sanitize(member_count),
      ]
    );

    sendNotification('partner', { org_name, contact_name, email, member_count })
      .catch((err) => console.error('Email error:', err.message));

    return NextResponse.json(
      {
        success: true,
        message: 'Partnership request received. Our team will reach out within 1 business day.',
        id: result.rows[0].id,
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    console.error('Partner submission error:', err);
    return NextResponse.json({ error: 'Submission failed. Please try again.' }, { status: 500 });
  }
}
