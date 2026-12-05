'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Sprout } from 'lucide-react';

const NAV_LINKS = [
  { href: '/ai-storage-risk-checker', label: 'AI Risk Checker' },
  { href: '/sell-vs-store-calculator', label: 'Sell vs Store' },
  { href: '/maize-storage-guide', label: 'Maize Guide' },
  { href: '/grain-moisture-guide', label: 'Moisture Guide' },
  { href: '/post-harvest-loss-prevention', label: 'Loss Prevention' },
  { href: '/about', label: 'About' },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-cream-200 bg-cream-50/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2.5 text-forest-900 focus-ring rounded-lg"
          aria-label="DanaSuraksha AI Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-forest-800 text-cream-50 shadow-sm">
            <Sprout className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-forest-950">
              DanaSuraksha <span className="text-forest-600">AI</span>
            </span>
            <span className="block text-[11px] font-medium text-forest-700">
              Bihar Post-Harvest Advisory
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
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-ring ${
                  active
                    ? 'bg-forest-100 text-forest-900'
                    : 'text-forest-800 hover:bg-cream-100 hover:text-forest-950'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/ai-storage-risk-checker"
            className="ml-2 rounded-lg bg-forest-800 px-4 py-2 text-sm font-semibold text-cream-50 shadow-sm transition hover:bg-forest-700 focus-ring"
          >
            Check Grain Risk
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-lg p-2 text-forest-900 hover:bg-cream-100 lg:hidden focus-ring"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="border-t border-cream-200 bg-cream-50 px-4 py-3 lg:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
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
  );
}
