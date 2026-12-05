import React from 'react';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { HomeClient } from '@/components/HomeClient';

export const metadata = buildPageMetadata({
  title: 'AI Grain Storage & Post-Harvest Advisory for Bihar Farmers',
  description:
    'Protect your maize, wheat, and paddy harvest in Bihar. Check grain moisture risk with smart AI advisory, compare sell-vs-store returns, and follow verified storage guides.',
  path: '/',
  keywords: [
    'Bihar maize storage',
    'grain moisture checker',
    'sell vs store calculator',
    'post-harvest loss prevention Bihar',
  ],
});

export default function HomePage() {
  const siteUrl = getSiteUrl();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'DanaSuraksha AI',
    url: siteUrl,
    description:
      'Practical, science-grounded post-harvest grain storage guidance and AI risk checks for Bihar farmers.',
    publisher: {
      '@type': 'Organization',
      name: 'DanaSuraksha AI',
      url: siteUrl,
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <HomeClient />
    </>
  );
}
