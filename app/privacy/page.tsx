import type { Metadata } from 'next';
import Link from 'next/link';
import PageLayout from '@/components/ui/PageLayout';
import styles from '../legal.module.css';

export const metadata: Metadata = {
  title: 'Privacy Policy — Canatrado',
  description: 'Canatrado\'s Privacy Policy. How we collect, use, and protect your personal and business information in compliance with PIPEDA and GDPR.',
  alternates: { canonical: 'https://canatrado.com/privacy' },
};

export default function PrivacyPage() {
  return (
    <PageLayout>
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <div className={styles.label}>Legal</div>
          <h1 className={styles.title}>Privacy Policy</h1>
          <p className={styles.sub}>Last updated: January 2025 · Effective: January 2025</p>
        </div>
      </section>

      <section className={styles.body}>
        <div className={styles.container}>
          <div className={styles.layout}>
            {/* TOC */}
            <nav className={styles.toc}>
              <div className={styles.tocLabel}>Contents</div>
              {['Information We Collect','How We Use Your Information','Legal Basis for Processing','Data Sharing','International Transfers','Data Retention','Your Rights','Cookies','Security','Children','Changes','Contact'].map((item, i) => (
                <a key={item} href={`#section-${i + 1}`} className={styles.tocLink}>{i + 1}. {item}</a>
              ))}
            </nav>

            {/* CONTENT */}
            <div className={styles.content}>
              <div className={styles.intro}>
                Canatrado (operated by Cumanis Worldwide Holdings Corporation, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is committed to protecting your privacy. This policy explains how we collect, use, disclose, and safeguard your information when you use our platform at canatrado.com. We comply with Canada&apos;s <em>Personal Information Protection and Electronic Documents Act</em> (PIPEDA), and where applicable, the EU General Data Protection Regulation (GDPR).
              </div>

              <div className={styles.section} id="section-1">
                <h2>1. Information We Collect</h2>
                <h3>Information you provide directly</h3>
                <ul>
                  <li><strong>Registration data:</strong> Name, email address, organization name, country, phone number, and business details when you create a supplier, buyer, or partner account.</li>
                  <li><strong>Verification documents:</strong> Business registration numbers, government-issued IDs, and product certifications submitted during the verification process.</li>
                  <li><strong>Transaction data:</strong> Order details, product specifications, quantities, pricing, and shipping information related to trade transactions.</li>
                  <li><strong>Communications:</strong> Messages sent through our platform messaging system, email correspondence with our team, and WhatsApp interactions.</li>
                  <li><strong>Financial information:</strong> Bank account details for supplier payouts and payment method information for buyer transactions (processed through PCI-compliant third-party processors — we do not store full card numbers).</li>
                </ul>
                <h3>Information collected automatically</h3>
                <ul>
                  <li><strong>Usage data:</strong> Pages visited, features used, time spent on the platform, search queries, and click patterns.</li>
                  <li><strong>Device and technical data:</strong> IP address, browser type, operating system, device identifiers, and referring URLs.</li>
                  <li><strong>Cookies and tracking technologies:</strong> As described in Section 9 below.</li>
                </ul>
              </div>

              <div className={styles.section} id="section-2">
                <h2>2. How We Use Your Information</h2>
                <p>We use your information to:</p>
                <ul>
                  <li>Create and manage your account and verify your identity or business</li>
                  <li>Match buyers with appropriate Canadian suppliers using our AI trade engine</li>
                  <li>Facilitate trade transactions including quote generation, order processing, and payment</li>
                  <li>Generate and manage trade compliance documents (certificates of origin, customs declarations, export permits)</li>
                  <li>Coordinate logistics and track shipments</li>
                  <li>Send transactional emails, trade notifications, and platform updates</li>
                  <li>Send marketing communications (with your consent, which you may withdraw at any time)</li>
                  <li>Improve the platform through analytics and user research</li>
                  <li>Comply with legal and regulatory obligations</li>
                  <li>Detect and prevent fraud, abuse, and security threats</li>
                </ul>
              </div>

              <div className={styles.section} id="section-3">
                <h2>3. Legal Basis for Processing (GDPR)</h2>
                <p>For users in the European Economic Area, our legal bases for processing personal data are:</p>
                <ul>
                  <li><strong>Contract performance:</strong> Processing necessary to provide you with trade facilitation services.</li>
                  <li><strong>Legitimate interests:</strong> Platform security, fraud prevention, and service improvement.</li>
                  <li><strong>Consent:</strong> Marketing communications and non-essential cookies.</li>
                  <li><strong>Legal obligation:</strong> Compliance with trade laws, sanctions screening, and anti-money laundering requirements.</li>
                </ul>
              </div>

              <div className={styles.section} id="section-4">
                <h2>4. Data Sharing</h2>
                <p>We share your data only as necessary to operate the platform:</p>
                <ul>
                  <li><strong>Between buyers and suppliers:</strong> When a transaction is initiated, relevant business details are shared between the parties to facilitate trade.</li>
                  <li><strong>Logistics partners:</strong> Shipping address, contact details, and customs information shared with freight forwarders and customs brokers to complete deliveries.</li>
                  <li><strong>Payment processors:</strong> Financial details processed by PCI-DSS compliant payment service providers.</li>
                  <li><strong>Verification service providers:</strong> Identity and business verification services to confirm supplier credentials.</li>
                  <li><strong>Government and regulatory authorities:</strong> When legally required — including customs authorities, export control bodies, and law enforcement with valid legal process.</li>
                  <li><strong>Analytics providers:</strong> Aggregated, de-identified usage data with analytics partners to improve the platform.</li>
                </ul>
                <p>We do not sell your personal information to third parties for marketing purposes.</p>
              </div>

              <div className={styles.section} id="section-5">
                <h2>5. International Transfers</h2>
                <p>As a global trade platform, your data may be transferred to and processed in countries other than Canada. When transferring data from the EEA, we rely on Standard Contractual Clauses approved by the European Commission. For transfers from other jurisdictions, we implement appropriate safeguards consistent with applicable law.</p>
              </div>

              <div className={styles.section} id="section-6">
                <h2>6. Data Retention</h2>
                <p>We retain your personal data for as long as necessary to provide our services and comply with legal obligations:</p>
                <ul>
                  <li><strong>Account data:</strong> Retained for the life of your account plus 7 years after closure (for financial compliance purposes)</li>
                  <li><strong>Transaction records:</strong> 7 years (required for tax and customs compliance)</li>
                  <li><strong>Verification documents:</strong> 5 years from the date of verification</li>
                  <li><strong>Marketing data:</strong> Until you withdraw consent or request deletion</li>
                </ul>
              </div>

              <div className={styles.section} id="section-7">
                <h2>7. Your Rights</h2>
                <p>Depending on your jurisdiction, you may have the right to:</p>
                <ul>
                  <li><strong>Access:</strong> Request a copy of the personal data we hold about you</li>
                  <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data</li>
                  <li><strong>Deletion:</strong> Request deletion of your data (subject to legal retention requirements)</li>
                  <li><strong>Portability:</strong> Receive your data in a structured, machine-readable format</li>
                  <li><strong>Objection:</strong> Object to processing based on legitimate interests</li>
                  <li><strong>Withdraw consent:</strong> Withdraw consent for marketing communications at any time</li>
                </ul>
                <p>To exercise any of these rights, contact us at <a href="mailto:privacy@canatrado.com">privacy@canatrado.com</a>. We will respond within 30 days.</p>
              </div>

              <div className={styles.section} id="section-8">
                <h2>8. Cookies</h2>
                <p>We use the following types of cookies:</p>
                <ul>
                  <li><strong>Essential cookies:</strong> Required for platform functionality, authentication, and security. Cannot be disabled.</li>
                  <li><strong>Analytics cookies:</strong> Help us understand how users interact with the platform. You may opt out via our cookie banner.</li>
                  <li><strong>Marketing cookies:</strong> Used to deliver relevant advertising. Require your explicit consent.</li>
                </ul>
                <p>You can manage cookie preferences through your browser settings or our cookie consent tool.</p>
              </div>

              <div className={styles.section} id="section-9">
                <h2>9. Security</h2>
                <p>We implement industry-standard security measures including TLS encryption for data in transit, AES-256 encryption for data at rest, multi-factor authentication, regular penetration testing, and role-based access controls. However, no system is completely secure and we cannot guarantee absolute security.</p>
              </div>

              <div className={styles.section} id="section-10">
                <h2>10. Children</h2>
                <p>Canatrado is a business-to-business and business-to-consumer trade platform intended for users aged 18 and over. We do not knowingly collect personal data from individuals under 18. If you believe we have inadvertently collected such data, please contact us immediately.</p>
              </div>

              <div className={styles.section} id="section-11">
                <h2>11. Changes to This Policy</h2>
                <p>We may update this policy periodically. Material changes will be communicated by email or prominent notice on the platform at least 30 days before taking effect. Your continued use of Canatrado after changes take effect constitutes acceptance of the revised policy.</p>
              </div>

              <div className={styles.section} id="section-12">
                <h2>12. Contact Us</h2>
                <p>For privacy-related questions, requests, or complaints:</p>
                <div className={styles.contactBox}>
                  <p><strong>Privacy Officer</strong><br />Cumanis Worldwide Holdings Corporation (Canatrado)<br />Toronto, Ontario, Canada</p>
                  <p><a href="mailto:privacy@canatrado.com">privacy@canatrado.com</a></p>
                  <p>If you are unsatisfied with our response, you may contact the <strong>Office of the Privacy Commissioner of Canada</strong> at <a href="https://www.priv.gc.ca" target="_blank" rel="noopener noreferrer">priv.gc.ca</a>.</p>
                </div>
              </div>

              <div className={styles.relatedLinks}>
                <Link href="/terms" className={styles.relatedLink}>Terms of Use →</Link>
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
