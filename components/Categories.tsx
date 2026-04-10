import styles from './Categories.module.css';

const CATS = [
  { icon: '🌲', title: 'Lumber & Timber',    sub: 'Softwood, hardwood, panels' },
  { icon: '🌾', title: 'Agri-Food',          sub: 'Grains, pulses, canola, maple' },
  { icon: '🐟', title: 'Seafood',            sub: 'Atlantic fish, lobster, shrimp' },
  { icon: '⛏️', title: 'Mining & Minerals',  sub: 'Gold, nickel, potash, uranium' },
  { icon: '🛢️', title: 'Energy & Oil',       sub: 'Petroleum products, LNG' },
  { icon: '💊', title: 'Pharmaceuticals',    sub: 'Generics, health products' },
  { icon: '♻️', title: 'Clean Technology',   sub: 'Solar, EV, water treatment' },
  { icon: '✈️', title: 'Aerospace',          sub: 'Components, MRO, equipment' },
  { icon: '🚗', title: 'Automotive Parts',   sub: 'OEM parts, accessories' },
  { icon: '💻', title: 'Tech & Software',    sub: 'SaaS, IT services, AI tools' },
  { icon: '🎓', title: 'Education',          sub: 'Training, e-learning, consulting' },
  { icon: '🏗️', title: 'Construction',       sub: 'Materials, engineering services' },
  { icon: '👗', title: 'Fashion & Apparel',  sub: 'Luxury, outdoor, lifestyle brands' },
  { icon: '🏥', title: 'Healthcare',         sub: 'Medical devices, supplies' },
  { icon: '🌿', title: 'Cannabis & Hemp',    sub: 'Legal export markets' },
  { icon: '⚙️', title: 'Industrial Goods',  sub: 'Machinery, equipment, tools' },
];

export default function Categories() {
  return (
    <section className={styles.section} id="categories">
      <div className={styles.container}>
        <div className={styles.label}>Product Categories</div>
        <h2 className={styles.title}>Everything Canadian.<br />Every Industry.</h2>
        <p className={styles.sub}>From raw natural resources to finished goods and professional services — if it&apos;s made, grown, extracted, or delivered from Canada, it&apos;s on Canatrado.</p>
        <div className={styles.grid}>
          {CATS.map((c) => (
            <div key={c.title} className={styles.card}>
              <div className={styles.icon}>{c.icon}</div>
              <h4 className={styles.cardTitle}>{c.title}</h4>
              <p className={styles.cardSub}>{c.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
