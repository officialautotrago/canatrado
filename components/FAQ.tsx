'use client';
import { useState } from 'react';
import styles from './FAQ.module.css';

const FAQS = [
  { q: 'Is it free to list my Canadian business?',           a: 'Yes — listing on Canatrado is completely free for Canadian businesses. We earn a small transaction fee only when you successfully complete a sale. No subscription, no upfront cost.' },
  { q: 'Which countries can I import from Canada to?',       a: 'Canatrado serves buyers in 190+ countries globally — across Africa, Asia, the Middle East, Latin America, Europe, and beyond. Our logistics network covers all major markets.' },
  { q: 'How does end-to-end facilitation work?',             a: 'Once a buyer places an order, Canatrado coordinates everything: purchase confirmation with the supplier, export documentation, freight booking, customs clearance, and last-mile delivery. Both parties track progress in real time.' },
  { q: 'Can government agencies use Canatrado for procurement?', a: 'Yes. Canatrado has a dedicated Government Procurement track with formal inquiry workflows, compliance documentation, and dedicated account management for ministry and agency buyers.' },
  { q: 'What currencies and payment methods are supported?', a: 'We support major currencies including CAD, USD, EUR, GBP, and several African and Asian currencies. Payment methods include wire transfer, credit card, and escrow-based trade finance for large orders.' },
  { q: 'How quickly can I get matched with a supplier?',     a: 'Most buyer sourcing requests are matched with verified Canadian suppliers within 24–48 hours. For large government or enterprise orders, a dedicated trade specialist is assigned within the same business day.' },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const toggle = (i: number) => setOpen(open === i ? null : i);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.label}>FAQs</div>
        <h2 className={styles.title}>Common Questions</h2>
        <div className={styles.list}>
          {FAQS.map((f, i) => (
            <div key={i} className={`${styles.item} ${open === i ? styles.open : ''}`}>
              <button className={styles.q} onClick={() => toggle(i)}>
                <span>{f.q}</span>
                <span className={styles.toggle}>{open === i ? '−' : '+'}</span>
              </button>
              {open === i && <div className={styles.a}>{f.a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
