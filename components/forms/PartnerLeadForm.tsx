'use client';
import { useState } from 'react';
import styles from './LeadForm.module.css';

export default function PartnerLeadForm() {
  const [values, setValues] = useState({ org_name: '', contact_name: '', email: '', member_count: '' });
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const set = (k: keyof typeof values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setValues(v => ({ ...v, [k]: e.target.value }));

  async function submit() {
    if (!values.org_name || !values.contact_name || !values.email) {
      setError('Please fill in Organization Name, Contact Name, and Email.'); return;
    }
    setState('loading'); setError('');
    try {
      const res = await fetch('/api/submit/partner', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setState('success');
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong.'); setState('error');
    }
  }

  if (state === 'success') return (
    <div className={styles.card}>
      <div className={styles.success}>
        <div className={styles.successIcon}>🤝</div>
        <h3>Request Received!</h3>
        <p>Our partnerships team will reach out within <strong>1 business day</strong> to schedule a call.</p>
      </div>
    </div>
  );

  return (
    <div className={styles.card}>
      <div className={styles.cardHead}>
        <h3 className={styles.cardTitle}>🤝 Request a Partnership Call</h3>
        <p className={styles.cardSub}>Zero cost to your organization. We respond within 1 business day.</p>
      </div>
      <div className={styles.fields}>
        <div className={styles.field}><label>Organization Name *</label><input value={values.org_name} onChange={set('org_name')} placeholder="Association / Chamber / Agency" /></div>
        <div className={styles.field}><label>Your Name & Title *</label><input value={values.contact_name} onChange={set('contact_name')} placeholder="Executive Director, CEO, etc." /></div>
        <div className={styles.field}><label>Email Address *</label><input type="email" value={values.email} onChange={set('email')} placeholder="your@organization.ca" /></div>
        <div className={styles.field}>
          <label>Approximate Member Count</label>
          <select value={values.member_count} onChange={set('member_count')}>
            <option value="">Select range</option>
            {['Under 100','100 – 500','500 – 2,000','2,000 – 10,000','10,000+'].map(o => <option key={o}>{o}</option>)}
          </select>
        </div>
        {error && <p className={styles.errorMsg}>{error}</p>}
        <button className={styles.submit} onClick={submit} disabled={state === 'loading'}>
          {state === 'loading' ? 'Submitting…' : 'Request Partnership Call →'}
        </button>
        <p className={styles.note}>Zero cost · Revenue share available · Response within 1 business day</p>
      </div>
    </div>
  );
}
