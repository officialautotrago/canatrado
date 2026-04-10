'use client';
import { useState } from 'react';
import styles from './RegisterForms.module.css';

type FormState = 'idle' | 'loading' | 'success' | 'error';

function useForm<T extends Record<string, string>>(initial: T) {
  const [values, setValues] = useState<T>(initial);
  const set = (k: keyof T) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));
  return { values, set };
}

// ── SUPPLIER FORM ─────────────────────────────────────────────────────────────
function SupplierForm() {
  const { values, set } = useForm({ business_name: '', contact_name: '', email: '', category: '', province: '' });
  const [state, setState] = useState<FormState>('idle');
  const [error, setError] = useState('');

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
      setError(e instanceof Error ? e.message : 'Something went wrong.'); setState('error');
    }
  }

  if (state === 'success') return (
    <div className={styles.card}>
      <div className={styles.success}><div className={styles.successIcon}>✅</div><h4>You&apos;re on the list!</h4><p>We&apos;ll be in touch within 24 hours to complete your supplier profile.</p></div>
    </div>
  );

  return (
    <div className={styles.card}>
      <h3 className={styles.cardTitle}>🍁 List Your Canadian Business</h3>
      <p className={styles.cardSub}>Free to join. Get matched with qualified international buyers across 190+ countries.</p>
      <div className={styles.field}><label>Business Name</label><input value={values.business_name} onChange={set('business_name')} placeholder="Your company name" /></div>
      <div className={styles.field}><label>Contact Name</label><input value={values.contact_name} onChange={set('contact_name')} placeholder="Full name" /></div>
      <div className={styles.field}><label>Email Address</label><input type="email" value={values.email} onChange={set('email')} placeholder="you@company.ca" /></div>
      <div className={styles.field}>
        <label>Product / Service Category</label>
        <select value={values.category} onChange={set('category')}>
          <option value="">Select a category</option>
          {['Agri-Food & Beverages','Lumber & Timber','Mining & Minerals','Energy & Oil & Gas','Seafood & Aquaculture','Pharmaceuticals & Health','Clean Technology','Technology & Software','Automotive Parts','Aerospace & Defence','Education & Training','Professional Services','Fashion & Apparel','Construction & Materials','Other'].map(c => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div className={styles.field}>
        <label>Province / Territory</label>
        <select value={values.province} onChange={set('province')}>
          <option value="">Select province</option>
          {['Ontario','Quebec','British Columbia','Alberta','Saskatchewan','Manitoba','Nova Scotia','New Brunswick','Newfoundland & Labrador','PEI','Yukon','NWT','Nunavut'].map(p => <option key={p}>{p}</option>)}
        </select>
      </div>
      {error && <p className={styles.errorMsg}>{error}</p>}
      <button className={styles.submit} onClick={submit} disabled={state === 'loading'}>
        {state === 'loading' ? 'Submitting…' : 'List My Business Free →'}
      </button>
      <p className={styles.note}>No fees to list. Canatrado earns only when you make a sale.</p>
    </div>
  );
}

// ── BUYER FORM ────────────────────────────────────────────────────────────────
function BuyerForm() {
  const { values, set } = useForm({ org_name: '', contact_name: '', email: '', country: '', buyer_type: '', product_need: '' });
  const [state, setState] = useState<FormState>('idle');
  const [error, setError] = useState('');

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
      setError(e instanceof Error ? e.message : 'Something went wrong.'); setState('error');
    }
  }

  if (state === 'success') return (
    <div className={styles.card}>
      <div className={styles.success}><div className={styles.successIcon}>✅</div><h4>Request received!</h4><p>Our trade team will reach out within 48 hours with matched Canadian suppliers.</p></div>
    </div>
  );

  return (
    <div className={styles.card}>
      <h3 className={styles.cardTitle}>🌍 Source from Canada</h3>
      <p className={styles.cardSub}>Tell us what you need. Our team will match you with verified Canadian suppliers within 48 hours.</p>
      <div className={styles.field}><label>Organization Name</label><input value={values.org_name} onChange={set('org_name')} placeholder="Company / Ministry / Organization" /></div>
      <div className={styles.field}><label>Your Name & Role</label><input value={values.contact_name} onChange={set('contact_name')} placeholder="Name — Procurement Manager, CEO, etc." /></div>
      <div className={styles.field}><label>Email Address</label><input type="email" value={values.email} onChange={set('email')} placeholder="your@email.com" /></div>
      <div className={styles.field}><label>Country</label><input value={values.country} onChange={set('country')} placeholder="Your country" /></div>
      <div className={styles.field}>
        <label>Buyer Type</label>
        <select value={values.buyer_type} onChange={set('buyer_type')}>
          <option value="">Select buyer type</option>
          {['Government / Ministry','Enterprise (B2B)','Wholesale / Distributor','Retail Chain','Individual / Consumer'].map(t => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className={styles.field}><label>What do you need from Canada?</label><textarea value={values.product_need} onChange={set('product_need')} placeholder="Describe the product, quantity, frequency of need…" /></div>
      {error && <p className={styles.errorMsg}>{error}</p>}
      <button className={styles.submit} onClick={submit} disabled={state === 'loading'}>
        {state === 'loading' ? 'Submitting…' : 'Submit Sourcing Request →'}
      </button>
      <p className={styles.note}>We respond within 48 hours with matched supplier options.</p>
    </div>
  );
}

// ── SECTION ───────────────────────────────────────────────────────────────────
export default function RegisterForms() {
  return (
    <section className={styles.section} id="register">
      <div className={styles.container}>
        <div className={styles.label}>Get Started</div>
        <h2 className={styles.title}>Join the Platform.<br />Free to Start.</h2>
        <p className={styles.sub}>Whether you&apos;re a Canadian business ready to export or a global buyer ready to source — your journey starts here.</p>
        <div className={styles.grid}>
          <SupplierForm />
          <BuyerForm />
        </div>
      </div>
    </section>
  );
}
