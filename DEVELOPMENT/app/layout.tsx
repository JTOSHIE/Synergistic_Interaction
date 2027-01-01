import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import JsonLd from '@/components/JsonLd';
import { BASE_URL, organizationJsonLd } from '@/lib/site';
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/newsreader/wght.css';
import '@fontsource-variable/newsreader/wght-italic.css';
import '@/styles/globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: 'Synergistic Interaction', template: '%s | Synergistic Interaction' },
  authors: [{ name: 'Joshua Thompson', url: BASE_URL }],
  publisher: 'Synergistic Interaction',
  icons: { icon: '/logo-icon.svg', apple: '/logo-icon.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <body>
        <a className="si-skip" href="#main-content">Skip to content</a>
        <JsonLd data={organizationJsonLd} />
        <Header />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        <Analytics />
        <SpeedInsights />
        <ChatWidget />
      </body>
    </html>
  );
}
