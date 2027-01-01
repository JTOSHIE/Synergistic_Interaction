import type { Metadata } from 'next';
// Shared site constants and structured data used across server components.
// Sanitise the env value: a stray trailing newline or whitespace in
// NEXT_PUBLIC_SITE_URL was breaking the robots.txt Sitemap line, the sitemap
// loc URLs and the hreflang links. Trim it and drop any trailing slash.
export const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://synergisticinteraction.com.au'
)
  .trim()
  .replace(/\/+$/, '');

// Site-wide organisation entity for JSON-LD.
export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Synergistic Interaction Pty Ltd',
  url: BASE_URL,
  logo: `${BASE_URL}/logo.svg`,
  image: `${BASE_URL}/opengraph-image`,
  description:
    'AI training, business process improvement and category management for Australian small and medium businesses.',
  founder: { '@type': 'Person', name: 'Joshua Thompson' },
  areaServed: 'Australia',
  email: 'jt@synergisticinteraction.com.au',
  telephone: '+61417673828',
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: 'jt@synergisticinteraction.com.au',
      telephone: '+61417673828',
    },
  ],
  identifier: {
    '@type': 'PropertyValue',
    name: 'ABN',
    value: '33 686 618 397',
  },
};

export function pageMeta(path: string, title: string, description: string): Metadata {
  const url = new URL(path, BASE_URL).href;
  const full = title + ' | Synergistic Interaction';
  return {
    title: path === '/' ? { absolute: full } : title, description,
    alternates: { canonical: url, languages: { 'en-AU': url, 'x-default': url } },
    openGraph: {
      title: full, description, url, locale: 'en_AU', siteName: 'Synergistic Interaction',
      type: 'website', images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
    },
    twitter: { title: full, description, card: 'summary_large_image', images: ['/twitter-image'] },
  };
}
