import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Droplets,
  ShieldCheck,
  Sparkles,
  Sprout,
  Warehouse,
} from 'lucide-react';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { CROPS } from '@/data/crops';
import { JsonLd } from '@/components/JsonLd';
import { TrustBanner } from '@/components/TrustBanner';

export const metadata = buildPageMetadata({
  title: 'AI Grain Storage & Post-Harvest Advisory for Bihar Farmers',
  description:
    'Protect your maize, wheat, and paddy harvest in Bihar. Check grain moisture risk with Google Gemini AI, compare sell-vs-store returns, and follow verified storage guides.',
  path: '/',
  keywords: [
    'Bihar maize storage',
    'grain moisture checker',
    'sell vs store calculator',
    'post-harvest loss prevention Bihar',
  ],
});

export default function HomePage() {
  const siteUrl = getSiteUrl();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'DanaSuraksha AI',
    url: siteUrl,
    description:
      'Practical, science-grounded post-harvest grain storage guidance and AI risk checks for Bihar farmers.',
    publisher: {
      '@type': 'Organization',
      name: 'DanaSuraksha AI',
      url: siteUrl,
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-forest-950 via-forest-900 to-forest-800 text-cream-50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-forest-600/60 bg-forest-800/80 px-3.5 py-1.5 text-xs font-semibold text-cream-100">
                <Sprout className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                Built for Bihar Maize, Wheat &amp; Paddy Farmers
              </div>

              <h1 className="font-serif text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
                Protect Every Quintal After Harvest. Store Smarter, Sell Better.
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-cream-200/90 sm:text-lg">
                DanaSuraksha AI combines verified FAO, ICAR, and FCI grain moisture benchmarks with
                Google Gemini advisory so farmers across Bihar can prevent mold, aflatoxin, and
                monsoon storage losses—and decide when to store or sell.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-1">
                <Link
                  href="/ai-storage-risk-checker"
                  className="inline-flex items-center gap-2 rounded-xl bg-cream-100 px-5 py-3.5 text-sm font-bold text-forest-950 shadow-md transition hover:bg-white focus-ring"
                >
                  <Sparkles className="h-4 w-4 text-forest-700" aria-hidden="true" />
                  Check Storage Risk Now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/sell-vs-store-calculator"
                  className="inline-flex items-center gap-2 rounded-xl border border-forest-500 bg-forest-900/60 px-5 py-3.5 text-sm font-semibold text-cream-50 transition hover:bg-forest-800 focus-ring"
                >
                  <Calculator className="h-4 w-4" aria-hidden="true" />
                  Sell vs Store Calculator
                </Link>
              </div>
            </div>

            {/* Modern Dashboard Preview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-forest-700/80 bg-cream-50 p-6 text-forest-950 shadow-2xl">
                <div className="flex items-center justify-between border-b border-cream-200 pb-3.5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-forest-700">
                      Quick Reference Benchmarks
                    </p>
                    <h2 className="text-base font-bold text-forest-950">
                      Safe Grain Moisture Targets
                    </h2>
                  </div>
                  <span className="whitespace-nowrap shrink-0 rounded-full bg-forest-100 px-2.5 py-1 text-[11px] font-semibold text-forest-900">
                    FAO / ICAR / FCI
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  {(['maize', 'wheat', 'rice'] as const).map((id) => {
                    const crop = CROPS[id];
                    return (
                      <Link
                        key={id}
                        href={crop.guideHref}
                        className="flex items-center justify-between rounded-xl border border-cream-200 bg-white p-3.5 transition hover:border-forest-400 hover:bg-forest-50/40"
                      >
                        <div>
                          <p className="text-sm font-bold text-forest-950">{crop.name}</p>
                          <p className="text-xs text-forest-700">{crop.harvestSeasonBihar}</p>
                        </div>
                        <div className="text-right">
                          <span className="inline-block rounded-lg bg-forest-100 px-2.5 py-1 text-xs font-bold text-forest-900">
                            ≤ {crop.safeMoistureMax}%
                          </span>
                          <span className="mt-0.5 block text-[11px] text-forest-700">
                            ≤ {crop.longTermMoistureMax}% long-term
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                <p className="mt-4 text-xs text-forest-700">
                  Not sure if your grain is dry enough?{' '}
                  <Link href="/grain-moisture-guide" className="font-semibold underline hover:text-forest-950">
                    Read the Grain Moisture Guide →
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Tools Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl font-semibold text-forest-950">
            Practical Post-Harvest Decision Tools
          </h2>
          <p className="mt-2 text-base text-forest-800/90">
            Designed for mobile use in the field, mandi, or village godown—lightweight, fast, and
            transparent about every number.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/ai-storage-risk-checker"
            className="group rounded-2xl border border-cream-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-forest-400 hover:shadow-md"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest-100 text-forest-800">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-forest-950 group-hover:text-forest-700">
              AI Storage Risk Checker
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-forest-800/85">
              Enter crop, moisture %, and storage container to get verified threshold checks plus
              Google Gemini guidance.
            </p>
          </Link>

          <Link
            href="/sell-vs-store-calculator"
            className="group rounded-2xl border border-cream-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-forest-400 hover:shadow-md"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest-100 text-forest-800">
              <Calculator className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-forest-950 group-hover:text-forest-700">
              Sell vs Store Calculator
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-forest-800/85">
              Compare harvest-time selling against storing after accounting for drying, bags, weight
              loss, and credit cost.
            </p>
          </Link>

          <Link
            href="/maize-storage-guide"
            className="group rounded-2xl border border-cream-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-forest-400 hover:shadow-md"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest-100 text-forest-800">
              <Warehouse className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-forest-950 group-hover:text-forest-700">
              Bihar Maize Storage Guide
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-forest-800/85">
              Prevent aflatoxin and maize weevils in Koshi &amp; Seemanchal Rabi and Kharif maize
              harvests.
            </p>
          </Link>

          <Link
            href="/grain-moisture-guide"
            className="group rounded-2xl border border-cream-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-forest-400 hover:shadow-md"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest-100 text-forest-800">
              <Droplets className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-forest-950 group-hover:text-forest-700">
              Grain Moisture Guide
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-forest-800/85">
              Safe moisture limits for maize, wheat, and paddy/rice, plus practical drying and
              testing steps.
            </p>
          </Link>
        </div>
      </section>

      {/* Illustrative Sample Farmer Journey */}
      <section className="border-y border-cream-200 bg-cream-100/70 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-forest-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-800">
                Illustrative Scenario (Sample Journey)
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-forest-950">
                How a Rabi Maize Farmer in Purnia Uses DanaSuraksha AI
              </h2>
              <p className="mt-2 text-sm text-forest-800/85">
                Note: This is an illustrative walkthrough showing how the tools work together—not a
                fabricated testimonial.
              </p>
            </div>
            <Link
              href="/post-harvest-loss-prevention"
              className="text-sm font-semibold text-forest-800 hover:text-forest-950 underline"
            >
              Read Full Loss Prevention Checklist →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-cream-200 bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-forest-700">
                Step 1 · Harvest &amp; Moisture Check
              </p>
              <h3 className="mt-2 text-lg font-bold text-forest-950">
                15.5% Moisture Detected in May
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-forest-800/90">
                Freshly shelled Rabi maize is tested at a local trader&apos;s meter at 15.5% moisture.
                Entering this into the AI Storage Risk Checker flags <strong>HIGH RISK</strong>{' '}
                because safe long-term maize storage requires ≤ 12%–13%.
              </p>
            </div>

            <div className="rounded-2xl border border-cream-200 bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-forest-700">
                Step 2 · Sun-Drying &amp; Hermetic Bagging
              </p>
              <h3 className="mt-2 text-lg font-bold text-forest-950">
                Dried to 12.0% Before Monsoon
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-forest-800/90">
                Following the checklist, the farmer sun-dries the grain in thin 4 cm layers on a
                clean tarpaulin, cools it in the evening, and packs it into triple-layer hermetic
                bags raised on wooden pallets.
              </p>
            </div>

            <div className="rounded-2xl border border-cream-200 bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-forest-700">
                Step 3 · Financial Planning
              </p>
              <h3 className="mt-2 text-lg font-bold text-forest-950">
                Comparing Costs in Sell vs Store
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-forest-800/90">
                Using the Sell vs Store Calculator, the farmer sees the exact break-even price needed
                after bag costs and loan interest—avoiding guesswork before deciding whether to sell
                half now and store half.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <TrustBanner />
          </div>
        </div>
      </section>

      {/* Why Bihar Post-Harvest Matters */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="space-y-4">
            <h2 className="font-serif text-3xl font-semibold text-forest-950">
              Built Specifically for Bihar&apos;s Climate &amp; Storage Realities
            </h2>
            <p className="text-base leading-relaxed text-forest-800/90">
              From Koshi-Seemanchal&apos;s high-humidity maize belt to Rohtas and Kaimur&apos;s rice
              and wheat bowl, post-harvest grain in Bihar faces sudden pre-monsoon showers,
              70%–90% monsoon relative humidity, and storage pests.
            </p>
            <ul className="space-y-2.5 text-sm text-forest-900">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" aria-hidden="true" />
                <span>Actionable advice even for smallholders using jute or PP woven bags.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" aria-hidden="true" />
                <span>Clear separation between verified agricultural thresholds and AI suggestions.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" aria-hidden="true" />
                <span>Zero login required—instant access on low-bandwidth mobile connections.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-cream-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-forest-800">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              <h3 className="text-lg font-bold text-forest-950">Explore All Guides</h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link
                href="/maize-storage-guide"
                className="rounded-xl border border-cream-200 bg-cream-50 p-4 hover:border-forest-400 transition"
              >
                <p className="font-bold text-forest-950 text-sm">Maize Storage Guide</p>
                <p className="mt-1 text-xs text-forest-700">Aflatoxin &amp; weevil prevention</p>
              </Link>
              <Link
                href="/grain-moisture-guide"
                className="rounded-xl border border-cream-200 bg-cream-50 p-4 hover:border-forest-400 transition"
              >
                <p className="font-bold text-forest-950 text-sm">Grain Moisture Guide</p>
                <p className="mt-1 text-xs text-forest-700">Maize, wheat &amp; paddy limits</p>
              </Link>
              <Link
                href="/post-harvest-loss-prevention"
                className="rounded-xl border border-cream-200 bg-cream-50 p-4 hover:border-forest-400 transition"
              >
                <p className="font-bold text-forest-950 text-sm">Loss Prevention</p>
                <p className="mt-1 text-xs text-forest-700">Godown hygiene &amp; dunnage</p>
              </Link>
              <Link
                href="/about"
                className="rounded-xl border border-cream-200 bg-cream-50 p-4 hover:border-forest-400 transition"
              >
                <p className="font-bold text-forest-950 text-sm">About DanaSuraksha AI</p>
                <p className="mt-1 text-xs text-forest-700">Trust, methodology &amp; sources</p>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
