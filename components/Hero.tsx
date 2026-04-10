'use client';
import styles from './Hero.module.css';

export default function Hero() {
  const scroll = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className={styles.hero}>
      <div className={styles.bg} />
      <svg className={styles.leaf} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path fill="#C8102E" d="M50 5 C50 5 55 20 65 22 C60 25 58 28 62 35 C57 32 54 33 54 38 C52 36 51 34 50 36 C49 34 48 36 46 38 C46 33 43 32 38 35 C42 28 40 25 35 22 C45 20 50 5 50 5Z M48 38 L45 70 L50 75 L55 70 L52 38Z" />
      </svg>
      <div className={styles.content}>
        <div className={styles.badge}>🍁 Made in Canada · Delivered to the World</div>
        <h1 className={styles.h1}>
          The World&apos;s Gateway<br />to <em>Canadian</em> Trade
        </h1>
        <p className={styles.sub}>
          Governments, businesses, and consumers in 190+ countries can now discover, order, and receive
          Canadian goods, natural resources, and services — end-to-end, AI-powered, fully facilitated.
        </p>
        <div className={styles.ctas}>
          <button className={styles.btnPrimary} onClick={() => scroll('register')}>Source from Canada</button>
          <button className={styles.btnOutline} onClick={() => scroll('register')}>List Your Canadian Business</button>
        </div>
        <div className={styles.stats}>
          {[
            { n: '190+',      l: 'Countries Served' },
            { n: '$800B+',    l: 'Canadian Export Market' },
            { n: 'End-to-End', l: 'Fully Facilitated' },
            { n: 'AI-Powered', l: 'Smart Trade Matching' },
          ].map(({ n, l }) => (
            <div key={l} className={styles.stat}>
              <span className={styles.statN}>{n}</span>
              <span className={styles.statL}>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
