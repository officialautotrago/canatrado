'use client';
import { useState } from 'react';
import styles from './PartnerSection.module.css';

const BENEFITS = [
  { text: '<strong>Instant export channel</strong> for your member businesses — no individual setup required per member.' },
  { text: '<strong>Co-branded portal</strong> so your organization is visible on every transaction your members make.' },
  { text: '<strong>Trade analytics dashboard</strong> — see which of your members are exporting, where, and at what volume.' },
  { text: '<strong>Membership value add</strong> — give your members a tangible, revenue-generating benefit of belonging.' },
  { text: '<strong>Revenue share</strong> — partner associations earn a share of transaction fees from member exports.' },
  { text: '<strong>Zero cost to partner</strong> — Canatrado funds the integration. Your members get a free, world-class export platform.' },
];

type FormState = 'idle' | 'loading' | 'success' | 'error';

export default function PartnerSection() {
  const [values, setValues] = useState({ org_name: '', contact_name: '', email: '', member_count: '' });
  const [state, setState] = useState<FormState>('idle');
  const [error, setError] = useState('');

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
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
      if (!res.ok) throw new Error(data.error || 'Submission failed');
      setState('success');
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Something went wrong.'); setState('error');
    }
  }

  return (
    <section className={styles.section} id="partner">
      <div className={styles.container}>
        <div className={styles.inner}>
          <div>
            <div className={styles.label}>Trade Associations & Government Agencies</div>
            <h2 className={styles.title}>Partner with Canatrado.<br />Unlock Exports for Your Members.</h2>
            <p className={styles.sub}>Trade associations, chambers of commerce, and government trade bodies can onboard their entire membership — at no cost.</p>
            <div className={styles.benefits}>
              {BENEFITS.map((b, i) => (
                <div key={i} className={styles.benefit}>
                  <div className={styles.check}>✓</div>
                  <p dangerouslySetInnerHTML={{ __html: b.text }} />
                </div>
              ))}
            </div>
          </div>

          <div className={styles.formBox}>
            <h3 className={styles.formTitle}>Request a Partnership Call</h3>
            {state === 'success' ? (
              <div className={styles.success}>
                <div className={styles.successIcon}>🤝</div>
                <h4>Request received!</h4>
                <p>Our partnerships team will reach out within 1 business day.</p>
              </div>
            ) : (
              <>
                <div className={styles.field}><label>Organization Name</label><input value={values.org_name} onChange={set('org_name')} placeholder="Association / Chamber / Agency" /></div>
                <div className={styles.field}><label>Your Name & Title</label><input value={values.contact_name} onChange={set('contact_name')} placeholder="Executive Director, CEO, etc." /></div>
                <div className={styles.field}><label>Email</label><input type="email" value={values.email} onChange={set('email')} placeholder="your@organization.ca" /></div>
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
                <p className={styles.note}>We respond within 1 business day.</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
