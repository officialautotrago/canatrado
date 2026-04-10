import styles from './TrustSignals.module.css';

const CARDS = [
  { icon: '🔐', title: 'Verified Suppliers Only',        body: 'Every Canadian supplier is verified through a multi-step identity, registration, and product authenticity process before listing.' },
  { icon: '💳', title: 'Secure Escrow Payments',         body: 'Funds are held in escrow and released to suppliers only upon confirmed delivery — protecting buyers on every order.' },
  { icon: '📄', title: 'Full Trade Compliance',          body: 'Automated customs documentation, export permits, certificates of origin, and compliance filings for every shipment.' },
  { icon: '📍', title: 'Real-Time Shipment Tracking',    body: 'End-to-end visibility from Canadian warehouse to international destination — live tracking for every order.' },
  { icon: '🤖', title: 'AI-Powered Matching',            body: 'Our smart trade engine matches buyers with the best-fit suppliers based on product specs, volume, timeline, and destination.' },
  { icon: '💬', title: 'Dedicated Trade Support',        body: 'Human trade specialists available via WhatsApp, email, and phone for government and enterprise accounts.' },
];

export default function TrustSignals() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.label}>Why Trust Canatrado</div>
        <h2 className={styles.title}>Trade Infrastructure<br />You Can Count On</h2>
        <div className={styles.grid}>
          {CARDS.map((c) => (
            <div key={c.title} className={styles.card}>
              <div className={styles.icon}>{c.icon}</div>
              <h4 className={styles.cardTitle}>{c.title}</h4>
              <p className={styles.cardBody}>{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
