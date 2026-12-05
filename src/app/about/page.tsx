import React from 'react';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { AboutView } from '@/components/GuidePagesClient';

export const metadata = buildPageMetadata({
  title: 'About DanaSuraksha AI — Mission, Scientific Grounding & Trust',
  description:
    'Learn how DanaSuraksha AI helps Bihar farmers reduce post-harvest grain losses with verified FAO/ICAR/FCI moisture thresholds and transparent Google Gemini AI guidance.',
  path: '/about',
  keywords: ['About DanaSuraksha AI', 'Bihar agritech', 'post-harvest AI advisory'],
});

export default function AboutPage() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'DanaSuraksha AI',
    url: siteUrl,
    description:
      'Agricultural technology initiative helping Bihar farmers reduce post-harvest grain storage losses.',
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AboutView />
    </>
  );
}
