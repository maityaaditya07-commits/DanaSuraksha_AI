import React from 'react';
import Link from 'next/link';
import { CheckCircle2, ShieldAlert, Calculator } from 'lucide-react';
import { buildPageMetadata, getSiteUrl } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { TrustBanner } from '@/components/TrustBanner';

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

const CHECKLIST_ITEMS = [
  {
    title: '1. Clean & Dry the Storage Room Before Harvest',
    detail:
      'Sweep out old grain dust, cobwebs, and spilled kernels at least 2 weeks before harvest. Old residue carries weevil eggs and Khapra beetle larvae into fresh grain.',
  },
  {
    title: '2. Never Stack Bags Directly on Floors or Against Walls',
    detail:
      'Use wooden pallets, bamboo dunnage, or dry bricks (at least 15 cm high) and leave a 45–60 cm gap from walls so dampness cannot wick into bottom sacks.',
  },
  {
    title: '3. Cool Sun-Dried Grain Before Bagging',
    detail:
      'Bagging hot grain straight from the afternoon sun creates condensation inside sacks at night, causing localized mold pockets.',
  },
  {
    title: '4. Seal Cracks & Install Rodent Barriers',
    detail:
      'Patch floor and wall holes with cement, fit tight door sweeps, and keep grain rooms separate from animal feed or damp firewood.',
  },
  {
    title: '5. Inspect Stacks Every 15 Days on Dry Afternoons',
    detail:
      'Check for warm spots, musty odor, webbing, or live insects. Avoid opening hermetic bags during humid, rainy weather.',
  },
];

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
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        <header className="space-y-3 border-b border-cream-200 pb-6">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-forest-700">
            <Link href="/" className="hover:underline">Home</Link> /{' '}
            <span className="text-forest-950">Post-Harvest Loss Prevention</span>
          </nav>
          <h1 className="font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
            Post-Harvest Loss Prevention Checklist
          </h1>
          <p className="text-base leading-relaxed text-forest-800/90">
            Most storage losses happen not because of one big mistake, but from small gaps in
            drying, floor dampness, and room hygiene. Follow this practical 5-step checklist before
            and during storage.
          </p>
        </header>

        <section className="space-y-4">
          {CHECKLIST_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-cream-200 bg-white p-5 shadow-xs flex items-start gap-3.5"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest-700" aria-hidden="true" />
              <div>
                <h2 className="text-base font-bold text-forest-950">{item.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-forest-800/90">{item.detail}</p>
              </div>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-red-200 bg-red-50 p-5 flex items-start gap-3">
          <ShieldAlert className="h-5 w-5 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
          <div className="text-sm text-red-950 space-y-1">
            <p className="font-bold">Chemical &amp; Fumigation Safety Warning</p>
            <p>
              Never use restricted fumigants (such as aluminium phosphide tablets) inside homes,
              sleeping quarters, or unsealed rooms. Always consult a certified Krishi Vigyan Kendra
              (KVK) or licensed agricultural officer for safe pest-control options.
            </p>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-forest-900 p-6 text-cream-50">
          <div>
            <h2 className="text-lg font-bold">Planning to Hold Grain for Better Prices?</h2>
            <p className="text-sm text-cream-200/90">
              Compare harvest-time selling vs storing with our Sell vs Store Calculator.
            </p>
          </div>
          <Link
            href="/sell-vs-store-calculator"
            className="inline-flex items-center gap-2 rounded-xl bg-cream-100 px-4 py-2.5 text-sm font-bold text-forest-950 hover:bg-white transition"
          >
            <Calculator className="h-4 w-4" aria-hidden="true" />
            Open Calculator
          </Link>
        </div>

        <TrustBanner />
      </article>
    </>
  );
}
