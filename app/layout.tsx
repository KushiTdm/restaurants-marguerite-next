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
  title: 'Marguerite — Cantine Paris 11ᵉ',
  description: 'Cantine de marché, midi et soir. À deux pas d\'Oberkampf.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={schibstedGrotesk.variable}>
      <body
        style={{
          fontFamily: 'var(--font-main), system-ui, sans-serif',
        }}
      >
        <Nav />
        {children}
      </body>
    </html>
  );
}
