'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { MAPLE_THEME } from '@/lib/countryTheme';

/**
 * ThemeInjector
 * Runs once on mount. Fetches /api/theme, then sets three CSS variables
 * on :root that every component references via var(--primary), etc.
 *
 * Supplier/admin paths always use Maple Red — no fetch needed.
 * All other paths use the country-appropriate colour.
 */
export default function ThemeInjector() {
  const pathname = usePathname();

  useEffect(() => {
    // Admin and supplier-facing pages always stay maple red
    const isSupplierSide =
      pathname.startsWith('/admin') ||
      pathname.startsWith('/suppliers');

    if (isSupplierSide) {
      applyTheme(MAPLE_THEME.primary, MAPLE_THEME.deep, MAPLE_THEME.tint);
      return;
    }

    // Try session cache first to avoid refetching on every navigation
    const cached = sessionStorage.getItem('canatrado_theme');
    if (cached) {
      try {
        const { primary, deep, tint } = JSON.parse(cached);
        applyTheme(primary, deep, tint);
        return;
      } catch {
        // corrupt cache — fall through to fetch
      }
    }

    fetch('/api/theme')
      .then((r) => r.json())
      .then(({ theme }) => {
        applyTheme(theme.primary, theme.deep, theme.tint);
        sessionStorage.setItem('canatrado_theme', JSON.stringify(theme));
      })
      .catch(() => {
        // Network error — silently fall back to default (already set in globals.css)
      });
  }, [pathname]);

  return null; // purely side-effectful
}

function applyTheme(primary: string, deep: string, tint: string) {
  const root = document.documentElement.style;
  root.setProperty('--primary',      primary);
  root.setProperty('--primary-deep', deep);
  root.setProperty('--primary-tint', tint);
  // Keep --maple in sync so existing components using --maple also update
  root.setProperty('--maple',      primary);
  root.setProperty('--maple-deep', deep);
  root.setProperty('--maple-glow', tint);
}
