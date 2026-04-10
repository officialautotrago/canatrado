import type { Metadata } from 'next';
import Link from 'next/link';
import PageLayout from '@/components/ui/PageLayout';
import styles from '../legal.module.css';
import pageStyles from './page.module.css';

export const metadata: Metadata = {
  title: 'Trade Compliance — Canadian Export Regulations | Canatrado',
  description: 'How Canatrado handles Canadian export compliance: CETA, CPTPP, CUSMA certificates of origin, HS codes, export permits, sanctions screening, and customs documentation.',
  keywords: 'Canadian export compliance, certificate of origin Canada, CETA certificate, CPTPP Canada, Canadian customs documentation, HS codes Canada',
  alternates: { canonical: 'https://canatrado.com/trade-compliance' },
};

const AGREEMENTS = [
  { name: 'CETA', full: 'Canada–European Union Comprehensive Economic and Trade Agreement', partners: '27 EU member states', benefit: 'Near-zero tariffs on 99% of Canadian goods entering the EU.' },
  { name: 'CPTPP', full: 'Comprehensive and Progressive Agreement for Trans-Pacific Partnership', partners: 'Japan, Australia, Vietnam, Mexico, Chile, Singapore, NZ, Peru, Brunei, Malaysia', benefit: 'Preferential tariff access across the Asia-Pacific region.' },
  { name: 'CUSMA', full: 'Canada-United States-Mexico Agreement', partners: 'United States, Mexico', benefit: "The world's largest free trade area — most Canadian goods enter the US and Mexico duty-free." },
  { name: 'CCFTA', full: 'Canada–Chile Free Trade Agreement', partners: 'Chile', benefit: 'Significant tariff reductions on agricultural, industrial and other goods.' },
  { name: 'CJFTA', full: 'Canada–Jordan Free Trade Agreement', partners: 'Jordan', benefit: 'Preferential tariff rates for a wide range of Canadian exports.' },
  { name: 'CKFTA', full: 'Canada–Korea Free Trade Agreement', partners: 'South Korea', benefit: 'Phased elimination of tariffs on most Canadian goods.' },
];

export default function TradeCompliancePage() {
  return (
    <PageLayout>
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <div className={styles.label}>Compliance</div>
          <h1 className={styles.title}>Trade Compliance</h1>
          <p className={styles.sub}>How Canatrado handles Canadian export regulations, trade agreements, and customs documentation.</p>
        </div>
      </section>

      <section className={styles.body}>
        <div className={styles.container}>
          <div className={styles.layout}>
            <nav className={styles.toc}>
              <div className={styles.tocLabel}>Contents</div>
              {['Our Compliance Approach','What We Handle','Trade Agreements','HS Classification','Export Controls & Permits','Sanctions Screening','Buyer Responsibilities','Restricted Goods','Contact'].map((item, i) => (
                <a key={item} href={`#c${i + 1}`} className={styles.tocLink}>{i + 1}. {item}</a>
              ))}
            </nav>

            <div className={styles.content}>
              <div className={styles.intro}>
                Trade compliance is at the heart of every Canatrado transaction. We automate the documentation, classification, and regulatory filing processes so Canadian exporters and global importers can focus on their business — not on paperwork. This page explains exactly what we handle and where your responsibilities begin.
              </div>

              <div className={styles.section} id="c1">
                <h2>1. Our Compliance Approach</h2>
                <p>Every transaction on Canatrado goes through a compliance check before shipment. Our system verifies that the goods, parties, and destination are cleared for trade under Canadian Export and Import Permits Act (EIPA), applicable trade agreements, and international sanctions regimes.</p>
                <p>We work with licensed customs brokers, export compliance specialists, and trade lawyers to ensure our automated processes meet the highest regulatory standards.</p>
              </div>

              <div className={styles.section} id="c2">
                <h2>2. What We Handle Automatically</h2>
                <p>For every qualifying transaction, Canatrado automatically generates and manages:</p>
                <ul>
                  <li><strong>Certificate of Origin (CETA, CPTPP, CUSMA):</strong> Electronically issued origin certificates enabling buyers to claim preferential tariff rates at destination customs</li>
                  <li><strong>Commercial Invoice:</strong> Properly formatted invoice including required trade terms, HS codes, and country of origin declarations</li>
                  <li><strong>Packing List:</strong> Detailed packing manifest for customs inspection</li>
                  <li><strong>Bill of Lading / Airway Bill:</strong> Transport documents coordinated with freight partners</li>
                  <li><strong>Export Declaration (B13A):</strong> Canadian Border Services Agency export declaration for shipments over CAD $2,000</li>
                  <li><strong>Phytosanitary / Sanitary Certificates:</strong> For eligible agricultural and food products requiring CFIA certification</li>
                  <li><strong>Product-specific certificates:</strong> Health Canada certificates, organic certification letters, and other product-specific documents</li>
                </ul>
              </div>

              <div className={styles.section} id="c3">
                <h2>3. Canadian Trade Agreements</h2>
                <p>Canada has trade agreements with 50+ countries. Canatrado automatically identifies applicable agreements for your shipment and generates the correct certificates of origin. Key agreements include:</p>
              </div>
            </div>
          </div>

          {/* AGREEMENTS TABLE — full width */}
          <div className={pageStyles.agreementsTable}>
            {AGREEMENTS.map((a) => (
              <div key={a.name} className={pageStyles.agreementRow}>
                <div className={pageStyles.agreementBadge}>{a.name}</div>
                <div className={pageStyles.agreementDetail}>
                  <div className={pageStyles.agreementFull}>{a.full}</div>
                  <div className={pageStyles.agreementPartners}>{a.partners}</div>
                </div>
                <div className={pageStyles.agreementBenefit}>{a.benefit}</div>
              </div>
            ))}
          </div>

          <div className={styles.layout}>
            <div />
            <div className={styles.content}>
              <div className={styles.section} id="c4">
                <h2>4. HS Code Classification</h2>
                <p>The Harmonized System (HS) code assigned to your product determines the applicable customs duties at destination. Canatrado&apos;s compliance team assigns the correct 6-digit HS code to every product. For complex or borderline classifications, we consult with licensed customs brokers.</p>
                <p>Incorrect HS classification can result in customs delays, fines, or forced re-export. Our classification service eliminates this risk.</p>
              </div>

              <div className={styles.section} id="c5">
                <h2>5. Export Controls & Permits</h2>
                <p>Certain Canadian goods require export permits under the Export and Import Permits Act (EIPA). These include but are not limited to:</p>
                <ul>
                  <li>Softwood lumber to the United States (Softwood Lumber Agreement requirements)</li>
                  <li>Agricultural products subject to tariff rate quotas (dairy, poultry, eggs)</li>
                  <li>Controlled goods under the Controlled Goods Program</li>
                  <li>Technology and dual-use goods with military applications</li>
                  <li>Certain cultural property</li>
                  <li>Cannabis and hemp products (require Health Canada authorization)</li>
                </ul>
                <p>Canatrado screens every transaction against permit requirements and will notify suppliers and buyers where permits are required before the transaction proceeds.</p>
              </div>

              <div className={styles.section} id="c6">
                <h2>6. Sanctions Screening</h2>
                <p>Every transaction on Canatrado is screened against:</p>
                <ul>
                  <li>Canada&apos;s Special Economic Measures Act (SEMA) sanctions list</li>
                  <li>United Nations Security Council sanctions</li>
                  <li>United States OFAC sanctions list</li>
                  <li>EU consolidated sanctions list</li>
                </ul>
                <p>Transactions involving sanctioned parties, entities, or destinations are automatically blocked. We maintain real-time updates to our sanctions screening engine.</p>
              </div>

              <div className={styles.section} id="c7">
                <h2>7. Buyer Responsibilities</h2>
                <p>While Canatrado handles Canadian export compliance, buyers are responsible for compliance in their own country. This includes:</p>
                <ul>
                  <li>Obtaining all required import licences, permits, and approvals</li>
                  <li>Paying applicable customs duties and taxes</li>
                  <li>Complying with product registration requirements (e.g. pharmaceutical approvals, food labelling)</li>
                  <li>Ensuring the goods may legally enter the destination country</li>
                  <li>Providing accurate import documentation to destination customs authorities</li>
                </ul>
                <p>Canatrado can provide guidance on destination country requirements and connect buyers with local customs brokers in 50+ countries.</p>
              </div>

              <div className={styles.section} id="c8">
                <h2>8. Restricted & Prohibited Goods</h2>
                <p>The following goods cannot be traded through Canatrado regardless of destination:</p>
                <ul>
                  <li>Weapons, firearms, and ammunition (without applicable permits and through appropriate licensed channels)</li>
                  <li>Goods destined for sanctioned parties or embargoed countries</li>
                  <li>Cannabis products destined for countries where import is prohibited</li>
                  <li>Counterfeit goods or goods infringing intellectual property rights</li>
                  <li>Goods obtained through illegal means</li>
                  <li>Human remains or trafficking-related goods</li>
                </ul>
              </div>

              <div className={styles.section} id="c9">
                <h2>9. Compliance Questions</h2>
                <p>Our trade compliance team is available to answer specific questions about your products and destinations.</p>
                <div className={styles.contactBox}>
                  <p><strong>Trade Compliance Team</strong></p>
                  <p><a href="mailto:compliance@canatrado.com">compliance@canatrado.com</a></p>
                  <p>For urgent compliance questions on active orders, use the WhatsApp Trade Desk.</p>
                </div>
              </div>

              <div className={styles.relatedLinks}>
                <Link href="/privacy" className={styles.relatedLink}>Privacy Policy →</Link>
                <Link href="/terms" className={styles.relatedLink}>Terms of Use →</Link>
                <Link href="/how-it-works" className={styles.relatedLink}>How It Works →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
