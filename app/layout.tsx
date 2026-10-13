import type { Metadata } from 'next';
import { Schibsted_Grotesk } from 'next/font/google';
import Nav from '@/components/Nav';
import './globals.css';

const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-main',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Marguerite — Cantine Oberkampf Paris 11 | Formule midi 19 € & dîner de marché',
  description:
    'Marguerite, cantine de quartier à Paris 11ᵉ (Oberkampf) : formule midi 2 plats + café à 19 €, dîner soigné, cuisine de marché et produits de saison. Réservez en ligne.',
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Marguerite',
  servesCuisine: 'Cuisine de marché',
  priceRange: '€€',
  telephone: '+33143000000',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '34 rue de la Folie-Méricourt',
    postalCode: '75011',
    addressLocality: 'Paris',
    addressCountry: 'FR',
  },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '12:00', closes: '14:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '19:00', closes: '22:30' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={schibstedGrotesk.variable}>
      <body
        style={{
          fontFamily: 'var(--font-main), system-ui, sans-serif',
        }}
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        <Nav />
        {children}
      </body>
    </html>
  );
}
