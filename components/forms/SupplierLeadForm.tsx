'use client';
import { useState } from 'react';
import styles from './LeadForm.module.css';

interface Props {
  compact?: boolean;
}

export default function SupplierLeadForm({ compact }: Props) {
  const [values, setValues] = useState({
    business_name: '', contact_name: '', email: '', category: '', province: '',
  });
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const set = (k: keyof typeof values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setValues(v => ({ ...v, [k]: e.target.value }));

  async function submit() {
    if (!values.business_name || !values.contact_name || !values.email) {
      setError('Please fill in Business Name, Contact Name, and Email.'); return;
    }
    setState('loading'); setError('');
    try {
      const res = await fetch('/api/submit/supplier', {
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
          <div className={styles.successIcon}>🍁</div>
          <h3>You&apos;re on the list!</h3>
          <p>We&apos;ll be in touch within <strong>24 hours</strong> to complete your supplier profile and connect you with international buyers.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.cardHead}>
        <h3 className={styles.cardTitle}>🍁 List Your Business Free</h3>
        <p className={styles.cardSub}>Join 100,000+ Canadian businesses exporting through Canatrado.</p>
      </div>
      <div className={styles.fields}>
        <div className={styles.row}>
          <div className={styles.field}>
            <label>Business Name *</label>
            <input value={values.business_name} onChange={set('business_name')} placeholder="Your company name" />
          </div>
          <div className={styles.field}>
            <label>Contact Name *</label>
            <input value={values.contact_name} onChange={set('contact_name')} placeholder="Your full name" />
          </div>
        </div>
        <div className={styles.field}>
          <label>Business Email *</label>
          <input type="email" value={values.email} onChange={set('email')} placeholder="you@yourcompany.ca" />
        </div>
        {!compact && (
          <>
            <div className={styles.field}>
              <label>Product / Service Category</label>
              <select value={values.category} onChange={set('category')}>
                <option value="">Select your category</option>
                {['Agri-Food & Beverages','Lumber & Timber','Mining & Minerals','Energy & Oil & Gas','Seafood & Aquaculture','Pharmaceuticals & Health','Clean Technology','Technology & Software','Automotive Parts','Aerospace & Defence','Education & Training','Professional Services','Fashion & Apparel','Construction & Materials','Cannabis & Hemp','Industrial Goods','Other'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className={styles.field}>
              <label>Province / Territory</label>
              <select value={values.province} onChange={set('province')}>
                <option value="">Select province</option>
                {['Ontario','Quebec','British Columbia','Alberta','Saskatchewan','Manitoba','Nova Scotia','New Brunswick','Newfoundland & Labrador','PEI','Yukon','NWT','Nunavut'].map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
          </>
        )}
        {error && <p className={styles.errorMsg}>{error}</p>}
        <button className={styles.submit} onClick={submit} disabled={state === 'loading'}>
          {state === 'loading' ? 'Submitting…' : 'List My Business Free →'}
        </button>
        <p className={styles.note}>Free to list · No monthly fees · We earn only when you sell</p>
      </div>
    </div>
  );
}
