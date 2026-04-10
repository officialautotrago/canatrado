import styles from './Ticker.module.css';

const ITEMS = [
  'Lumber & Timber', 'Maple Syrup & Agri-Food', 'Pharmaceuticals',
  'Clean Technology', 'Seafood & Aquaculture', 'Oil & Gas',
  'Mining & Minerals', 'Professional Services', 'Education & Training',
  'Tech & Software', 'Automotive Parts', 'Aerospace Components',
];

export default function Ticker() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <div className={styles.ticker}>
      <div className={styles.inner}>
        {doubled.map((item, i) => (
          <span key={i}>
            <span className={styles.item}>{item}</span>
            <span className={styles.dot}>·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
