import type { Metadata } from 'next';
import Link from 'next/link';
import PageLayout from '@/components/ui/PageLayout';
import PageHero from '@/components/ui/PageHero';
import { CATEGORIES } from '@/lib/categories';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Product Categories — Canatrado',
  description: 'Browse all Canadian export categories — from lumber and agri-food to clean technology and aerospace.',
};

export default function CategoriesPage() {
  return (
    <PageLayout>
      <PageHero
        label="Product Categories"
        title={<>Everything Canadian.<br />Every Industry.</>}
        sub="From raw natural resources to finished goods and professional services — if it's made, grown, extracted, or delivered from Canada, it's on Canatrado."
      />

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {CATEGORIES.map((cat) => (
              <Link key={cat.slug} href={`/categories/${cat.slug}`} className={styles.card}>
                <div className={styles.cardTop}>
                  <div className={styles.icon}>{cat.icon}</div>
                  <div className={styles.stat}>
                    <span className={styles.statN}>{cat.heroStat.n}</span>
                    <span className={styles.statL}>{cat.heroStat.l}</span>
                  </div>
                </div>
                <h3 className={styles.title}>{cat.title}</h3>
                <p className={styles.sub}>{cat.sub}</p>
                <div className={styles.provinces}>
                  {cat.topProvinces.slice(0, 3).map((p) => (
                    <span key={p} className={styles.province}>{p}</span>
                  ))}
                </div>
                <div className={styles.cta}>Explore category →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaInner}>
            <div className={styles.ctaLeft}>
              <h2 className={styles.ctaTitle}>Don&apos;t see your product?</h2>
              <p className={styles.ctaSub}>Canatrado covers the full breadth of Canadian exports. Contact our trade team and we&apos;ll find the right Canadian supplier for your specific need.</p>
            </div>
            <div className={styles.ctaRight}>
              <Link href="/buyers" className={styles.btnPrimary}>Submit a Sourcing Request</Link>
              <Link href="/contact" className={styles.btnOutline}>Talk to Our Team</Link>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
