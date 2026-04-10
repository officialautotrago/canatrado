import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import PageLayout from '@/components/ui/PageLayout';
import SupplierLeadForm from '@/components/forms/SupplierLeadForm';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'List Your Canadian Business — Export to 190+ Countries | Canatrado',
  description: 'Canadian manufacturers, farmers, and service providers: list free on Canatrado and reach buyers in 190+ countries. AI-powered matching, full trade facilitation, zero upfront cost.',
  keywords: 'Canadian exporter, export from Canada, Canadian business global, sell internationally Canada, Canadian supplier platform, how to export from Canada',
  openGraph: {
    title: 'List Your Canadian Business Free — Canatrado',
    description: 'Join 100,000+ Canadian businesses exporting to the world. Free to list. AI-matched buyers. Full trade facilitation.',
    url: 'https://canatrado.com/suppliers',
    images: [{ url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80', width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://canatrado.com/suppliers' },
};

const BENEFITS = [
  {
    icon: '🌍',
    title: 'Reach 190+ Countries Instantly',
    body: 'The moment your listing goes live, it\'s visible to governments, distributors, and consumers across Africa, Asia, the Middle East, Latin America, Europe, and beyond.',
    stat: '190+', statLabel: 'Countries',
  },
  {
    icon: '🤖',
    title: 'AI Matches You with Qualified Buyers',
    body: 'Our trade engine analyses buyer sourcing requests and matches them with the best-fit Canadian suppliers automatically. You get notified when a buyer is interested.',
    stat: '48h', statLabel: 'Avg. Match Time',
  },
  {
    icon: '📄',
    title: 'We Handle All the Paperwork',
    body: 'Export permits, certificates of origin, customs declarations, and compliance filings — all auto-generated for every shipment. Zero administrative burden on your team.',
    stat: '100%', statLabel: 'Compliance Handled',
  },
  {
    icon: '💳',
    title: 'Get Paid. Guaranteed.',
    body: 'Buyer funds are held in escrow before shipment and released to you upon confirmed delivery. No risk of non-payment. No chasing invoices.',
    stat: '$0', statLabel: 'Non-Payment Risk',
  },
  {
    icon: '📦',
    title: 'Logistics Fully Coordinated',
    body: 'From freight booking through Canadian customs, ocean or air freight, destination clearance, and last-mile — we handle the full logistics chain on your behalf.',
    stat: 'Door', statLabel: 'to Door',
  },
  {
    icon: '📊',
    title: 'Analytics & Market Intelligence',
    body: 'See where your inquiries come from, which markets are growing, and how your products compare. Data to help you expand strategically.',
    stat: 'Live', statLabel: 'Market Data',
  },
];

const HOW_STEPS = [
  { n: '01', title: 'Create your free listing', body: 'Fill in your business details, product categories, and province. Takes under 5 minutes.' },
  { n: '02', title: 'We verify your business', body: 'Our team runs a quick verification check to ensure quality listings for global buyers.' },
  { n: '03', title: 'Get matched with buyers', body: 'Our AI engine starts matching your listing with sourcing requests from around the world.' },
  { n: '04', title: 'Receive enquiries and quote', body: 'Interested buyers reach out. You receive a structured enquiry and respond with a quote.' },
  { n: '05', title: 'We handle the rest', body: 'Canatrado manages documents, payment, logistics, and delivery. You ship. We do the rest.' },
  { n: '06', title: 'Get paid and grow', body: 'Funds released upon confirmed delivery. Repeat orders build your international client base.' },
];

const SECTORS = [
  { icon: '🌾', title: 'Agri-Food Producers', img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80', body: 'Grain farmers, canola producers, maple syrup makers, meat processors, and specialty food brands.' },
  { icon: '🌲', title: 'Lumber & Forestry', img: 'https://images.unsplash.com/photo-1510797215324-95aa89f43c33?w=600&q=80', body: 'Sawmills, timber processors, panel manufacturers, and wood product companies across BC, Quebec, and Ontario.' },
  { icon: '⛏️', title: 'Mining & Resources', img: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=600&q=80', body: 'Potash, nickel, gold, and uranium producers supplying global industrial and technology markets.' },
  { icon: '💻', title: 'Tech & SaaS', img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80', body: 'Software companies, AI startups, and IT service providers from the Toronto-Waterloo corridor and beyond.' },
];

const FAQS = [
  { q: 'Is it really free to list?', a: 'Yes. Creating and maintaining your supplier listing on Canatrado is completely free. We earn a small transaction commission only when you successfully complete a sale — so our incentives are perfectly aligned with yours.' },
  { q: 'Do I need export experience?', a: 'No. Canatrado is specifically designed for Canadian businesses that have never exported before. We handle all the compliance, documentation, and logistics. You focus on producing; we handle the exporting.' },
  { q: 'What size of business can list?', a: 'Any size — from a small family farm or artisan producer to a large manufacturer or professional services firm. We work with sole proprietors, SMEs, and large enterprises alike.' },
  { q: 'How do I get paid internationally?', a: 'Buyers pay Canatrado securely at the time of order. Funds are held in escrow and released to your Canadian bank account upon confirmed delivery. We support CAD, USD, and EUR payouts.' },
  { q: 'Which countries can I export to?', a: 'Canatrado serves buyers in 190+ countries. Our compliance and logistics network covers all major global markets. Some products (e.g. cannabis, certain pharmaceuticals) have destination restrictions — our team will guide you.' },
];

export default function SuppliersPage() {
  return (
    <PageLayout>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroImg}>
          <Image
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400&q=80"
            alt="Canadian manufacturing and production facility"
            fill style={{ objectFit: 'cover', opacity: 0.2 }} priority unoptimized
          />
        </div>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <div className={styles.heroLeft}>
            <div className={styles.heroLabel}>Canadian Businesses · Free to List</div>
            <h1 className={styles.heroTitle}>
              Your Products.<br />
              <em>The World&apos;s Market.</em>
            </h1>
            <p className={styles.heroSub}>
              Canada produces some of the world&apos;s most sought-after goods. Canatrado puts them in front of governments, businesses, and consumers in 190+ countries — at no upfront cost to you.
            </p>
            <div className={styles.heroProof}>
              <div className={styles.proofItem}><span className={styles.proofN}>Free</span><span className={styles.proofL}>To List</span></div>
              <div className={styles.proofItem}><span className={styles.proofN}>190+</span><span className={styles.proofL}>Countries</span></div>
              <div className={styles.proofItem}><span className={styles.proofN}>AI</span><span className={styles.proofL}>Buyer Matching</span></div>
              <div className={styles.proofItem}><span className={styles.proofN}>0%</span><span className={styles.proofL}>Upfront Fee</span></div>
            </div>
          </div>
          <div className={styles.heroRight}>
            <SupplierLeadForm />
          </div>
        </div>
      </section>

      {/* ── SECTOR SHOWCASE ── */}
      <section className={styles.sectorsSection}>
        <div className={styles.container}>
          <div className={styles.sectionLabel}>Who Lists on Canatrado</div>
          <h2 className={styles.sectionTitle}>Built for Every Canadian Industry</h2>
          <div className={styles.sectorsGrid}>
            {SECTORS.map((s) => (
              <div key={s.title} className={styles.sectorCard}>
                <div className={styles.sectorImg}>
                  <Image src={s.img} alt={s.title} fill style={{ objectFit: 'cover' }} unoptimized />
                  <div className={styles.sectorOverlay} />
                  <div className={styles.sectorIcon}>{s.icon}</div>
                </div>
                <div className={styles.sectorBody}>
                  <h3 className={styles.sectorTitle}>{s.title}</h3>
                  <p className={styles.sectorText}>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.sectorMore}>
            <p>Plus: Seafood, Pharmaceuticals, Clean Technology, Aerospace, Automotive, Fashion, Healthcare, Construction &amp; more.</p>
            <Link href="/categories" className={styles.sectorLink}>Browse All 16 Categories →</Link>
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className={styles.benefitsSection}>
        <div className={styles.container}>
          <div className={styles.sectionLabel}>Why Canatrado</div>
          <h2 className={styles.sectionTitle}>Everything You Need to Export.<br />Nothing You Don&apos;t.</h2>
          <div className={styles.benefitsGrid}>
            {BENEFITS.map((b) => (
              <div key={b.title} className={styles.benefitCard}>
                <div className={styles.benefitTop}>
                  <div className={styles.benefitIcon}>{b.icon}</div>
                  <div className={styles.benefitStat}>
                    <span className={styles.benefitStatN}>{b.stat}</span>
                    <span className={styles.benefitStatL}>{b.statLabel}</span>
                  </div>
                </div>
                <h3 className={styles.benefitTitle}>{b.title}</h3>
                <p className={styles.benefitBody}>{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHOTO BREAK ── */}
      <div className={styles.photoBanner}>
        <Image
          src="https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=1600&q=75"
          alt="Canadian wheat fields — Canada's agricultural abundance"
          fill style={{ objectFit: 'cover', opacity: 0.3 }} unoptimized
        />
        <div className={styles.photoBannerInner}>
          <blockquote className={styles.quote}>
            &ldquo;Canada produces some of the world&apos;s best. The world just doesn&apos;t always know where to find it. Canatrado fixes that.&rdquo;
          </blockquote>
          <div className={styles.quoteSource}>— Canatrado Trade Team</div>
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <section className={styles.howSection}>
        <div className={styles.container}>
          <div className={styles.howGrid}>
            <div>
              <div className={styles.sectionLabel}>How It Works</div>
              <h2 className={styles.sectionTitle}>List Once. Export Forever.</h2>
              <p className={styles.howSub}>The whole process takes under 5 minutes to start. Our team handles the complexity from there.</p>
              <Link href="/how-it-works" className={styles.howLink}>See Full Platform Details →</Link>
            </div>
            <div className={styles.howSteps}>
              {HOW_STEPS.map((s) => (
                <div key={s.n} className={styles.howStep}>
                  <div className={styles.howNum}>{s.n}</div>
                  <div>
                    <div className={styles.howTitle}>{s.title}</div>
                    <div className={styles.howBody}>{s.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={styles.faqSection}>
        <div className={styles.container}>
          <div className={styles.sectionLabel}>FAQs</div>
          <h2 className={styles.sectionTitle}>Supplier Questions, Answered</h2>
          <div className={styles.faqGrid}>
            {FAQS.map((f) => (
              <div key={f.q} className={styles.faqItem}>
                <h3 className={styles.faqQ}>{f.q}</h3>
                <p className={styles.faqA}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className={styles.bottomCta}>
        <div className={styles.container}>
          <div className={styles.bottomCtaInner}>
            <div>
              <h2 className={styles.bottomCtaTitle}>Join 100,000 Canadian Businesses Going Global</h2>
              <p className={styles.bottomCtaSub}>Free to list. No monthly fees. We earn only when you make a sale.</p>
            </div>
            <div className={styles.bottomCtaForm}>
              <SupplierLeadForm compact />
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
