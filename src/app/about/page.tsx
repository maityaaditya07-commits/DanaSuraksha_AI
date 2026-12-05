import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Sparkles, Sprout } from 'lucide-react';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { TrustBanner } from '@/components/TrustBanner';

export const metadata = buildPageMetadata({
  title: 'About DanaSuraksha AI — Mission, Scientific Grounding & Trust',
  description:
    'Learn how DanaSuraksha AI helps Bihar farmers reduce post-harvest grain losses with verified FAO/ICAR/FCI moisture thresholds and transparent Google Gemini AI guidance.',
  path: '/about',
  keywords: ['About DanaSuraksha AI', 'Bihar agritech', 'post-harvest AI advisory'],
});

export default function AboutPage() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'DanaSuraksha AI',
    url: siteUrl,
    description:
      'Agricultural technology initiative helping Bihar farmers reduce post-harvest grain storage losses.',
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        <header className="space-y-3 border-b border-cream-200 pb-6">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-forest-700">
            <Link href="/" className="hover:underline">Home</Link> /{' '}
            <span className="text-forest-950">About Us</span>
          </nav>
          <h1 className="font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
            About DanaSuraksha AI
          </h1>
          <p className="text-base leading-relaxed text-forest-800/90">
            DanaSuraksha AI is built with one focused goal: helping Bihar&apos;s maize, wheat, and
            paddy farmers protect their harvested grain from moisture spoilage, pests, and distress
            selling.
          </p>
        </header>

        <section className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-cream-200 bg-white p-6 space-y-2.5">
            <Sprout className="h-6 w-6 text-forest-700" aria-hidden="true" />
            <h2 className="text-lg font-bold text-forest-950">Why We Focus on Bihar</h2>
            <p className="text-sm leading-relaxed text-forest-800/90">
              Bihar is a major producer of Rabi &amp; Kharif maize, wheat, and paddy. Yet high
              monsoon humidity, sudden pre-monsoon showers, and limited local drying infrastructure
              often force farmers to sell wet grain at discounted prices or risk storage spoilage.
            </p>
          </div>

          <div className="rounded-2xl border border-cream-200 bg-white p-6 space-y-2.5">
            <ShieldCheck className="h-6 w-6 text-forest-700" aria-hidden="true" />
            <h2 className="text-lg font-bold text-forest-950">Our Trust &amp; Accuracy Principles</h2>
            <p className="text-sm leading-relaxed text-forest-800/90">
              We never invent scientific thresholds or fabricate farmer statistics. Deterministic
              moisture evaluations are grounded in standard FAO, ICAR, and FCI benchmarks, and
              Google Gemini suggestions are always clearly separated and labeled as advisory.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-cream-200 bg-white p-6 space-y-3">
          <h2 className="text-lg font-bold text-forest-950">Important Disclaimers</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-forest-800/90">
            <li>
              DanaSuraksha AI is an educational and decision-support tool. It does not replace
              official testing by PACS, FCI, or licensed mandi graders.
            </li>
            <li>
              Financial calculations in the Sell vs Store Calculator depend entirely on user-entered
              assumptions and do not guarantee future market prices.
            </li>
            <li>
              For any chemical pest-control or fumigation question, always consult your nearest
              Krishi Vigyan Kendra (KVK) or Bihar Agriculture Department officer.
            </li>
          </ul>
        </section>

        <TrustBanner />

        <div className="flex flex-wrap gap-3">
          <Link
            href="/ai-storage-risk-checker"
            className="inline-flex items-center gap-2 rounded-xl bg-forest-800 px-5 py-3 text-sm font-semibold text-cream-50 hover:bg-forest-700 transition"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Try AI Storage Risk Checker
          </Link>
          <Link
            href="/sell-vs-store-calculator"
            className="inline-flex items-center gap-2 rounded-xl border border-forest-700 px-5 py-3 text-sm font-semibold text-forest-900 hover:bg-forest-50 transition"
          >
            Open Sell vs Store Calculator
          </Link>
        </div>
      </div>
    </>
  );
}
