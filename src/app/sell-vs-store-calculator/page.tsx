import React from 'react';
import Link from 'next/link';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { SellVsStoreClient } from '@/components/SellVsStoreClient';
import { TrustBanner } from '@/components/TrustBanner';
import { JsonLd } from '@/components/JsonLd';

export const metadata = buildPageMetadata({
  title: 'Sell vs Store Financial Calculator for Bihar Farmers',
  description:
    'Calculate whether selling maize, wheat, or paddy at harvest or storing for later sale makes financial sense after accounting for drying, bags, storage loss, and loan interest.',
  path: '/sell-vs-store-calculator',
  keywords: [
    'sell vs store grain calculator',
    'Bihar mandi price storage profit',
    'maize storage cost calculator',
  ],
});

export default function SellVsStoreCalculatorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'DanaSuraksha Sell vs Store Calculator',
    url: `${getSiteUrl()}/sell-vs-store-calculator`,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
    description:
      'Financial decision calculator helping Bihar farmers compare harvest-time sale against post-harvest storage.',
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
        <header className="max-w-3xl space-y-3">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-forest-700">
            <Link href="/" className="hover:underline">
              Home
            </Link>{' '}
            / <span className="text-forest-950">Sell vs Store Calculator</span>
          </nav>
          <h1 className="font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
            Sell vs Store Financial Calculator
          </h1>
          <p className="text-base leading-relaxed text-forest-800/90">
            Holding grain after harvest only pays off if the future price beats your drying costs,
            bags or godown fees, physical weight loss, and credit interest. Use this calculator to
            find your exact break-even price.
          </p>
        </header>

        <SellVsStoreClient />

        <TrustBanner compact />
      </div>
    </>
  );
}
