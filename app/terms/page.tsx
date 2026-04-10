import type { Metadata } from 'next';
import Link from 'next/link';
import PageLayout from '@/components/ui/PageLayout';
import styles from '../legal.module.css';

export const metadata: Metadata = {
  title: 'Terms of Use — Canatrado',
  description: 'Canatrado Terms of Use. The rules and agreements governing use of the Canatrado trade platform for buyers, suppliers, and partners.',
  alternates: { canonical: 'https://canatrado.com/terms' },
};

export default function TermsPage() {
  return (
    <PageLayout>
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <div className={styles.label}>Legal</div>
          <h1 className={styles.title}>Terms of Use</h1>
          <p className={styles.sub}>Last updated: January 2025 · Effective: January 2025</p>
        </div>
      </section>

      <section className={styles.body}>
        <div className={styles.container}>
          <div className={styles.layout}>
            <nav className={styles.toc}>
              <div className={styles.tocLabel}>Contents</div>
              {['Acceptance','Eligibility & Accounts','Supplier Terms','Buyer Terms','Prohibited Conduct','Fees & Payments','Escrow','Intellectual Property','Disclaimers','Liability Limitation','Indemnification','Termination','Governing Law','Contact'].map((item, i) => (
                <a key={item} href={`#t${i + 1}`} className={styles.tocLink}>{i + 1}. {item}</a>
              ))}
            </nav>

            <div className={styles.content}>
              <div className={styles.intro}>
                These Terms of Use (&ldquo;Terms&rdquo;) govern your access to and use of Canatrado, operated by Cumanis Worldwide Holdings Corporation (&ldquo;Canatrado&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). By creating an account or using the platform, you agree to be bound by these Terms. Please read them carefully.
              </div>

              <div className={styles.section} id="t1">
                <h2>1. Acceptance of Terms</h2>
                <p>By accessing or using Canatrado, you confirm that you have read, understood, and agree to these Terms and our Privacy Policy. If you are using Canatrado on behalf of an organization, you represent that you have authority to bind that organization to these Terms.</p>
              </div>

              <div className={styles.section} id="t2">
                <h2>2. Eligibility & Accounts</h2>
                <p>You must be at least 18 years old and have legal capacity to enter into contracts to use Canatrado. By registering, you warrant that all information you provide is accurate and current. You are responsible for maintaining the confidentiality of your login credentials and all activity that occurs under your account.</p>
                <p>Canatrado reserves the right to verify your identity, business registration, and any other information at any time. Failure to provide accurate information or pass verification may result in account suspension.</p>
              </div>

              <div className={styles.section} id="t3">
                <h2>3. Supplier Terms</h2>
                <p>As a Canadian supplier on Canatrado, you agree to:</p>
                <ul>
                  <li>Provide accurate and complete product listings including descriptions, pricing, minimum order quantities, and lead times</li>
                  <li>Fulfill orders as described and quoted — including product quality, quantity, and delivery timeline commitments</li>
                  <li>Comply with all applicable Canadian export laws, regulations, and licensing requirements</li>
                  <li>Maintain valid business registration and all product certifications as listed on your profile</li>
                  <li>Notify Canatrado immediately if any listing becomes unavailable or inaccurate</li>
                  <li>Not circumvent Canatrado to transact directly with buyers introduced through the platform for a period of 24 months</li>
                </ul>
              </div>

              <div className={styles.section} id="t4">
                <h2>4. Buyer Terms</h2>
                <p>As a buyer on Canatrado, you agree to:</p>
                <ul>
                  <li>Provide accurate sourcing requirements and company information</li>
                  <li>Comply with all import laws, regulations, and licensing requirements in your destination country</li>
                  <li>Pay for orders promptly and in accordance with agreed payment terms</li>
                  <li>Inspect goods upon receipt and raise any quality disputes within the platform within 14 days of confirmed delivery</li>
                  <li>Not use Canatrado to source products for purposes that violate applicable law or sanctions</li>
                  <li>Obtain all necessary import permits, licences, and approvals required by your country</li>
                </ul>
              </div>

              <div className={styles.section} id="t5">
                <h2>5. Prohibited Conduct</h2>
                <p>You may not use Canatrado to:</p>
                <ul>
                  <li>Trade in goods that are illegal under Canadian law or sanctioned by the UN, OFAC, or applicable regulatory bodies</li>
                  <li>Submit false, misleading, or fraudulent information, listings, or documentation</li>
                  <li>Circumvent Canatrado&apos;s payment or escrow systems</li>
                  <li>Harass, abuse, or harm other users</li>
                  <li>Scrape, reverse engineer, or copy the platform or its data</li>
                  <li>Use the platform for money laundering or terrorist financing</li>
                  <li>Violate any applicable export control laws or economic sanctions</li>
                </ul>
              </div>

              <div className={styles.section} id="t6">
                <h2>6. Fees & Payments</h2>
                <p><strong>Supplier listing:</strong> Free. No monthly subscription or listing fees.</p>
                <p><strong>Transaction commission:</strong> Canatrado earns a commission on completed transactions. The applicable rate is displayed at the time of order confirmation and varies by product category and order value.</p>
                <p><strong>Additional services:</strong> Fees may apply for optional premium services including sponsored placements, expedited matching, and dedicated trade specialist assignment for high-value orders.</p>
                <p>All fees are clearly disclosed before you commit to any paid service. We reserve the right to modify our fee structure with 30 days notice.</p>
              </div>

              <div className={styles.section} id="t7">
                <h2>7. Escrow & Payment Protection</h2>
                <p>Canatrado operates a buyer-protection escrow system. When an order is confirmed, buyer funds are held by Canatrado and released to the supplier upon confirmed delivery. The escrow process works as follows:</p>
                <ul>
                  <li>Buyer funds escrowed upon order placement</li>
                  <li>Supplier ships goods per agreed terms</li>
                  <li>Buyer confirms delivery and quality within 14 days</li>
                  <li>Funds released to supplier upon confirmation (or auto-released after 14 days absent a dispute)</li>
                  <li>Disputed funds held pending resolution through Canatrado&apos;s dispute process</li>
                </ul>
                <p>Canatrado&apos;s escrow service is not a banking service and is provided solely to facilitate trade transactions on the platform.</p>
              </div>

              <div className={styles.section} id="t8">
                <h2>8. Intellectual Property</h2>
                <p>Canatrado and all platform content, design, logos, and technology are owned by Cumanis Worldwide Holdings Corporation and protected by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.</p>
                <p>By submitting content to Canatrado (product listings, photos, descriptions), you grant us a worldwide, non-exclusive, royalty-free licence to use, display, and promote that content in connection with the platform.</p>
              </div>

              <div className={styles.section} id="t9">
                <h2>9. Disclaimers</h2>
                <p>Canatrado is a trade facilitation platform. We do not manufacture, own, or control the goods traded through the platform. We make no warranties as to the quality, safety, legality, or fitness for purpose of any goods. Buyers should conduct their own due diligence before placing orders.</p>
                <p>The platform is provided &ldquo;as is&rdquo; without warranties of any kind, express or implied, including without limitation warranties of merchantability, fitness for a particular purpose, or non-infringement.</p>
              </div>

              <div className={styles.section} id="t10">
                <h2>10. Limitation of Liability</h2>
                <p>To the maximum extent permitted by law, Canatrado and its affiliates, directors, employees, and agents shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the platform or any trade transaction facilitated through it.</p>
                <p>Our total liability to you for any claim arising from use of the platform is limited to the fees paid to Canatrado in the 12 months preceding the claim, or CAD $500, whichever is greater.</p>
              </div>

              <div className={styles.section} id="t11">
                <h2>11. Indemnification</h2>
                <p>You agree to indemnify and hold Canatrado, Cumanis Worldwide Holdings Corporation, and their respective officers, directors, employees, and agents harmless from any claims, losses, damages, liabilities, and expenses (including legal fees) arising from your use of the platform, your violation of these Terms, or your violation of any third-party rights.</p>
              </div>

              <div className={styles.section} id="t12">
                <h2>12. Termination</h2>
                <p>You may close your account at any time by contacting us at <a href="mailto:trade@canatrado.com">trade@canatrado.com</a>. Canatrado may suspend or terminate your account immediately for breach of these Terms, fraudulent activity, or for any other reason at our discretion, with or without notice.</p>
                <p>Upon termination, your right to access the platform ceases. Provisions that by their nature should survive termination (including payment obligations, intellectual property rights, disclaimers, and limitations of liability) shall survive.</p>
              </div>

              <div className={styles.section} id="t13">
                <h2>13. Governing Law & Dispute Resolution</h2>
                <p>These Terms are governed by the laws of the Province of Ontario, Canada, without regard to conflict of law principles. Any dispute arising from these Terms or your use of the platform shall be resolved by binding arbitration in Toronto, Ontario, under the rules of the ADR Institute of Canada, except that either party may seek injunctive relief in any court of competent jurisdiction.</p>
              </div>

              <div className={styles.section} id="t14">
                <h2>14. Contact</h2>
                <div className={styles.contactBox}>
                  <p><strong>Cumanis Worldwide Holdings Corporation (Canatrado)</strong><br />Toronto, Ontario, Canada</p>
                  <p>Legal inquiries: <a href="mailto:legal@canatrado.com">legal@canatrado.com</a></p>
                  <p>General: <a href="mailto:trade@canatrado.com">trade@canatrado.com</a></p>
                </div>
              </div>

              <div className={styles.relatedLinks}>
                <Link href="/privacy" className={styles.relatedLink}>Privacy Policy →</Link>
                <Link href="/trade-compliance" className={styles.relatedLink}>Trade Compliance →</Link>
                <Link href="/contact" className={styles.relatedLink}>Contact Us →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
