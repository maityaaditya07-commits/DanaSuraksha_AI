import React from 'react';
import Link from 'next/link';
import { Droplets, Sparkles } from 'lucide-react';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { CROPS } from '@/data/crops';
import { JsonLd } from '@/components/JsonLd';
import { TrustBanner } from '@/components/TrustBanner';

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
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        <header className="space-y-3 border-b border-cream-200 pb-6">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-forest-700">
            <Link href="/" className="hover:underline">Home</Link> /{' '}
            <span className="text-forest-950">Grain Moisture Guide</span>
          </nav>
          <h1 className="font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
            Grain Moisture Guide: Safe Limits for Bihar Crops
          </h1>
          <p className="text-base leading-relaxed text-forest-800/90">
            Moisture content is the single most important factor deciding whether stored grain stays
            healthy or spoils. Below are standard post-harvest safe storage benchmarks for maize,
            wheat, and rice/paddy.
          </p>
        </header>

        {/* Safe Moisture Table */}
        <section aria-label="Safe Moisture Benchmarks Table" className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-forest-950 flex items-center gap-2">
            <Droplets className="h-5 w-5 text-forest-700" aria-hidden="true" />
            Standard Safe Storage Moisture Thresholds
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-cream-200 bg-white shadow-xs">
            <table className="w-full text-left text-sm">
              <thead className="bg-forest-900 text-cream-50">
                <tr>
                  <th className="px-4 py-3 font-semibold">Crop</th>
                  <th className="px-4 py-3 font-semibold">Short-Term Safe Limit</th>
                  <th className="px-4 py-3 font-semibold">Long-Term / Monsoon Target</th>
                  <th className="px-4 py-3 font-semibold">Caution Threshold</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-200 text-forest-900">
                {(['maize', 'wheat', 'rice'] as const).map((id) => {
                  const c = CROPS[id];
                  return (
                    <tr key={id} className="hover:bg-cream-50">
                      <td className="px-4 py-3.5 font-bold text-forest-950">{c.name}</td>
                      <td className="px-4 py-3.5">≤ {c.safeMoistureMax}%</td>
                      <td className="px-4 py-3.5 font-semibold text-forest-700">
                        ≤ {c.longTermMoistureMax}%
                      </td>
                      <td className="px-4 py-3.5 text-amber-800">&gt; {c.cautionMoistureMax}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-forest-700">
            Note: For rice, paddy (rough rice) is typically stored at ≤ 13%–14% short-term and ≤
            12.5%–13% long-term; milled rice should be ≤ 12%–13%. Always verify FCI/PACS
            procurement moisture limits before delivery.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-forest-950">
            How to Check Grain Moisture in the Village
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-cream-200 bg-white p-5">
              <h3 className="font-bold text-forest-950 text-sm">
                1. Digital Moisture Meter (Recommended)
              </h3>
              <p className="mt-1.5 text-sm text-forest-800/90">
                Most Bihar mandis, PACS centers, and FPOs have handheld moisture meters. Take
                samples from 3–4 places in the heap (not just the top sun-exposed layer) and check
                after grain has cooled.
              </p>
            </div>
            <div className="rounded-xl border border-cream-200 bg-white p-5">
              <h3 className="font-bold text-forest-950 text-sm">
                2. Dry-Salt Jar Test (Field Screening)
              </h3>
              <p className="mt-1.5 text-sm text-forest-800/90">
                Place dry grain and a spoonful of dry table salt in a clean, dry glass jar. Shake
                for 1 minute and rest for 10 minutes. If salt clumps or sticks to the jar walls,
                grain moisture is still too high for safe airtight storage.
              </p>
            </div>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-forest-900 p-6 text-cream-50">
          <div>
            <h2 className="text-lg font-bold">Know Your Moisture Reading?</h2>
            <p className="text-sm text-cream-200/90">
              Enter it into our AI Storage Risk Checker for a tailored Bihar storage plan.
            </p>
          </div>
          <Link
            href="/ai-storage-risk-checker"
            className="inline-flex items-center gap-2 rounded-xl bg-cream-100 px-4 py-2.5 text-sm font-bold text-forest-950 hover:bg-white transition"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Check Storage Risk
          </Link>
        </div>

        <TrustBanner />
      </article>
    </>
  );
}
