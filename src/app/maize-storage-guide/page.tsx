import React from 'react';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { MaizeGuideView } from '@/components/GuidePagesClient';

export const metadata = buildPageMetadata({
  title: 'Maize Storage Guide for Bihar Farmers (Rabi & Kharif Makka)',
  description:
    'Complete guide to storing Rabi and Kharif maize in Bihar: safe moisture limits (12%–13%), preventing aflatoxin and maize weevils, sun-drying, and hermetic bags.',
  path: '/maize-storage-guide',
  type: 'article',
  keywords: [
    'maize storage guide Bihar',
    'Rabi maize Purnia Katihar',
    'aflatoxin prevention maize',
    'makka storage moisture',
  ],
});

export default function MaizeStorageGuidePage() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Maize Storage Guide for Bihar Farmers (Rabi & Kharif Makka)',
    url: `${siteUrl}/maize-storage-guide`,
    author: { '@type': 'Organization', name: 'DanaSuraksha AI' },
    publisher: { '@type': 'Organization', name: 'DanaSuraksha AI' },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <MaizeGuideView />
    </>
  );
}
