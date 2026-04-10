'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Nav.module.css';

const NAV_LINKS = [
  { label: 'How It Works',  href: '/how-it-works' },
  { label: 'Categories',    href: '/categories' },
  { label: 'Buyers',        href: '/buyers' },
  { label: 'Suppliers',     href: '/suppliers' },
  { label: 'Partners',      href: '/partners' },
  { label: 'About',         href: '/about' },
];

export default function Nav() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  // On the home page, use smooth-scroll anchors; on inner pages, use full links
  function NavItem({ label, href }: { label: string; href: string }) {
    const active = pathname === href;
    return (
      <Link
        href={href}
        className={`${styles.link} ${active ? styles.active : ''}`}
      >
        {label}
      </Link>
    );
  }

  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.logo}>
        Cana<em>trado</em>
      </Link>
      <div className={styles.links}>
        {NAV_LINKS.map((l) => (
          <NavItem key={l.href} label={l.label} href={l.href} />
        ))}
        <Link href="/buyers" className={styles.cta}>Get Started</Link>
      </div>
      <MobileMenu pathname={pathname} />
    </nav>
  );
}

function MobileMenu({ pathname }: { pathname: string }) {
  return (
    <div className={styles.mobileWrap}>
      <details className={styles.mobile}>
        <summary className={styles.hamburger} aria-label="Menu">
          <span /><span /><span />
        </summary>
        <div className={styles.mobileDropdown}>
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`${styles.mobileLink} ${pathname === l.href ? styles.mobileLinkActive : ''}`}
            >
              {l.label}
            </Link>
          ))}
          <Link href="/buyers" className={styles.mobileCta}>Get Started →</Link>
        </div>
      </details>
    </div>
  );
}
