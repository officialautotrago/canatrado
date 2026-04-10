import styles from './HowItWorks.module.css';

const STEPS = [
  { n: '01', title: 'Discover',          body: 'AI-powered search and smart matching connects global buyers with the right Canadian suppliers across every product category and industry.' },
  { n: '02', title: 'Verify & Quote',    body: 'Every supplier is verified. Buyers receive instant quotes with full price transparency, minimum order quantities, and delivery timelines.' },
  { n: '03', title: 'Comply & Document', body: 'We generate all export/import documentation, certificates of origin, customs filings, and trade compliance paperwork automatically.' },
  { n: '04', title: 'Pay Securely',      body: 'Multi-currency payments, escrow protection, and trade finance options give buyers and sellers confidence on every transaction.' },
  { n: '05', title: 'Ship & Track',      body: 'End-to-end logistics coordination — freight, customs clearance, last-mile delivery — with real-time tracking from Canada to door.' },
  { n: '06', title: 'Repeat & Scale',    body: 'Relationship management, reorder automation, and trade analytics help buyers and suppliers build lasting, scalable partnerships.' },
];

export default function HowItWorks() {
  return (
    <section className={styles.section} id="how">
      <div className={styles.container}>
        <div className={styles.label}>The Platform</div>
        <h2 className={styles.title}>Trade Made Effortless.<br />From Canada to Everywhere.</h2>
        <p className={styles.sub}>Canatrado handles every step of the export journey — so Canadian suppliers focus on producing and global buyers focus on growing.</p>
        <div className={styles.grid}>
          {STEPS.map((s) => (
            <div key={s.n} className={styles.step}>
              <div className={styles.num}>{s.n}</div>
              <h3 className={styles.stepTitle}>{s.title}</h3>
              <p className={styles.stepBody}>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
