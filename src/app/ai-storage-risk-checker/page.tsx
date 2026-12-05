import React from 'react';
import Link from 'next/link';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { RiskCheckerClient } from '@/components/RiskCheckerClient';
import { TrustBanner } from '@/components/TrustBanner';
import { JsonLd } from '@/components/JsonLd';

export const metadata = buildPageMetadata({
  title: 'AI Storage Risk Checker for Maize, Wheat & Rice',
  description:
    'Assess grain spoilage, mold, and insect risk for Bihar maize, wheat, and paddy using verified FAO/ICAR/FCI moisture thresholds and Google Gemini practical guidance.',
  path: '/ai-storage-risk-checker',
  keywords: [
    'AI grain storage risk checker',
    'Bihar maize moisture check',
    'aflatoxin risk checker',
    'Gemini agriculture Bihar',
  ],
});

export default function AiStorageRiskCheckerPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'DanaSuraksha AI Storage Risk Checker',
    url: `${getSiteUrl()}/ai-storage-risk-checker`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    description:
      'Interactive grain storage risk checker for Bihar farmers combining verified moisture thresholds with Google Gemini advisory.',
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
            / <span className="text-forest-950">AI Storage Risk Checker</span>
          </nav>
          <h1 className="font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
            AI Storage Risk Checker
          </h1>
          <p className="text-base leading-relaxed text-forest-800/90">
            Check whether your maize, wheat, or paddy is safe to store. We first evaluate your
            inputs against standard FAO/ICAR/FCI moisture thresholds, then generate practical,
            Bihar-specific next steps with Google Gemini.
          </p>
        </header>

        <TrustBanner compact />

        <RiskCheckerClient />

        <section className="rounded-2xl border border-cream-200 bg-white p-6 text-sm text-forest-800">
          <h2 className="font-bold text-forest-950">Related Guides &amp; Tools</h2>
          <div className="mt-3 flex flex-wrap gap-4">
            <Link href="/grain-moisture-guide" className="font-semibold text-forest-700 underline">
              Safe Grain Moisture Thresholds →
            </Link>
            <Link href="/maize-storage-guide" className="font-semibold text-forest-700 underline">
              Bihar Maize Storage Guide →
            </Link>
            <Link href="/sell-vs-store-calculator" className="font-semibold text-forest-700 underline">
              Sell vs Store Calculator →
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
