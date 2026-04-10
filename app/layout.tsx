import type { Metadata } from 'next';
import './globals.css';
import ThemeInjector from '@/components/ThemeInjector';

export const metadata: Metadata = {
  metadataBase: new URL('https://canatrado.com'),
  title: {
    default: "Canatrado — Canada's Export Platform to the World",
    template: '%s | Canatrado',
  },
  description: "Governments, businesses, and consumers in 190+ countries discover, order, and receive Canadian goods, natural resources, and services — end-to-end, AI-powered, fully facilitated.",
  keywords: [
    'Canada exports', 'import from Canada', 'Canadian suppliers', 'Canadian trade platform',
    'source from Canada', 'Canadian exporter', 'buy Canadian goods', 'Canadian lumber export',
    'Canadian agri-food export', 'Canadian minerals', 'trade platform Canada',
    'export from Canada', 'Canadian business global', 'government procurement Canada',
  ],
  authors: [{ name: 'Canatrado', url: 'https://canatrado.com' }],
  creator: 'Canatrado',
  publisher: 'Cumanis Worldwide Holdings Corporation',
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://canatrado.com',
    siteName: 'Canatrado',
    title: "Canatrado — Canada's Export Platform to the World",
    description: "The world's gateway to Canadian trade. End-to-end, AI-powered, fully facilitated.",
    images: [{
      url: 'https://images.unsplash.com/photo-1474859569645-e5a9c4d0f4a8?w=1200&h=630&fit=crop&q=80',
      width: 1200, height: 630,
      alt: "Canatrado — Canadian Rockies representing Canada's abundant resources",
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Canatrado — Canada's Export Platform to the World",
    description: "Source from Canada. Export to the world. 190+ countries. End-to-end facilitated.",
    images: ['https://images.unsplash.com/photo-1474859569645-e5a9c4d0f4a8?w=1200&h=630&fit=crop&q=80'],
  },
  alternates: {
    canonical: 'https://canatrado.com',
  },
  verification: {
    google: 'REPLACE_WITH_GOOGLE_SEARCH_CONSOLE_TOKEN',
  },
};

const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://canatrado.com/#organization',
      name: 'Canatrado',
      url: 'https://canatrado.com',
      logo: 'https://canatrado.com/logo.png',
      description: "Canada's export platform to the world",
      address: { '@type': 'PostalAddress', addressLocality: 'Toronto', addressRegion: 'ON', addressCountry: 'CA' },
      contactPoint: { '@type': 'ContactPoint', email: 'trade@canatrado.com', contactType: 'customer service' },
      sameAs: ['https://twitter.com/canatrado', 'https://linkedin.com/company/canatrado'],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://canatrado.com/#website',
      url: 'https://canatrado.com',
      name: 'Canatrado',
      publisher: { '@id': 'https://canatrado.com/#organization' },
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://canatrado.com/categories?q={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {/* Detects visitor country → sets --primary CSS var. No-op on supplier/admin paths. */}
        <ThemeInjector />
        {children}
      </body>
    </html>
  );
}
