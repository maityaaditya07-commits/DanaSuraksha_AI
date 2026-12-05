'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calculator,
  Droplets,
  Mic,
  Sparkles,
  Sprout,
  Warehouse,
} from 'lucide-react';
import { CROPS } from '@/data/crops';
import { useLanguage } from '@/context/LanguageContext';
import { useVoiceAssistant } from '@/context/VoiceContext';
import { UI_TEXT } from '@/data/translations';
import { TrustBanner } from '@/components/TrustBanner';
import { GrainChecklist } from '@/components/GrainChecklist';
import { SavedAssessments } from '@/components/SavedAssessments';

export function HomeClient() {
  const { lang } = useLanguage();
  const { openVoice } = useVoiceAssistant();
  const t = UI_TEXT[lang];

  return (
    <>
      {/* Full-Width Photographic Hero Section */}
      <section className="relative overflow-hidden bg-forest-950 text-cream-50">
        {/* Background Photo + Gradient Overlay for High Text Readability */}
        <img
          src="/images/hero-bihar-maize.jpg"
          alt="Indian farmer in rural Bihar inspecting golden maize cobs during harvest under warm morning sunlight"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-forest-950/85 via-forest-950/75 to-forest-950/92 lg:bg-gradient-to-r lg:from-forest-950/92 lg:via-forest-950/78 lg:to-forest-950/60"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 min-w-0 space-y-5 animate-fade-in">
              <div className="inline-flex items-center gap-2 rounded-full border border-harvest-400/50 bg-forest-950/70 px-3.5 py-1.5 text-xs font-semibold text-cream-100 backdrop-blur-xs">
                <Sprout className="h-3.5 w-3.5 text-harvest-400 shrink-0" aria-hidden="true" />
                <span>{t.hero.badge}</span>
              </div>

              <h1 className="font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[3.15rem] lg:leading-[1.12]">
                {t.hero.title}
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-cream-100/95 sm:text-lg">
                {t.hero.subtitle}
              </p>

              {/* Touch-friendly Primary Actions */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-1">
                <Link
                  href="/ai-storage-risk-checker"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-cream-100 px-5 py-3.5 text-sm font-bold text-forest-950 shadow-md transition hover:bg-white active:scale-[0.99] focus-ring"
                >
                  <Sparkles className="h-4 w-4 text-forest-700 shrink-0" aria-hidden="true" />
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  href="/sell-vs-store-calculator"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-cream-200/70 bg-forest-950/55 px-5 py-3.5 text-sm font-semibold text-cream-50 backdrop-blur-xs transition hover:bg-forest-900/80 focus-ring"
                >
                  <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.hero.secondaryCta}</span>
                </Link>

                <button
                  type="button"
                  onClick={openVoice}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-harvest-500 px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-harvest-600 active:scale-[0.99] focus-ring"
                >
                  <Mic className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.hero.voiceCta}</span>
                </button>
              </div>
            </div>

            {/* Verified Safe Moisture Reference Card */}
            <div className="lg:col-span-5 min-w-0 animate-fade-in-delay">
              <div className="rounded-3xl border border-cream-200/80 bg-cream-50/95 p-4 sm:p-6 text-forest-950 shadow-2xl backdrop-blur-sm">
                <div className="flex items-center justify-between gap-2 border-b border-cream-200 pb-3.5">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-forest-700">
                      {t.hero.cardOverline}
                    </p>
                    <h2 className="text-base font-bold text-forest-950">{t.hero.cardTitle}</h2>
                  </div>
                  <span className="whitespace-nowrap shrink-0 rounded-full bg-forest-100 px-2.5 py-1 text-[11px] font-semibold text-forest-900">
                    FAO / ICAR / FCI
                  </span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {(['maize', 'wheat', 'rice'] as const).map((id) => {
                    const crop = CROPS[id];
                    return (
                      <Link
                        key={id}
                        href={crop.guideHref}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-cream-200 bg-white p-3.5 transition hover:border-forest-400 hover:bg-forest-50/40"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-forest-950">
                            {lang === 'hi' ? crop.hindiName : crop.name}
                          </p>
                          <p className="text-xs text-forest-700 leading-snug">
                            {lang === 'hi' ? crop.harvestSeasonBiharHi : crop.harvestSeasonBihar}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="inline-block rounded-lg bg-forest-100 px-2.5 py-1 text-xs font-bold text-forest-900">
                            ≤ {crop.safeMoistureMax}%
                          </span>
                          <span className="mt-0.5 block text-[11px] text-forest-700">
                            ≤ {crop.longTermMoistureMax}% {t.hero.longTerm}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                <p className="mt-4 text-xs text-forest-700">
                  <Link href="/grain-moisture-guide" className="font-semibold underline hover:text-forest-950">
                    {t.hero.cardLink}
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Tools Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            {t.tools.heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-forest-800/90">{t.tools.subheading}</p>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/ai-storage-risk-checker"
            className="group rounded-2xl border border-cream-200 bg-white p-5 sm:p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-forest-400 hover:shadow-md"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest-100 text-forest-800">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-forest-950 group-hover:text-forest-700">
              {t.tools.riskTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-forest-800/85">{t.tools.riskDesc}</p>
          </Link>

          <Link
            href="/sell-vs-store-calculator"
            className="group rounded-2xl border border-cream-200 bg-white p-5 sm:p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-forest-400 hover:shadow-md"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest-100 text-forest-800">
              <Calculator className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-forest-950 group-hover:text-forest-700">
              {t.tools.calcTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-forest-800/85">{t.tools.calcDesc}</p>
          </Link>

          <Link
            href="/maize-storage-guide"
            className="group rounded-2xl border border-cream-200 bg-white p-5 sm:p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-forest-400 hover:shadow-md"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest-100 text-forest-800">
              <Warehouse className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-forest-950 group-hover:text-forest-700">
              {t.tools.maizeTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-forest-800/85">{t.tools.maizeDesc}</p>
          </Link>

          <Link
            href="/grain-moisture-guide"
            className="group rounded-2xl border border-cream-200 bg-white p-5 sm:p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-forest-400 hover:shadow-md"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-forest-100 text-forest-800">
              <Droplets className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-forest-950 group-hover:text-forest-700">
              {t.tools.moistureTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-forest-800/85">
              {t.tools.moistureDesc}
            </p>
          </Link>
        </div>
      </section>

      {/* Interactive Grain Storage Checklist */}
      <GrainChecklist />

      {/* My Previous Assessments (LocalStorage) */}
      <SavedAssessments />

      {/* Illustrative Sample Farmer Journey */}
      <section className="border-y border-cream-200 bg-cream-100/70 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-forest-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-800">
                {t.journey.badge}
              </span>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
                {t.journey.heading}
              </h2>
              <p className="mt-2 text-sm text-forest-800/85">{t.journey.note}</p>
            </div>
            <Link
              href="/post-harvest-loss-prevention"
              className="text-sm font-semibold text-forest-800 hover:text-forest-950 underline"
            >
              {t.journey.link}
            </Link>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {t.journey.steps.map((s) => (
              <div key={s.step} className="rounded-2xl border border-cream-200 bg-white p-5 sm:p-6 shadow-xs">
                <p className="text-xs font-bold uppercase tracking-wider text-forest-700">
                  {s.step}
                </p>
                <h3 className="mt-2 text-lg font-bold text-forest-950">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-forest-800/90">{s.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <TrustBanner />
          </div>
        </div>
      </section>
    </>
  );
}
