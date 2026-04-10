import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import PageLayout from '@/components/ui/PageLayout';
import { CATEGORIES, getCategoryBySlug } from '@/lib/categories';
import styles from './page.module.css';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = getCategoryBySlug(params.slug);
  if (!cat) return {};
  return {
    title: `${cat.title} Exports from Canada — Canatrado`,
    description: cat.description.slice(0, 160),
  };
}

export default function CategoryPage({ params }: Props) {
  const cat = getCategoryBySlug(params.slug);
  if (!cat) notFound();

  const related = CATEGORIES.filter((c) => c.slug !== cat.slug).slice(0, 4);

  return (
    <PageLayout>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <Link href="/categories" className={styles.breadcrumb}>← All Categories</Link>
          <div className={styles.heroTop}>
            <div className={styles.heroIcon}>{cat.icon}</div>
            <div>
              <div className={styles.heroLabel}>Canadian Export</div>
              <h1 className={styles.heroTitle}>{cat.title}</h1>
              <p className={styles.heroSub}>{cat.description}</p>
            </div>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <span className={styles.heroStatN}>{cat.heroStat.n}</span>
              <span className={styles.heroStatL}>{cat.heroStat.l}</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatN}>{cat.exportValue}</span>
              <span className={styles.heroStatL}>Export Value</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatN}>{cat.tradeAgreements.length}</span>
              <span className={styles.heroStatL}>Trade Agreements</span>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className={styles.mainSection}>
        <div className={styles.container}>
          <div className={styles.grid}>

            {/* LEFT — Products & Provinces */}
            <div className={styles.left}>
              <div className={styles.block}>
                <div className={styles.blockLabel}>Products Available</div>
                <div className={styles.productGrid}>
                  {cat.products.map((p) => (
                    <div key={p} className={styles.productItem}>
                      <span className={styles.productDot} />
                      {p}
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.block}>
                <div className={styles.blockLabel}>Top Producing Provinces</div>
                <div className={styles.provinces}>
                  {cat.topProvinces.map((p) => (
                    <div key={p} className={styles.provinceCard}>
                      <span className={styles.maplePin}>🍁</span>
                      {p}
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.block}>
                <div className={styles.blockLabel}>Trade Agreement Access</div>
                <div className={styles.agreements}>
                  {cat.tradeAgreements.map((a) => (
                    <div key={a} className={styles.agreement}>
                      <span className={styles.agreementIcon}>✓</span>
                      {a}
                    </div>
                  ))}
                </div>
                <p className={styles.agreementNote}>Buyers in eligible partner countries may benefit from reduced or zero tariffs on {cat.title.toLowerCase()} imports from Canada.</p>
              </div>
            </div>

            {/* RIGHT — CTA Sidebar */}
            <div className={styles.right}>
              <div className={styles.ctaBox}>
                <div className={styles.ctaBoxLabel}>Source This Category</div>
                <h3 className={styles.ctaBoxTitle}>Find Canadian {cat.title} Suppliers</h3>
                <p className={styles.ctaBoxBody}>Submit a sourcing request and our team will match you with verified Canadian {cat.title.toLowerCase()} suppliers within 48 hours.</p>
                <Link href="/buyers" className={styles.btnPrimary}>Submit Sourcing Request</Link>
                <Link href="/contact" className={styles.btnSecondary}>Talk to a Trade Specialist</Link>
                <div className={styles.ctaNote}>Free to use · No commitment required</div>
              </div>

              <div className={styles.supplierBox}>
                <div className={styles.supplierBoxLabel}>Canadian Supplier?</div>
                <p className={styles.supplierBoxBody}>List your {cat.title.toLowerCase()} business on Canatrado for free and connect with buyers in 190+ countries.</p>
                <Link href="/suppliers" className={styles.btnOutline}>List Your Business Free →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED CATEGORIES */}
      <section className={styles.relatedSection}>
        <div className={styles.container}>
          <div className={styles.relatedLabel}>More Categories</div>
          <div className={styles.relatedGrid}>
            {related.map((c) => (
              <Link key={c.slug} href={`/categories/${c.slug}`} className={styles.relatedCard}>
                <span className={styles.relatedIcon}>{c.icon}</span>
                <div>
                  <div className={styles.relatedTitle}>{c.title}</div>
                  <div className={styles.relatedSub}>{c.sub}</div>
                </div>
                <span className={styles.relatedArrow}>→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
