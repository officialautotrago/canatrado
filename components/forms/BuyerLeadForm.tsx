'use client';
import { useState } from 'react';
import styles from './LeadForm.module.css';

interface Props {
  compact?: boolean;
}

export default function BuyerLeadForm({ compact }: Props) {
  const [values, setValues] = useState({
    org_name: '', contact_name: '', email: '', country: '', buyer_type: '', product_need: '',
  });
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const set = (k: keyof typeof values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setValues(v => ({ ...v, [k]: e.target.value }));

  async function submit() {
    if (!values.org_name || !values.contact_name || !values.email || !values.country) {
      setError('Please fill in Organization, Name, Email, and Country.'); return;
    }
    setState('loading'); setError('');
    try {
      const res = await fetch('/api/submit/buyer', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      setState('success');
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong.');
      setState('error');
    }
  }

  if (state === 'success') {
    return (
      <div className={styles.card}>
        <div className={styles.success}>
          <div className={styles.successIcon}>✅</div>
          <h3>Request Received!</h3>
          <p>Our trade team will match you with verified Canadian suppliers within <strong>48 hours</strong>. Check your inbox for a confirmation email.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.cardHead}>
        <h3 className={styles.cardTitle}>🌍 Source from Canada</h3>
        <p className={styles.cardSub}>Tell us what you need. We&apos;ll find the right Canadian supplier.</p>
      </div>
      <div className={styles.fields}>
        <div className={styles.row}>
          <div className={styles.field}>
            <label>Organization / Name *</label>
            <input value={values.org_name} onChange={set('org_name')} placeholder="Company or your name" />
          </div>
          <div className={styles.field}>
            <label>Your Role</label>
            <input value={values.contact_name} onChange={set('contact_name')} placeholder="CEO, Procurement Manager…" />
          </div>
        </div>
        <div className={styles.row}>
          <div className={styles.field}>
            <label>Email Address *</label>
            <input type="email" value={values.email} onChange={set('email')} placeholder="your@email.com" />
          </div>
          <div className={styles.field}>
            <label>Country *</label>
            <input value={values.country} onChange={set('country')} placeholder="Your country" />
          </div>
        </div>
        <div className={styles.field}>
          <label>Buyer Type</label>
          <select value={values.buyer_type} onChange={set('buyer_type')}>
            <option value="">Select type</option>
            <option>Government / Ministry</option>
            <option>Enterprise (B2B)</option>
            <option>Wholesale / Distributor</option>
            <option>Retail Chain</option>
            <option>Individual / Consumer</option>
          </select>
        </div>
        {!compact && (
          <div className={styles.field}>
            <label>What do you need from Canada?</label>
            <textarea value={values.product_need} onChange={set('product_need')} placeholder="Describe the product, quantity, and how often you need it…" />
          </div>
        )}
        {error && <p className={styles.errorMsg}>{error}</p>}
        <button className={styles.submit} onClick={submit} disabled={state === 'loading'}>
          {state === 'loading' ? 'Submitting…' : 'Submit Sourcing Request →'}
        </button>
        <p className={styles.note}>Free to use · No commitment · Response within 48 hours</p>
      </div>
    </div>
  );
}
