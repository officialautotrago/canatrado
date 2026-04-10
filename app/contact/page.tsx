import type { Metadata } from 'next';
import Image from 'next/image';
import PageLayout from '@/components/ui/PageLayout';
import ContactForm from '@/components/forms/ContactForm';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Contact Canatrado — Talk to Our Trade Team',
  description: 'Contact Canatrado\'s trade specialists for buyer sourcing requests, supplier onboarding, partnership inquiries, or general questions.',
  alternates: { canonical: 'https://canatrado.com/contact' },
};

const CONTACT_OPTIONS = [
  { icon: '🌍', title: 'Buyer Inquiries', body: 'Looking to source Canadian goods? Submit a sourcing request and we\'ll match you with suppliers within 48 hours.', email: 'importfromcanada@canatrado.com', label: 'import' },
  { icon: '🍁', title: 'Supplier Onboarding', body: 'Canadian business ready to export? Our onboarding team will walk you through the listing process.', email: 'exportfromcanada@canatrado.com', label: 'export' },
  { icon: '🤝', title: 'Partnership Inquiries', body: 'Trade association or government agency? Let\'s discuss how Canatrado can serve your members.', email: 'partners@canatrado.com', label: 'partners' },
  { icon: '💼', title: 'General & Media', body: 'All other inquiries including press, media, and general questions.', email: 'trade@canatrado.com', label: 'general' },
];

export default function ContactPage() {
  return (
    <PageLayout>
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <div className={styles.heroLabel}>Get in Touch</div>
          <h1 className={styles.heroTitle}>Talk to Our<br /><em>Trade Team</em></h1>
          <p className={styles.heroSub}>Whether you&apos;re a global buyer, a Canadian supplier, or an organization looking to partner — our team is here to help.</p>
        </div>
      </section>

      <section className={styles.mainSection}>
        <div className={styles.container}>
          <div className={styles.mainGrid}>
            {/* FORM */}
            <div>
              <div className={styles.sectionLabel}>Send a Message</div>
              <h2 className={styles.formTitle}>How can we help?</h2>
              <ContactForm />
            </div>

            {/* SIDEBAR */}
            <div className={styles.sidebar}>
              {/* Map image */}
              <div className={styles.mapImg}>
                <Image
                  src="https://images.unsplash.com/photo-1444723121867-7a241cacace9?w=600&q=80"
                  alt="Toronto, Canada — Canatrado headquarters"
                  fill style={{ objectFit: 'cover' }} unoptimized
                />
                <div className={styles.mapOverlay}>
                  <div className={styles.mapPin}>📍 Toronto, Ontario, Canada 🍁</div>
                </div>
              </div>

              {/* Contact options */}
              <div className={styles.contactOptions}>
                {CONTACT_OPTIONS.map(o => (
                  <a key={o.label} href={`mailto:${o.email}`} className={styles.contactOption}>
                    <div className={styles.optionIcon}>{o.icon}</div>
                    <div>
                      <div className={styles.optionTitle}>{o.title}</div>
                      <div className={styles.optionEmail}>{o.email}</div>
                    </div>
                  </a>
                ))}
              </div>

              {/* WhatsApp */}
              <a href="https://wa.me/16472001234" className={styles.waCard} target="_blank" rel="noopener noreferrer">
                <div className={styles.waIcon}>💬</div>
                <div>
                  <div className={styles.waTitle}>WhatsApp Trade Desk</div>
                  <div className={styles.waSub}>Chat directly with a trade specialist. Available Mon–Fri.</div>
                </div>
                <div className={styles.waArrow}>→</div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
