import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import PageLayout from '@/components/ui/PageLayout';
import PageHero from '@/components/ui/PageHero';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'About Canatrado — Canada\'s Export Platform to the World',
  description: 'Learn about Canatrado\'s mission to make Canadian trade accessible to the world. Founded in Toronto, built for 190+ countries.',
  alternates: { canonical: 'https://canatrado.com/about' },
};

const VALUES = [
  { icon: '🍁', title: 'Canada First', body: 'Every product, every supplier, every transaction on Canatrado starts with Canadian excellence. We are unapologetically Canadian — and proud of it.' },
  { icon: '🔐', title: 'Trust Through Verification', body: 'We verify every supplier. Every claim. Every document. Buyers and sellers deserve certainty, and we build it into every step of the platform.' },
  { icon: '🌍', title: 'Accessibility for All', body: "Whether you're a government ministry in Ghana, a restaurant group in Japan, or a small family farm in Saskatchewan — Canatrado was built for you." },
  { icon: '⚡', title: 'Speed Without Sacrifice', body: 'Global trade is complex. We make it fast — without cutting corners on compliance, quality, or security.' },
  { icon: '🤝', title: 'Partnership Over Transaction', body: "We don't just connect buyers and sellers. We build lasting trade relationships that grow both sides of the transaction." },
  { icon: '🌿', title: 'Sustainable Trade', body: "We prioritize suppliers with ethical production practices and help buyers access certified sustainable Canadian goods." },
];

export default function AboutPage() {
  return (
    <PageLayout>
      <PageHero
        label="Our Story"
        title={<>Built to Open Canada<br />to the World.</>}
        sub="Canatrado was founded on a simple belief: Canada produces some of the world's best goods — and the world deserves access to them."
      />

      {/* MISSION */}
      <section className={styles.missionSection}>
        <div className={styles.container}>
          <div className={styles.missionGrid}>
            <div className={styles.missionImg}>
              <Image
                src="https://images.unsplash.com/photo-1534430480872-3498386e7856?w=900&q=80"
                alt="Toronto skyline — Canatrado headquarters city"
                fill style={{ objectFit: 'cover' }} unoptimized
              />
            </div>
            <div className={styles.missionContent}>
              <div className={styles.sectionLabel}>The Mission</div>
              <h2 className={styles.missionTitle}>Making Canadian Trade Accessible. For Everyone.</h2>
              <p className={styles.missionBody}>
                Canada is one of the world&apos;s most trusted, resource-rich, and trade-agreement-connected nations. Yet for most global buyers — especially in Africa, Asia, and Latin America — accessing Canadian goods has historically meant navigating complex documentation, unfamiliar logistics, and a lack of verified supplier networks.
              </p>
              <p className={styles.missionBody}>
                Canatrado was built to change that. We are the end-to-end platform that makes it as easy to buy from a Canadian farm in Saskatchewan or a manufacturer in Ontario as it is to order from any global e-commerce platform.
              </p>
              <p className={styles.missionBody}>
                And for Canadian businesses — especially small and medium enterprises that have never exported before — we are the team that makes the world accessible without the complexity.
              </p>
              <div className={styles.missionStats}>
                {[
                  { n: '🍁', l: 'Proudly Canadian' },
                  { n: '190+', l: 'Countries Served' },
                  { n: '$800B+', l: 'Export Market Addressable' },
                ].map(s => (
                  <div key={s.l} className={styles.mStat}>
                    <span className={styles.mStatN}>{s.n}</span>
                    <span className={styles.mStatL}>{s.l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHOTO COLLAGE */}
      <section className={styles.collageSection}>
        <div className={styles.collage}>
          <div className={styles.collageMain}>
            <Image src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=80" alt="Canadian wheat fields" fill style={{ objectFit: 'cover' }} unoptimized />
          </div>
          <div className={styles.collageSide}>
            <div className={styles.collageSmall}>
              <Image src="https://images.unsplash.com/photo-1510797215324-95aa89f43c33?w=600&q=80" alt="Canadian forest and timber" fill style={{ objectFit: 'cover' }} unoptimized />
            </div>
            <div className={styles.collageSmall}>
              <Image src="https://images.unsplash.com/photo-1474859569645-e5a9c4d0f4a8?w=600&q=80" alt="Canadian Rocky Mountains" fill style={{ objectFit: 'cover' }} unoptimized />
            </div>
          </div>
          <div className={styles.collageSide}>
            <div className={styles.collageSmall}>
              <Image src="https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=600&q=80" alt="Canadian mining operations" fill style={{ objectFit: 'cover' }} unoptimized />
            </div>
            <div className={styles.collageSmall}>
              <Image src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80" alt="Canadian food products" fill style={{ objectFit: 'cover' }} unoptimized />
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className={styles.valuesSection}>
        <div className={styles.container}>
          <div className={styles.sectionLabel}>What We Stand For</div>
          <h2 className={styles.sectionTitle}>Our Values</h2>
          <div className={styles.valuesGrid}>
            {VALUES.map(v => (
              <div key={v.title} className={styles.valueCard}>
                <div className={styles.valueIcon}>{v.icon}</div>
                <h3 className={styles.valueTitle}>{v.title}</h3>
                <p className={styles.valueBody}>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY NOW */}
      <section className={styles.whyNow}>
        <div className={styles.container}>
          <div className={styles.whyGrid}>
            <div>
              <div className={styles.sectionLabel}>Why Now</div>
              <h2 className={styles.sectionTitle}>The World is Actively<br />Diversifying Away from Risk.</h2>
              <p className={styles.whyBody}>Supply chain disruptions. Trade wars. Single-country dependencies. Governments and businesses around the world are urgently seeking reliable alternatives.</p>
              <p className={styles.whyBody}>Canada — politically stable, resource-rich, trade-agreement-connected, and globally trusted — is the answer. The only thing missing was a platform built to connect Canada with the world at scale.</p>
              <p className={styles.whyBody}>That&apos;s Canatrado. And the timing has never been more important.</p>
            </div>
            <div className={styles.whyImg}>
              <Image src="https://images.unsplash.com/photo-1465056836041-7f43ac27dcb5?w=900&q=80" alt="Canadian landscape representing resource abundance" fill style={{ objectFit: 'cover' }} unoptimized />
              <div className={styles.whyImgOverlay} />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaInner}>
            <h2 className={styles.ctaTitle}>Be Part of Canada&apos;s Global Trade Story</h2>
            <p className={styles.ctaSub}>Whether you&apos;re a Canadian business ready to export, or a global buyer ready to source — Canatrado is your platform.</p>
            <div className={styles.ctaBtns}>
              <Link href="/suppliers" className={styles.btnPrimary}>List Your Canadian Business</Link>
              <Link href="/buyers" className={styles.btnOutline}>Start Sourcing from Canada</Link>
              <Link href="/contact" className={styles.btnGhost}>Contact Our Team</Link>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
