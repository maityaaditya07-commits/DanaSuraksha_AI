'use client';

import React from 'react';
import Link from 'next/link';
import { Sprout } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { UI_TEXT } from '@/data/translations';
import { GeminiHelpLink } from '@/components/GeminiHelpLink';

export function Footer() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang];

  return (
    <footer className="border-t border-cream-200 bg-forest-950 text-cream-100 pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 text-cream-50">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-forest-700 text-cream-50">
                <Sprout className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold tracking-tight">DanaSuraksha AI</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-cream-200/80">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-cream-300">
              {t.footer.toolsHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/ai-storage-risk-checker" className="hover:text-white transition-colors">
                  {t.nav.riskChecker}
                </Link>
              </li>
              <li>
                <Link href="/sell-vs-store-calculator" className="hover:text-white transition-colors">
                  {t.nav.calculator}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-cream-300">
              {t.footer.guidesHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/maize-storage-guide" className="hover:text-white transition-colors">
                  {t.nav.maizeGuide}
                </Link>
              </li>
              <li>
                <Link href="/grain-moisture-guide" className="hover:text-white transition-colors">
                  {t.nav.moistureGuide}
                </Link>
              </li>
              <li>
                <Link href="/post-harvest-loss-prevention" className="hover:text-white transition-colors">
                  {t.nav.lossPrevention}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-cream-300">
              {t.footer.trustHeading}
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-white transition-colors">
                  {lang === 'hi' ? 'साइटमैप (XML)' : 'XML Sitemap'}
                </Link>
              </li>
            </ul>
            <div className="mt-4">
              <GeminiHelpLink variant="pill" />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-cream-300/80">
              {t.footer.disclaimer}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-forest-800 pt-6 text-xs text-cream-300/75 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {t.footer.copyright}</p>
          <p>{t.footer.poweredBy}</p>
        </div>
      </div>
    </footer>
  );
}
