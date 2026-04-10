'use client';
import styles from './Audience.module.css';

const CARDS = [
  { icon: '🏛️', tag: 'Government', title: 'Government Procurement',        body: 'Ministries and agencies sourcing Canadian goods, natural resources, and services for national projects. Get verified, traceable, trade-compliant supply chains — direct from Canada.', cta: 'Start a government inquiry →' },
  { icon: '🏢', tag: 'Business',   title: 'B2B Importers & Distributors',  body: 'Wholesalers, distributors, and enterprises importing Canadian goods at scale. Access verified suppliers, negotiate directly, and manage bulk orders with full logistics support.', cta: 'Open a business account →' },
  { icon: '🛒', tag: 'Consumer',   title: 'Direct Consumers Worldwide',    body: 'Individuals who want authentic Canadian products delivered to their door — from premium maple products to Canadian health goods and specialty items.', cta: 'Shop Canadian →' },
  { icon: '🍁', tag: 'Supplier',   title: 'Canadian Businesses & Producers', body: 'Manufacturers, farmers, service providers, and exporters ready to go global. List for free, get matched with qualified international buyers, and let us handle the rest.', cta: 'List your business free →' },
];

export default function Audience() {
  const scroll = () => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });
  return (
    <section className={styles.section} id="audience">
      <div className={styles.container}>
        <div className={styles.label}>Who We Serve</div>
        <h2 className={styles.title}>Built for Every Side<br />of Global Trade</h2>
        <div className={styles.grid}>
          {CARDS.map((c) => (
            <div key={c.tag} className={styles.card}>
              <div className={styles.icon}>{c.icon}</div>
              <div className={styles.tag}>{c.tag}</div>
              <h3 className={styles.cardTitle}>{c.title}</h3>
              <p className={styles.cardBody}>{c.body}</p>
              <button className={styles.cardCta} onClick={scroll}>{c.cta}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
