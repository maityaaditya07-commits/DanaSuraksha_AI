import React from 'react';
import Link from 'next/link';
import { AlertTriangle, CheckCircle2, Sparkles, Warehouse } from 'lucide-react';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { TrustBanner } from '@/components/TrustBanner';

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
    about: 'Post-harvest maize storage, drying, and aflatoxin prevention in Bihar',
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        <header className="space-y-3 border-b border-cream-200 pb-6">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-forest-700">
            <Link href="/" className="hover:underline">Home</Link> /{' '}
            <span className="text-forest-950">Maize Storage Guide</span>
          </nav>
          <h1 className="font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
            Maize Storage Guide for Bihar Farmers
          </h1>
          <p className="text-base leading-relaxed text-forest-800/90">
            Practical, science-grounded steps for protecting Rabi maize (April–May) and Kharif maize
            (September–October) across Purnia, Katihar, Khagaria, Begusarai, Samastipur, and
            neighboring Bihar districts.
          </p>
        </header>

        <section className="rounded-2xl border border-forest-200 bg-forest-50 p-6 space-y-3">
          <h2 className="text-lg font-bold text-forest-950 flex items-center gap-2">
            <Warehouse className="h-5 w-5 text-forest-700" aria-hidden="true" />
            Verified Moisture Targets for Shelled Maize
          </h2>
          <ul className="space-y-2 text-sm text-forest-900">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" aria-hidden="true" />
              <span>
                <strong>Short-term dry storage (1–3 months):</strong> Dry shelled maize to{' '}
                <strong>≤ 13.0%</strong> moisture.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" aria-hidden="true" />
              <span>
                <strong>Long-term / Monsoon storage (4+ months):</strong> Dry shelled maize to{' '}
                <strong>≤ 12.0%</strong> moisture before sealing in hermetic bags or bins.
              </span>
            </li>
          </ul>
          <p className="text-xs text-forest-700">
            Source note: Aligned with standard FAO / ICAR post-harvest safe storage benchmarks for
            maize.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-forest-950">
            1. Why Bihar Rabi Maize Faces High Storage Risk
          </h2>
          <p className="text-sm leading-relaxed text-forest-900 sm:text-base">
            Rabi maize harvested in April–May in Koshi and Seemanchal often enters storage just
            weeks before pre-monsoon storms and the June–September monsoon. If grain is bagged at
            14%–16% moisture in porous jute sacks, warm humid air accelerates{' '}
            <em>Aspergillus flavus</em> mold growth (aflatoxin risk) and maize weevil (
            <em>Sitophilus zeamais</em>) multiplication.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-forest-950">
            2. Sun-Drying Best Practices Before Bagging
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-cream-200 bg-white p-5">
              <h3 className="font-bold text-forest-950 text-sm">Clean Drying Surface</h3>
              <p className="mt-1.5 text-sm text-forest-800/90">
                Never dry maize directly on bare soil or roadside dust—soil harbors mold spores.
                Use a clean tarpaulin, plastic sheet, or paved pucca floor.
              </p>
            </div>
            <div className="rounded-xl border border-cream-200 bg-white p-5">
              <h3 className="font-bold text-forest-950 text-sm">Thin Layers &amp; Turning</h3>
              <p className="mt-1.5 text-sm text-forest-800/90">
                Spread grain 3–5 cm deep and rake every 1–2 hours. Always let sun-dried grain cool
                to ambient temperature in the shade before sealing into bags.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-serif text-2xl font-semibold text-forest-950">
            3. Choosing the Right Storage Container
          </h2>
          <ul className="space-y-3 text-sm text-forest-900 sm:text-base">
            <li>
              <strong>Triple-Layer Hermetic Bags (e.g., PICS):</strong> Best for smallholder
              long-term storage without chemical fumigants. Only seal when maize is ≤ 12%–13%
              moisture.
            </li>
            <li>
              <strong>Galvanized Metal Bins / Pusa Bins:</strong> Strong rodent and moisture
              protection when placed on a dry raised platform and sealed properly.
            </li>
            <li>
              <strong>Jute or PP Woven Bags:</strong> If hermetic bags are unavailable, stack bags
              on wooden pallets (15 cm above floor), keep 45–60 cm away from walls, and inspect
              every 15 days.
            </li>
          </ul>
        </section>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
          <div className="text-sm text-amber-950">
            <strong>Never Seal Wet Grain in Hermetic Bags:</strong> Airtight bags trap moisture
            inside. Sealing maize above 14% moisture causes rapid heating, sour smell, and mold
            spoilage.
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-forest-900 p-6 text-cream-50">
          <div>
            <h2 className="text-lg font-bold">Check Your Maize Batch Now</h2>
            <p className="text-sm text-cream-200/90">
              Test your moisture % and storage setup with our AI Storage Risk Checker.
            </p>
          </div>
          <Link
            href="/ai-storage-risk-checker"
            className="inline-flex items-center gap-2 rounded-xl bg-cream-100 px-4 py-2.5 text-sm font-bold text-forest-950 hover:bg-white transition"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Open Risk Checker
          </Link>
        </div>

        <TrustBanner />
      </article>
    </>
  );
}
