import Link from 'next/link';
import styles from './Footer.module.css';

const COLS = {
  Platform: [
    { label: 'How It Works',         href: '/how-it-works' },
    { label: 'Product Categories',   href: '/categories' },
    { label: 'Source from Canada',   href: '/buyers' },
    { label: 'List Your Business',   href: '/suppliers' },
  ],
  'Who We Serve': [
    { label: 'Government Buyers',    href: '/buyers#government' },
    { label: 'B2B Importers',        href: '/buyers#business' },
    { label: 'Canadian Suppliers',   href: '/suppliers' },
    { label: 'Trade Associations',   href: '/partners' },
  ],
  Company: [
    { label: 'About Canatrado',      href: '/about' },
    { label: 'Partner With Us',      href: '/partners' },
    { label: 'Contact Us',           href: '/contact' },
    { label: 'Trade Compliance',     href: '/trade-compliance' },
  ],
  Legal: [
    { label: 'Privacy Policy',       href: '/privacy' },
    { label: 'Terms of Use',         href: '/terms' },
    { label: 'Trade Compliance',     href: '/trade-compliance' },
    { label: 'trade@canatrado.com',  href: 'mailto:trade@canatrado.com' },
  ],
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>Cana<em>trado</em></Link>
          <p>Canada&apos;s export platform to the world. Connecting global buyers with Canadian suppliers — end-to-end, AI-powered, fully facilitated.</p>
          <div className={styles.socials}>
            <a href="mailto:trade@canatrado.com" className={styles.socialLink} aria-label="Email">✉</a>
            <a href="https://wa.me/14379371131" className={styles.socialLink} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">💬</a>
          </div>
        </div>
        {Object.entries(COLS).map(([heading, items]) => (
          <div key={heading} className={styles.col}>
            <h5>{heading}</h5>
            {items.map((item) => (
              item.href.startsWith('http') || item.href.startsWith('mailto')
                ? <a key={item.label} href={item.href} className={styles.colLink}>{item.label}</a>
                : <Link key={item.label} href={item.href} className={styles.colLink}>{item.label}</Link>
            ))}
          </div>
        ))}
      </div>
      <div className={styles.bottom}>
        <span>© 2025 Canatrado. All rights reserved. 🍁 Proudly Canadian.</span>
        <div className={styles.legalLinks}>
          <Link href="/privacy">Privacy Policy</Link>
          <span>·</span>
          <Link href="/terms">Terms of Use</Link>
          <span>·</span>
          <Link href="/trade-compliance">Trade Compliance</Link>
        </div>
      </div>
    </footer>
  );
}
