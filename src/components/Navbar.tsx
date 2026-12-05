'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Menu,
  X,
  Sprout,
  Mic,
  Languages,
  Home,
  ShieldCheck,
  Calculator,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useVoiceAssistant } from '@/context/VoiceContext';
import { UI_TEXT } from '@/data/translations';
import { GeminiHelpLink } from '@/components/GeminiHelpLink';

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { lang, setLang } = useLanguage();
  const { openVoice } = useVoiceAssistant();
  const t = UI_TEXT[lang];

  const NAV_LINKS = [
    { href: '/ai-storage-risk-checker', label: t.nav.riskChecker },
    { href: '/sell-vs-store-calculator', label: t.nav.calculator },
    { href: '/maize-storage-guide', label: t.nav.maizeGuide },
    { href: '/grain-moisture-guide', label: t.nav.moistureGuide },
    { href: '/post-harvest-loss-prevention', label: t.nav.lossPrevention },
    { href: '/about', label: t.nav.about },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-cream-200 bg-cream-50/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 text-forest-900 focus-ring rounded-lg min-w-0"
            aria-label="DanaSuraksha AI Home"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-forest-800 text-cream-50 shadow-sm">
              <Sprout className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="leading-tight truncate">
              <span className="block text-sm sm:text-base font-bold tracking-tight text-forest-950 truncate">
                DanaSuraksha <span className="text-forest-600">AI</span>
              </span>
              <span className="hidden sm:block text-[11px] font-medium text-forest-700 truncate">
                {t.brandSub}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-2.5 py-2 text-sm font-medium transition-colors focus-ring whitespace-nowrap ${
                    active
                      ? 'bg-forest-100 text-forest-900'
                      : 'text-forest-800 hover:bg-cream-100 hover:text-forest-950'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Language Switcher + Voice + Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Prominent English / हिंदी Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-xl border border-cream-300 bg-white p-0.5 shadow-xs"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`rounded-lg px-2 py-1.5 text-xs font-bold transition focus-ring ${
                  lang === 'en'
                    ? 'bg-forest-800 text-cream-50'
                    : 'text-forest-800 hover:bg-cream-100'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('hi')}
                aria-pressed={lang === 'hi'}
                className={`rounded-lg px-2 py-1.5 text-xs font-bold transition focus-ring ${
                  lang === 'hi'
                    ? 'bg-forest-800 text-cream-50'
                    : 'text-forest-800 hover:bg-cream-100'
                }`}
              >
                हिंदी
              </button>
            </div>

            {/* Connective External AI Helper Icon */}
            <GeminiHelpLink variant="icon" />

            {/* Ask DanaSuraksha Mic Button (Desktop & Tablet) */}
            <button
              type="button"
              onClick={openVoice}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-harvest-500 px-3 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-harvest-600 active:scale-[0.98] focus-ring whitespace-nowrap"
            >
              <Mic className="h-3.5 w-3.5" aria-hidden="true" />
              {t.nav.askVoice}
            </button>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center rounded-xl p-2 text-forest-900 hover:bg-cream-100 lg:hidden focus-ring"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {open && (
          <nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="border-t border-cream-200 bg-cream-50 px-4 py-3 lg:hidden animate-fade-in"
          >
            <div className="mb-2 flex items-center gap-2 text-xs text-forest-700 px-2">
              <Languages className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'hi' ? 'भाषा: हिंदी' : 'Language: English'}</span>
            </div>
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`block rounded-xl px-3.5 py-3 text-sm font-semibold ${
                        active
                          ? 'bg-forest-100 text-forest-950'
                          : 'text-forest-800 hover:bg-cream-100'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      {/* Mobile Sticky Bottom Navigation (Android-friendly thumb reach) */}
      <nav
        aria-label="Mobile quick actions"
        className="fixed bottom-0 inset-x-0 z-40 border-t border-cream-200 bg-cream-50/95 backdrop-blur-md lg:hidden"
      >
        <div className="grid grid-cols-4 gap-1 px-2 py-1.5">
          <Link
            href="/"
            className={`flex flex-col items-center justify-center rounded-xl py-1.5 text-[11px] font-semibold ${
              pathname === '/' ? 'text-forest-950 bg-forest-100' : 'text-forest-800'
            }`}
          >
            <Home className="h-4 w-4 mb-0.5" aria-hidden="true" />
            <span className="truncate max-w-full px-1">{t.nav.home}</span>
          </Link>
          <Link
            href="/ai-storage-risk-checker"
            className={`flex flex-col items-center justify-center rounded-xl py-1.5 text-[11px] font-semibold ${
              pathname === '/ai-storage-risk-checker'
                ? 'text-forest-950 bg-forest-100'
                : 'text-forest-800'
            }`}
          >
            <ShieldCheck className="h-4 w-4 mb-0.5" aria-hidden="true" />
            <span className="truncate max-w-full px-1">{t.nav.riskChecker}</span>
          </Link>
          <Link
            href="/sell-vs-store-calculator"
            className={`flex flex-col items-center justify-center rounded-xl py-1.5 text-[11px] font-semibold ${
              pathname === '/sell-vs-store-calculator'
                ? 'text-forest-950 bg-forest-100'
                : 'text-forest-800'
            }`}
          >
            <Calculator className="h-4 w-4 mb-0.5" aria-hidden="true" />
            <span className="truncate max-w-full px-1">{t.nav.calculator}</span>
          </Link>
          <button
            type="button"
            onClick={openVoice}
            className="flex flex-col items-center justify-center rounded-xl bg-harvest-500 py-1.5 text-[11px] font-bold text-white shadow-xs active:scale-95"
          >
            <Mic className="h-4 w-4 mb-0.5" aria-hidden="true" />
            <span className="truncate max-w-full px-1">
              {lang === 'hi' ? 'बोलें' : 'Ask AI'}
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}
