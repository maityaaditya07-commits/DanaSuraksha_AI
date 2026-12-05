import React from 'react';
import Link from 'next/link';
import { Sprout } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-cream-200 bg-forest-950 text-cream-100">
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
              Practical, science-grounded post-harvest grain storage guidance and AI risk checks
              built for Bihar&apos;s maize, wheat, and rice farmers.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-cream-300">
              Decision Tools
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/ai-storage-risk-checker" className="hover:text-white transition-colors">
                  AI Storage Risk Checker
                </Link>
              </li>
              <li>
                <Link href="/sell-vs-store-calculator" className="hover:text-white transition-colors">
                  Sell vs Store Calculator
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-cream-300">
              Bihar Storage Guides
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/maize-storage-guide" className="hover:text-white transition-colors">
                  Maize Storage Guide
                </Link>
              </li>
              <li>
                <Link href="/grain-moisture-guide" className="hover:text-white transition-colors">
                  Grain Moisture Guide
                </Link>
              </li>
              <li>
                <Link href="/post-harvest-loss-prevention" className="hover:text-white transition-colors">
                  Post-Harvest Loss Prevention
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-cream-300">
              Project &amp; Trust
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About DanaSuraksha AI
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="hover:text-white transition-colors">
                  XML Sitemap
                </Link>
              </li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-cream-300/75">
              Disclaimer: Educational advisory tool. Always verify chemical/fumigation use and MSP
              procurement standards with your local KVK or PACS.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-forest-800 pt-6 text-xs text-cream-300/75 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} DanaSuraksha AI. Built for Bihar agricultural resilience.</p>
          <p>Powered by verified post-harvest benchmarks &amp; Google Gemini.</p>
        </div>
      </div>
    </footer>
  );
}
