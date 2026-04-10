import type { Metadata } from 'next';
import Link from 'next/link';
import PageLayout from '@/components/ui/PageLayout';
import PageHero from '@/components/ui/PageHero';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'How It Works — Canatrado',
  description: 'Learn how Canatrado connects global buyers with Canadian suppliers end-to-end, from discovery through delivery.',
};

const STEPS = [
  {
    n: '01', title: 'Register & Verify',
    icon: '🔐',
    body: 'Create your free account as a buyer or supplier. Canadian suppliers go through our multi-step verification: business registration check, identity verification, and product authenticity review. Buyers complete a simple profile to unlock supplier matching.',
    details: ['Business registration verification', 'Identity and document checks', 'Product/service category validation', 'Profile completion and activation'],
  },
  {
    n: '02', title: 'Discover & Match',
    icon: '🤖',
    body: "Our AI-powered trade engine analyses your sourcing request against Canatrado's full supplier database. It matches on product specs, volume requirements, delivery timelines, destination country, and trade agreement eligibility — returning ranked results within seconds.",
    details: ['Natural language sourcing requests', 'AI scoring across 12+ match dimensions', 'Trade agreement tariff optimization', 'Volume and MOQ compatibility filtering'],
  },
  {
    n: '03', title: 'Quote & Negotiate',
    icon: '📋',
    body: 'Receive structured quotes from matched suppliers with full price transparency — unit pricing, shipping estimates, lead times, and minimum order quantities. Communicate directly through the platform. Government and enterprise buyers get a dedicated trade specialist assigned.',
    details: ['Standardized quote format for easy comparison', 'Multi-supplier quote requests', 'Secure direct messaging', 'Dedicated specialist for orders over $50K'],
  },
  {
    n: '04', title: 'Comply & Document',
    icon: '📄',
    body: "We auto-generate every document your shipment needs: export permits, certificates of origin (CETA, CPTPP, CUSMA-compliant), customs declarations, phytosanitary certificates, and import documentation for the destination country. Zero manual paperwork.",
    details: ['Certificates of origin for all trade agreements', 'Customs classification and HS code assignment', 'Export control compliance checks', 'Destination-country import documentation'],
  },
  {
    n: '05', title: 'Pay Securely',
    icon: '💳',
    body: "Funds are held in escrow by Canatrado and only released to the supplier upon confirmed delivery. We support wire transfer, credit card, and trade finance facilities for large orders. Multi-currency including CAD, USD, EUR, GBP, and major African and Asian currencies.",
    details: ['Escrow protection on every order', 'Multi-currency support (CAD, USD, EUR, GBP +)', 'Trade finance for orders over $100K', 'Fraud and chargeback protection'],
  },
  {
    n: '06', title: 'Ship & Track',
    icon: '📦',
    body: "Canatrado coordinates freight booking, customs clearance at origin and destination, and last-mile delivery. Every shipment is tracked in real time on your dashboard — from Canadian warehouse to international door. Automated alerts at each milestone.",
    details: ['Ocean, air, and rail freight coordination', 'Customs clearance at both ends', 'Real-time GPS tracking dashboard', 'Milestone alerts via email and WhatsApp'],
  },
  {
    n: '07', title: 'Confirm & Release',
    icon: '✅',
    body: "Once you confirm delivery and quality, funds are released from escrow to the supplier. Our post-delivery quality dispute process protects buyers in the unlikely event of a discrepancy. Ratings are exchanged to build platform-wide trust.",
    details: ['Delivery confirmation and quality sign-off', '14-day dispute window', 'Escrow release upon confirmation', 'Mutual rating and review system'],
  },
  {
    n: '08', title: 'Repeat & Scale',
    icon: '📈',
    body: "Your trade history, supplier relationships, and document templates are all stored for one-click reorder. Analytics dashboards show spend by category, supplier performance, delivery metrics, and tariff savings. Built for one-off orders and long-term supply agreements alike.",
    details: ['One-click reorder from order history', 'Spend analytics and tariff savings reports', 'Supplier relationship management', 'Long-term supply agreement tools'],
  },
];

const TRUST = [
  { icon: '🏛️', title: 'Government-Grade', body: 'Formal procurement workflows, compliance documentation, and dedicated account management for ministry and agency buyers.' },
  { icon: '⚡', title: 'Fast Matching', body: 'Most sourcing requests are matched within 24–48 hours. Enterprise orders get a specialist assigned the same business day.' },
  { icon: '🌐', title: '190+ Countries', body: 'Our logistics and compliance network covers all major global markets, from North America to Africa, Asia, and beyond.' },
  { icon: '🔒', title: 'Always Secure', body: 'Escrow payments, verified suppliers only, and automated compliance on every single transaction.' },
];

export default function HowItWorksPage() {
  return (
    <PageLayout>
      <PageHero
        label="The Platform"
        title={<>Trade Made Effortless.<br />From Canada to Everywhere.</>}
        sub="Canatrado handles every step of the export journey — so Canadian suppliers focus on producing and global buyers focus on growing."
      />

      {/* STEPS */}
      <section className={styles.stepsSection}>
        <div className={styles.container}>
          <div className={styles.steps}>
            {STEPS.map((step, i) => (
              <div key={step.n} className={`${styles.step} ${i % 2 === 1 ? styles.stepAlt : ''}`}>
                <div className={styles.stepLeft}>
                  <div className={styles.stepNum}>{step.n}</div>
                  <div className={styles.stepIcon}>{step.icon}</div>
                  <h2 className={styles.stepTitle}>{step.title}</h2>
                  <p className={styles.stepBody}>{step.body}</p>
                </div>
                <div className={styles.stepRight}>
                  <div className={styles.detailBox}>
                    <div className={styles.detailLabel}>What this covers</div>
                    {step.details.map((d) => (
                      <div key={d} className={styles.detailItem}>
                        <span className={styles.detailCheck}>✓</span>
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className={styles.trustSection}>
        <div className={styles.container}>
          <div className={styles.trustGrid}>
            {TRUST.map((t) => (
              <div key={t.title} className={styles.trustCard}>
                <div className={styles.trustIcon}>{t.icon}</div>
                <h4>{t.title}</h4>
                <p>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaInner}>
            <h2 className={styles.ctaTitle}>Ready to start?</h2>
            <p className={styles.ctaSub}>Join as a buyer or supplier — free to start, no commitment required.</p>
            <div className={styles.ctaBtns}>
              <Link href="/buyers" className={styles.btnPrimary}>Source from Canada</Link>
              <Link href="/suppliers" className={styles.btnOutline}>List Your Business</Link>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
