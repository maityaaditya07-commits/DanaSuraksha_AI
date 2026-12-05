import React from 'react';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { MoistureGuideView } from '@/components/GuidePagesClient';

export const metadata = buildPageMetadata({
  title: 'Grain Moisture Guide for Maize, Wheat & Paddy in Bihar',
  description:
    'Verified safe grain moisture percentages for storing maize, wheat, paddy, and milled rice in Bihar, plus practical testing methods and drying tips.',
  path: '/grain-moisture-guide',
  type: 'article',
  keywords: [
    'grain moisture guide',
    'safe moisture content wheat paddy maize',
    'grain moisture meter Bihar',
  ],
});

export default function GrainMoistureGuidePage() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Grain Moisture Guide for Maize, Wheat & Paddy in Bihar',
    url: `${siteUrl}/grain-moisture-guide`,
    author: { '@type': 'Organization', name: 'DanaSuraksha AI' },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <MoistureGuideView />
    </>
  );
}
