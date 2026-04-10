import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import PageLayout from '@/components/ui/PageLayout';
import BuyerLeadForm from '@/components/forms/BuyerLeadForm';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Source from Canada — Import Canadian Goods & Services | Canatrado',
  description: 'Find verified Canadian suppliers for lumber, agri-food, minerals, clean technology, pharmaceuticals and more. Government, B2B, and consumer sourcing. 190+ countries served.',
  keywords: 'import from Canada, Canadian suppliers, source Canadian goods, Canadian exports, buy from Canada, Canadian trade platform, government procurement Canada',
  openGraph: {
    title: 'Source from Canada — Canatrado',
    description: 'Connect with verified Canadian suppliers. End-to-end trade facilitation for governments, businesses and consumers in 190+ countries.',
    url: 'https://canatrado.com/buyers',
    images: [{ url: 'https://images.unsplash.com/photo-1474859569645-e5a9c4d0f4a8?w=1200&q=80', width: 1200, height: 630 }],
  },
  alternates: { canonical: 'https://canatrado.com/buyers' },
};

const BUYER_TYPES = [
  {
    tag: 'Government',
    icon: '🏛️',
    title: 'Government & Ministry Procurement',
    body: 'Ministries, agencies, and state enterprises across Africa, Asia, the Middle East and Latin America trust Canatrado to source Canadian goods for national infrastructure, healthcare, agriculture, and defence projects.',
    features: [
      'Formal RFQ and tender workflows',
      'Full compliance documentation',
      'Dedicated government account manager',
      'Traceable, certified supply chains',
      'Trade agreement tariff optimization',
    ],
    img: 'https://images.unsplash.com/photo-1555848962-6e79363ec58f?w=900&q=80',
    imgAlt: 'Government officials reviewing trade procurement documents',
  },
  {
    tag: 'Enterprise',
    icon: '🏢',
    title: 'B2B Importers & Distributors',
    body: 'Wholesalers, distributors, and enterprise importers use Canatrado to build reliable Canadian supply chains. Access verified suppliers, negotiate pricing, manage bulk orders, and get full logistics support end-to-end.',
    features: [
      'Multi-supplier quote comparison',
      'Bulk and container-load order management',
      'Trade finance for large orders',
      'Customs clearance at destination',
      'Supplier performance dashboards',
    ],
    img: 'https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=900&q=80',
    imgAlt: 'Business team reviewing international trade documents',
  },
  {
    tag: 'Consumer',
    icon: '🛒',
    title: 'Individual Buyers Worldwide',
    body: 'From premium maple syrup to Canadian health products and specialty foods — individuals in 190+ countries can now shop directly from Canadian producers. Authentic, traceable, delivered to your door.',
    features: [
      'Authentic Canadian-origin products',
      'Competitive international shipping',
      'Secure card and wallet payments',
      'Real-time order tracking',
      'Easy returns and buyer protection',
    ],
    img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&q=80',
    imgAlt: 'Premium Canadian food and consumer products',
  },
];

const STATS = [
  { n: '$800B+', l: 'Canadian Export Market' },
  { n: '190+',   l: 'Countries Served'       },
  { n: '50+',    l: 'Trade Agreements'        },
  { n: '48h',    l: 'Avg. Supplier Match'     },
];

const PROOF_ITEMS = [
  'Verified Canadian suppliers only',
  'Escrow payment protection',
  'Auto-generated trade compliance docs',
  'Real-time shipment tracking',
  'Dedicated trade specialist',
];

const CATEGORIES_PREVIEW = [
  { icon: '🌲', title: 'Lumber & Timber',   href: '/categories/lumber-timber'    },
  { icon: '🌾', title: 'Agri-Food',          href: '/categories/agri-food'        },
  { icon: '⛏️', title: 'Mining & Minerals',  href: '/categories/mining-minerals'  },
  { icon: '🛢️', title: 'Energy & Oil',       href: '/categories/energy-oil'       },
  { icon: '💊', title: 'Pharmaceuticals',    href: '/categories/pharmaceuticals'  },
  { icon: '♻️', title: 'Clean Technology',   href: '/categories/clean-technology' },
  { icon: '🐟', title: 'Seafood',            href: '/categories/seafood'          },
  { icon: '💻', title: 'Tech & Software',    href: '/categories/tech-software'    },
];

const TRUST_ITEMS = [
  { icon: '🔐', t: 'Verified Suppliers Only',      b: 'Every Canadian supplier passes multi-step identity, registration, and product verification before listing on Canatrado.' },
  { icon: '💳', t: 'Escrow Payment Protection',    b: 'Funds held in escrow and released only upon confirmed delivery. Zero financial risk on your order, regardless of order size.' },
  { icon: '📄', t: 'Auto-Generated Compliance',    b: 'Certificates of origin (CETA, CPTPP, CUSMA), customs declarations, and export permits auto-generated for every shipment.' },
  { icon: '📍', t: 'Real-Time Shipment Tracking',  b: 'Live visibility from Canadian warehouse to your international door — with milestone alerts at every stage.' },
];

const FAQS = [
  { q: 'How quickly will I be matched with a supplier?',          a: 'Most sourcing requests receive matched supplier options within 24–48 hours. Large government and enterprise orders are assigned a dedicated trade specialist within the same business day.' },
  { q: 'What countries can I import from Canada to?',             a: 'Canatrado serves buyers in 190+ countries across Africa, Asia, the Middle East, Latin America, Europe, and beyond. Our logistics and compliance network covers all major global markets.' },
  { q: 'Are there minimum order quantities?',                     a: 'MOQs vary by product and supplier. When you submit a sourcing request, include your target volume and we will match you with suppliers who can meet your requirements — from small trial orders to full container loads.' },
  { q: 'How does payment work?',                                  a: 'We support wire transfer, credit card, and trade finance options. For B2B and government orders, funds are held in escrow and only released upon confirmed delivery.' },
  { q: 'Can I get tariff-free imports under CETA or CPTPP?',      a: 'Yes. If your country has a trade agreement with Canada, our team will identify the correct tariff classification and certificate of origin to claim preferential rates — often reducing duties to zero.' },
];

export default function BuyersPage() {
  return (
    <PageLayout>

      {/* ══════════════════════════════════════
          HERO — full-screen with visible form
      ══════════════════════════════════════ */}
      <section className={styles.hero}>
        {/* Photo — z-index 1 */}
        <div className={styles.heroImg}>
          <Image
            src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1400&q=80"
            alt="Canadian Rocky Mountains — representing Canada's abundant natural resources"
            fill
            style={{ objectFit: 'cover', opacity: 0.2 }}
            priority
            unoptimized
          />
        </div>
        {/* Colour wash — z-index 2 */}
        <div className={styles.heroBg} />
        {/* Content — z-index 3 */}
        <div className={styles.heroContent}>
          <div className={styles.heroLeft}>
            <div className={styles.heroLabel}>Global Buyers · 190+ Countries</div>
            <h1 className={styles.heroTitle}>
              Source the World&apos;s Best.<br />
              <em>Direct from Canada.</em>
            </h1>
            <p className={styles.heroSub}>
              Governments, enterprises, and individuals in 190+ countries use Canatrado to find, buy,
              and receive verified Canadian goods — lumber, agri-food, minerals, clean technology,
              pharmaceuticals, and more. End-to-end. AI-powered. Fully facilitated.
            </p>
            <div className={styles.heroStats}>
              {STATS.map((s) => (
                <div key={s.l} className={styles.stat}>
                  <span className={styles.statN}>{s.n}</span>
                  <span className={styles.statL}>{s.l}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.heroRight}>
            <BuyerLeadForm />
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF BAR ── */}
      <div className={styles.proofBar}>
        <div className={styles.proofBarInner}>
          <span className={styles.proofBarLabel}>Every order includes</span>
          <div className={styles.proofBarItems}>
            {PROOF_ITEMS.map((p) => (
              <span key={p} className={styles.proofBarItem}>{p}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════
          BUYER TYPES — alternating image / content
      ══════════════════════════════════════ */}
      <section className={styles.typesSection}>
        <div className={styles.container}>
          <div className={styles.sectionLabel}>Who We Serve</div>
          <h2 className={styles.sectionTitle}>Built for Every Kind of Buyer</h2>
          <div className={styles.typesList}>
            {BUYER_TYPES.map((bt, i) => (
              /* nth-child alternating handled purely in CSS — no conditional classNames */
              <div key={bt.tag} className={styles.typeRow}>
                <div className={styles.typeImg}>
                  <Image
                    src={bt.img}
                    alt={bt.imgAlt}
                    fill
                    style={{ objectFit: 'cover' }}
                    unoptimized
                  />
                  <div className={styles.typeImgOverlay} />
                  <div className={styles.typeTag}>{bt.tag}</div>
                </div>
                <div className={styles.typeContent}>
                  <div className={styles.typeIcon}>{bt.icon}</div>
                  <h3 className={styles.typeTitle}>{bt.title}</h3>
                  <p className={styles.typeBody}>{bt.body}</p>
                  <ul className={styles.typeFeatures}>
                    {bt.features.map((f) => (
                      <li key={f}>
                        <span className={styles.featureCheck}>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="#source" className={styles.typeBtn}>Start Sourcing →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES PREVIEW ── */}
      <section className={styles.catsSection}>
        <div className={styles.container}>
          <div className={styles.catsHeader}>
            <div>
              <div className={styles.sectionLabel}>What You Can Source</div>
              <h2 className={styles.sectionTitle}>16 Product Categories.<br />Everything Canadian.</h2>
            </div>
            <Link href="/categories" className={styles.viewAll}>Browse All Categories →</Link>
          </div>
          <div className={styles.catsGrid}>
            {CATEGORIES_PREVIEW.map((c) => (
              <Link key={c.title} href={c.href} className={styles.catCard}>
                <span className={styles.catIcon}>{c.icon}</span>
                <span className={styles.catTitle}>{c.title}</span>
                <span className={styles.catArrow}>→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          PHOTO BANNER — fixed z-index + scrim
      ══════════════════════════════════════ */}
      <div className={styles.photoBanner}>
        <Image
          src="https://images.unsplash.com/photo-1465056836041-7f43ac27dcb5?w=1600&q=75"
          alt="Canadian Rocky Mountains — symbol of Canada's abundant and stable natural resources"
          fill
          style={{ objectFit: 'cover' }}
          unoptimized
        />
        {/* scrim via ::after in CSS */}
        <div className={styles.photoBannerContent}>
          <h2 className={styles.photoBannerTitle}>Why the World Chooses Canada</h2>
          <p className={styles.photoBannerSub}>
            Stable. Trusted. Abundant. In a world of supply chain uncertainty, Canada is the answer.
          </p>
        </div>
      </div>

      {/* ── TRUST SIGNALS ── */}
      <section className={styles.trustSection}>
        <div className={styles.container}>
          <div className={styles.sectionLabel}>Why Trust Canatrado</div>
          <h2 className={styles.sectionTitle}>Every Order. Fully Protected.</h2>
          <div className={styles.trustGrid}>
            {TRUST_ITEMS.map((t) => (
              <div key={t.t} className={styles.trustCard}>
                <div className={styles.trustIcon}>{t.icon}</div>
                <h4>{t.t}</h4>
                <p>{t.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS MINI ── */}
      <section className={styles.howSection}>
        <div className={styles.container}>
          <div className={styles.howGrid}>
            <div className={styles.howLeft}>
              <div className={styles.sectionLabel}>The Process</div>
              <h2 className={styles.sectionTitle}>From Request to Delivery in Days</h2>
              <p className={styles.howSub}>
                Canatrado handles the entire export journey — verification, documentation, logistics,
                payments, and tracking — so you get Canadian goods without the complexity.
              </p>
              <Link href="/how-it-works" className={styles.howLink}>See Full Process →</Link>
            </div>
            <div className={styles.howSteps}>
              {[
                { n: '01', t: 'Submit a sourcing request',   b: 'Tell us what you need — product, quantity, destination.' },
                { n: '02', t: 'Get matched in 48 hours',     b: 'We match you with verified Canadian suppliers by category, volume, and location.' },
                { n: '03', t: 'Review quotes and order',     b: 'Compare transparent quotes side-by-side and place your order securely.' },
                { n: '04', t: 'We handle everything else',   b: 'Docs, customs, freight, tracking — fully managed from Canada to your door.' },
              ].map((s) => (
                <div key={s.n} className={styles.howStep}>
                  <div className={styles.howNum}>{s.n}</div>
                  <div>
                    <div className={styles.howStepTitle}>{s.t}</div>
                    <div className={styles.howStepBody}>{s.b}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={styles.faqSection} id="faq">
        <div className={styles.container}>
          <div className={styles.sectionLabel}>FAQs</div>
          <h2 className={styles.sectionTitle}>Buyer Questions, Answered</h2>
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

      {/* ══════════════════════════════════════
          BOTTOM CTA — red banner with full form
      ══════════════════════════════════════ */}
      <section className={styles.bottomCta} id="source">
        <div className={styles.bottomCtaInner}>
          <div className={styles.bottomCtaLeft}>
            <h2 className={styles.bottomCtaTitle}>
              Ready to Source<br />from Canada?
            </h2>
            <p className={styles.bottomCtaSub}>
              Join buyers from 190+ countries who trust Canatrado to connect them with
              the best Canadian suppliers — free, fast, and fully facilitated.
            </p>
            <div className={styles.bottomCtaTrust}>
              {['Free to use', 'No commitment', '48h response', 'Escrow protected'].map((t) => (
                <span key={t} className={styles.bottomTrustItem}>{t}</span>
              ))}
            </div>
          </div>
          <div className={styles.bottomCtaRight}>
            <BuyerLeadForm />
          </div>
        </div>
      </section>

    </PageLayout>
  );
}
