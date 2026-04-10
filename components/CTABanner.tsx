'use client';
import styles from './CTABanner.module.css';

export default function CTABanner() {
  const scroll = () => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' });
  return (
    <div className={styles.banner}>
      <h2 className={styles.title}>Canada Is Open for Business.<br />To the Whole World.</h2>
      <p className={styles.sub}>Join buyers and suppliers on the platform built to move Canadian trade forward.</p>
      <div className={styles.ctas}>
        <button className={styles.btnWhite} onClick={scroll}>Start Sourcing from Canada</button>
        <button className={styles.btnOutline} onClick={scroll}>List Your Canadian Business</button>
      </div>
    </div>
  );
}
