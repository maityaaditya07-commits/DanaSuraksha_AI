import React from 'react';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { LossPreventionView } from '@/components/GuidePagesClient';

export const metadata = buildPageMetadata({
  title: 'Post-Harvest Loss Prevention Checklist for Bihar Farmers',
  description:
    'Step-by-step post-harvest loss prevention for Bihar farmers: godown sanitation, wooden dunnage, rodent proofing, moisture control, and safe storage monitoring.',
  path: '/post-harvest-loss-prevention',
  type: 'article',
  keywords: [
    'post-harvest loss prevention Bihar',
    'godown hygiene grain storage',
    'prevent insects in stored wheat rice',
  ],
});

export default function PostHarvestLossPreventionPage() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Post-Harvest Loss Prevention Checklist for Bihar Farmers',
    url: `${siteUrl}/post-harvest-loss-prevention`,
    author: { '@type': 'Organization', name: 'DanaSuraksha AI' },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <LossPreventionView />
    </>
  );
}
