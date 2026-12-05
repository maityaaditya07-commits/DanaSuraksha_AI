import React from 'react';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { SellVsStoreClient } from '@/components/SellVsStoreClient';
import { TrustBanner } from '@/components/TrustBanner';
import { JsonLd } from '@/components/JsonLd';
import { ToolPageHeader } from '@/components/ToolPageHeader';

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
      <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10 sm:px-6 lg:px-8 space-y-7">
        <ToolPageHeader
          enBreadcrumb="Sell vs Store Calculator"
          hiBreadcrumb="बेचें या रखें कैलकुलेटर"
          enTitle="Sell vs Store Financial Calculator"
          hiTitle="बेचें या रखें — आर्थिक तुलना कैलकुलेटर"
          enSubtitle="Holding grain after harvest only pays off if the future price beats your drying costs, bags or godown fees, physical weight loss, and credit interest. Use this calculator to find your exact break-even price."
          hiSubtitle="कटाई के बाद अनाज रोककर रखना तभी फायदेमंद है जब भविष्य का भाव आपके सुखाने, बोरी/गोदाम, वजन घटने और ब्याज के खर्च से अधिक हो। अपना सही ब्रेक-ईवन भाव जानें।"
        />

        <SellVsStoreClient />

        <TrustBanner compact />
      </div>
    </>
  );
}
