'use client';
import { useState } from 'react';
import styles from './LeadForm.module.css';

export default function ContactForm() {
  const [values, setValues] = useState({ org_name: '', contact_name: '', email: '', country: '', buyer_type: '', product_need: '' });
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const set = (k: keyof typeof values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setValues(v => ({ ...v, [k]: e.target.value }));

  async function submit() {
    if (!values.contact_name || !values.email) {
      setError('Please provide your name and email.'); return;
    }
    setState('loading'); setError('');
    // Route as buyer inquiry — covers all contact types
    try {
      const payload = {
        ...values,
        org_name: values.org_name || values.contact_name,
        country: values.country || 'Not specified',
      };
      const res = await fetch('/api/submit/buyer', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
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
        <div className={styles.successIcon}>✅</div>
        <h3>Message Sent!</h3>
        <p>Our team will be in touch within <strong>1 business day</strong>.</p>
      </div>
    </div>
  );

  return (
    <div className={styles.card}>
      <div className={styles.fields}>
        <div className={styles.row}>
          <div className={styles.field}><label>Your Name *</label><input value={values.contact_name} onChange={set('contact_name')} placeholder="Full name" /></div>
          <div className={styles.field}><label>Organization</label><input value={values.org_name} onChange={set('org_name')} placeholder="Company / ministry / association" /></div>
        </div>
        <div className={styles.row}>
          <div className={styles.field}><label>Email *</label><input type="email" value={values.email} onChange={set('email')} placeholder="your@email.com" /></div>
          <div className={styles.field}><label>Country</label><input value={values.country} onChange={set('country')} placeholder="Your country" /></div>
        </div>
        <div className={styles.field}>
          <label>I am a…</label>
          <select value={values.buyer_type} onChange={set('buyer_type')}>
            <option value="">Select</option>
            <option>Buyer / Importer</option>
            <option>Canadian Supplier</option>
            <option>Trade Association / Chamber</option>
            <option>Government Agency</option>
            <option>Media / Press</option>
            <option>Other</option>
          </select>
        </div>
        <div className={styles.field}><label>Message</label><textarea value={values.product_need} onChange={set('product_need')} placeholder="How can we help you?" /></div>
        {error && <p className={styles.errorMsg}>{error}</p>}
        <button className={styles.submit} onClick={submit} disabled={state === 'loading'}>
          {state === 'loading' ? 'Sending…' : 'Send Message →'}
        </button>
        <p className={styles.note}>We respond within 1 business day.</p>
      </div>
    </div>
  );
}
