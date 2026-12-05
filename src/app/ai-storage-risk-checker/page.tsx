import React from 'react';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { RiskCheckerClient } from '@/components/RiskCheckerClient';
import { TrustBanner } from '@/components/TrustBanner';
import { JsonLd } from '@/components/JsonLd';
import { ToolPageHeader } from '@/components/ToolPageHeader';
import { RelatedGuidesBanner } from '@/components/GuidePagesClient';

export const metadata = buildPageMetadata({
  title: 'AI Storage Risk Checker for Maize, Wheat & Rice',
  description:
    'Assess grain spoilage, mold, and insect risk for Bihar maize, wheat, and paddy using verified FAO/ICAR/FCI moisture thresholds and smart AI practical guidance.',
  path: '/ai-storage-risk-checker',
  keywords: [
    'AI grain storage risk checker',
    'Bihar maize moisture check',
    'aflatoxin risk checker',
    'grain storage Bihar',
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
      'Interactive grain storage risk checker for Bihar farmers combining verified moisture thresholds with smart AI advisory.',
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
          enSubtitle="Check whether your maize, wheat, or paddy is safe to store. We first evaluate your inputs against standard FAO/ICAR/FCI moisture thresholds, then generate practical, Bihar-specific next steps."
          hiSubtitle="जाँचें कि आपका मक्का, गेहूँ या धान भंडारण के लिए सुरक्षित है या नहीं। हम पहले FAO/ICAR/FCI के प्रमाणित नमी मानकों से जाँच करते हैं, फिर व्यावहारिक सलाह देते हैं।"
        />

        <TrustBanner compact />

        <RiskCheckerClient />

        <RelatedGuidesBanner />
      </div>
    </>
  );
}
