import styles from './PageHero.module.css';

interface Props {
  label: string;
  title: React.ReactNode;
  sub?: string;
  accent?: 'red' | 'gold';
}

export default function PageHero({ label, title, sub, accent = 'red' }: Props) {
  return (
    <section className={`${styles.hero} ${styles[accent]}`}>
      <div className={styles.bg} />
      <div className={styles.content}>
        <div className={styles.label}>{label}</div>
        <h1 className={styles.title}>{title}</h1>
        {sub && <p className={styles.sub}>{sub}</p>}
      </div>
    </section>
  );
}
