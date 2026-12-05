import React from 'react';
import Link from 'next/link';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { RiskCheckerClient } from '@/components/RiskCheckerClient';
import { TrustBanner } from '@/components/TrustBanner';
import { JsonLd } from '@/components/JsonLd';
import { ToolPageHeader } from '@/components/ToolPageHeader';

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
      <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10 sm:px-6 lg:px-8 space-y-7">
        <ToolPageHeader
          enBreadcrumb="AI Storage Risk Checker"
          hiBreadcrumb="AI भंडारण जोखिम जाँच"
          enTitle="AI Storage Risk Checker"
          hiTitle="AI अनाज भंडारण जोखिम जाँच"
          enSubtitle="Check whether your maize, wheat, or paddy is safe to store. We first evaluate your inputs against standard FAO/ICAR/FCI moisture thresholds, then generate practical, Bihar-specific next steps with Google Gemini."
          hiSubtitle="जाँचें कि आपका मक्का, गेहूँ या धान भंडारण के लिए सुरक्षित है या नहीं। हम पहले FAO/ICAR/FCI के प्रमाणित नमी मानकों से जाँच करते हैं, फिर Google Gemini से व्यावहारिक सलाह देते हैं।"
        />

        <TrustBanner compact />

        <RiskCheckerClient />

        <section className="rounded-2xl border border-cream-200 bg-white p-5 sm:p-6 text-sm text-forest-800">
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
