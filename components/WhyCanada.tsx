import styles from './WhyCanada.module.css';

const POINTS = [
  { icon: '🤝', title: 'Globally Trusted Brand',      body: "Canada's reputation for quality, transparency, and rule of law makes Canadian products the trusted choice for governments and enterprises worldwide." },
  { icon: '🌐', title: 'Trade Agreement Access',      body: "Canada's network — CETA, CPTPP, CUSMA, CAFTA — gives buyers in 50+ partner countries preferential tariff access." },
  { icon: '📦', title: 'Abundant, Diverse Supply',    body: "World's second largest country by area. Top-10 producer of lumber, potash, uranium, nickel, aluminum, wheat, and canola." },
  { icon: '🛡️', title: 'Supply Chain Resilience',    body: 'Reduce dependency on single-country supply. Canadian exports offer a stable, politically neutral alternative for long-term procurement strategies.' },
];

const METRICS = [
  { label: 'Total Annual Exports',        value: '$800B+',       pct: 90 },
  { label: 'Trade Agreement Partners',    value: '50+ Countries', pct: 68 },
  { label: 'Global Lumber Market Share',  value: '#1 Exporter',  pct: 85 },
  { label: 'Potash Global Share',         value: '~30%',         pct: 72 },
  { label: 'Ease of Doing Business',      value: 'Top 10 Global', pct: 80 },
];

export default function WhyCanada() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.label}>Why Canada</div>
        <div className={styles.grid}>
          <div>
            <h2 className={styles.title}>The World Needs to<br />Diversify. Canada Delivers.</h2>
            <p className={styles.sub}>In a world navigating supply chain disruptions, trade wars, and single-country dependency risk — Canada stands apart.</p>
            <div className={styles.points}>
              {POINTS.map((p) => (
                <div key={p.title} className={styles.point}>
                  <div className={styles.pointIcon}>{p.icon}</div>
                  <div>
                    <h4 className={styles.pointTitle}>{p.title}</h4>
                    <p className={styles.pointBody}>{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.visual}>
            <div className={styles.visualLabel}>Canada by the Numbers</div>
            {METRICS.map((m) => (
              <div key={m.label} className={styles.metricRow}>
                <div>
                  <div className={styles.metricLabel}>{m.label}</div>
                  <div className={styles.metricValue}>{m.value}</div>
                </div>
                <div className={styles.barWrap}>
                  <div className={styles.bar} style={{ width: `${m.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
