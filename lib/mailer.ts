// lib/mailer.ts — Email notifications with smart routing

import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host:   process.env.SMTP_HOST,
  port:   parseInt(process.env.SMTP_PORT || '587'),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// ── ROUTING ──────────────────────────────────────────────────────────────────

const ROUTING: Record<string, (string | undefined)[]> = {
  buyer:    [process.env.EMAIL_BUYERS, process.env.EMAIL_TRADE, process.env.EMAIL_ADMIN],
  supplier: [process.env.EMAIL_SUPPLIERS, process.env.EMAIL_ADMIN],
  partner:  [process.env.EMAIL_PARTNERS, process.env.EMAIL_ADMIN],
};

// ── INTERNAL NOTIFICATION TEMPLATES ──────────────────────────────────────────

function buyerHTML(d: Record<string, string>) {
  return `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0F0F0F;color:#F0EDE8;border-radius:4px;overflow:hidden;">
    <div style="background:#C8102E;padding:24px 32px;"><h1 style="margin:0;font-size:20px;color:#fff;">🌍 New Buyer Inquiry — Canatrado</h1></div>
    <div style="padding:32px;"><table style="width:100%;border-collapse:collapse;">
      <tr><td style="padding:10px 0;color:#888;font-size:13px;width:160px;">Organization</td><td style="padding:10px 0;font-weight:600;">${d.org_name}</td></tr>
      <tr><td style="padding:10px 0;color:#888;font-size:13px;">Contact</td><td style="padding:10px 0;">${d.contact_name}</td></tr>
      <tr><td style="padding:10px 0;color:#888;font-size:13px;">Email</td><td style="padding:10px 0;"><a href="mailto:${d.email}" style="color:#C8102E;">${d.email}</a></td></tr>
      <tr><td style="padding:10px 0;color:#888;font-size:13px;">Country</td><td style="padding:10px 0;">🌍 ${d.country}</td></tr>
      <tr><td style="padding:10px 0;color:#888;font-size:13px;">Buyer Type</td><td style="padding:10px 0;">${d.buyer_type || '—'}</td></tr>
      <tr><td style="padding:10px 0;color:#888;font-size:13px;vertical-align:top;">What They Need</td><td style="padding:10px 0;">${d.product_need || '—'}</td></tr>
      <tr><td style="padding:10px 0;color:#888;font-size:13px;">Submitted</td><td style="padding:10px 0;">${new Date().toUTCString()}</td></tr>
    </table>
    <div style="margin-top:24px;padding:16px;background:#1E1E1E;border-radius:4px;font-size:13px;color:#888;">
      <strong style="color:#F0EDE8;">Next Step:</strong> Reply to <a href="mailto:${d.email}" style="color:#C8102E;">${d.email}</a> within 48 hours.
    </div></div>
    <div style="padding:14px 32px;border-top:1px solid #222;font-size:12px;color:#555;">Canatrado Trade Platform · trade@canatrado.com</div>
  </div>`;
}

function supplierHTML(d: Record<string, string>) {
  return `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0F0F0F;color:#F0EDE8;border-radius:4px;overflow:hidden;">
    <div style="background:#C8102E;padding:24px 32px;"><h1 style="margin:0;font-size:20px;color:#fff;">🍁 New Supplier — Canatrado</h1></div>
    <div style="padding:32px;"><table style="width:100%;border-collapse:collapse;">
      <tr><td style="padding:10px 0;color:#888;font-size:13px;width:160px;">Business Name</td><td style="padding:10px 0;font-weight:600;">${d.business_name}</td></tr>
      <tr><td style="padding:10px 0;color:#888;font-size:13px;">Contact</td><td style="padding:10px 0;">${d.contact_name}</td></tr>
      <tr><td style="padding:10px 0;color:#888;font-size:13px;">Email</td><td style="padding:10px 0;"><a href="mailto:${d.email}" style="color:#C8102E;">${d.email}</a></td></tr>
      <tr><td style="padding:10px 0;color:#888;font-size:13px;">Category</td><td style="padding:10px 0;">${d.category || '—'}</td></tr>
      <tr><td style="padding:10px 0;color:#888;font-size:13px;">Province</td><td style="padding:10px 0;">🍁 ${d.province || '—'}</td></tr>
      <tr><td style="padding:10px 0;color:#888;font-size:13px;">Submitted</td><td style="padding:10px 0;">${new Date().toUTCString()}</td></tr>
    </table></div>
    <div style="padding:14px 32px;border-top:1px solid #222;font-size:12px;color:#555;">Canatrado Trade Platform · trade@canatrado.com</div>
  </div>`;
}

function partnerHTML(d: Record<string, string>) {
  return `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0F0F0F;color:#F0EDE8;border-radius:4px;overflow:hidden;">
    <div style="background:#B8912A;padding:24px 32px;"><h1 style="margin:0;font-size:20px;color:#fff;">🤝 New Partnership Request — Canatrado</h1></div>
    <div style="padding:32px;"><table style="width:100%;border-collapse:collapse;">
      <tr><td style="padding:10px 0;color:#888;font-size:13px;width:160px;">Organization</td><td style="padding:10px 0;font-weight:600;">${d.org_name}</td></tr>
      <tr><td style="padding:10px 0;color:#888;font-size:13px;">Contact</td><td style="padding:10px 0;">${d.contact_name}</td></tr>
      <tr><td style="padding:10px 0;color:#888;font-size:13px;">Email</td><td style="padding:10px 0;"><a href="mailto:${d.email}" style="color:#B8912A;">${d.email}</a></td></tr>
      <tr><td style="padding:10px 0;color:#888;font-size:13px;">Member Count</td><td style="padding:10px 0;">${d.member_count || '—'}</td></tr>
      <tr><td style="padding:10px 0;color:#888;font-size:13px;">Submitted</td><td style="padding:10px 0;">${new Date().toUTCString()}</td></tr>
    </table></div>
    <div style="padding:14px 32px;border-top:1px solid #222;font-size:12px;color:#555;">Canatrado Trade Platform · partners@canatrado.com</div>
  </div>`;
}

// ── AUTO-REPLY ────────────────────────────────────────────────────────────────

function autoReply(name: string, type: string): { subject: string; html: string } {
  const msgs: Record<string, { subject: string; body: string }> = {
    buyer:    { subject: 'Your Canatrado Sourcing Request — Received ✅', body: `We've received your sourcing request and will match you with verified Canadian suppliers within <strong>48 hours</strong>.` },
    supplier: { subject: 'Welcome to Canatrado — Listing Received ✅',    body: `We've received your listing and will be in touch within <strong>24 hours</strong> to complete your supplier profile.` },
    partner:  { subject: 'Canatrado Partnership Request — Received ✅',   body: `Our partnerships team will be in touch within <strong>1 business day</strong> to schedule a call.` },
  };
  const m = msgs[type];
  return {
    subject: m.subject,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0F0F0F;color:#F0EDE8;border-radius:4px;overflow:hidden;">
      <div style="background:#C8102E;padding:24px 32px;"><h1 style="margin:0;font-size:18px;color:#fff;">🍁 Canatrado — Canada's Export Platform</h1></div>
      <div style="padding:32px;">
        <p style="font-size:16px;">Hi ${name},</p>
        <p style="font-size:15px;line-height:1.7;color:rgba(240,237,232,0.8);">${m.body}</p>
        <div style="margin-top:28px;padding:18px;background:#1E1E1E;border-left:2px solid #C8102E;border-radius:3px;">
          <p style="margin:0;font-size:13px;color:#888;">The Canatrado Trade Team<br/>
          <a href="mailto:trade@canatrado.com" style="color:#C8102E;">trade@canatrado.com</a> ·
          <a href="https://canatrado.com" style="color:#C8102E;">canatrado.com</a></p>
        </div>
      </div>
      <div style="padding:14px 32px;border-top:1px solid #222;font-size:12px;color:#555;">© Canatrado · Canada's Export Platform to the World 🍁</div>
    </div>`,
  };
}

// ── SEND FUNCTION ─────────────────────────────────────────────────────────────

export async function sendNotification(type: string, data: Record<string, string>) {
  const recipients = (ROUTING[type] || []).filter(Boolean) as string[];
  if (!recipients.length) return;

  const templates: Record<string, (d: Record<string, string>) => string> = {
    buyer: buyerHTML, supplier: supplierHTML, partner: partnerHTML,
  };
  const subjects: Record<string, string> = {
    buyer: '🌍 New Buyer Inquiry', supplier: '🍁 New Supplier Registration', partner: '🤝 New Partnership Request',
  };

  // 1. Internal notification
  await transporter.sendMail({
    from:    `"Canatrado Platform" <${process.env.SMTP_USER}>`,
    to:      recipients.join(', '),
    subject: `${subjects[type]} — ${data.org_name || data.business_name}`,
    html:    templates[type](data),
  });

  // 2. Auto-reply to submitter
  const reply = autoReply(data.contact_name || data.org_name || 'there', type);
  await transporter.sendMail({
    from:    `"Canatrado Trade Team" <${process.env.SMTP_USER}>`,
    to:      data.email,
    subject: reply.subject,
    html:    reply.html,
  });

  console.log(`✅ Emails sent for ${type}: ${data.email}`);
}
