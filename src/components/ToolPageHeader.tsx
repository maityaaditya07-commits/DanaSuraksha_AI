'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

interface ToolPageHeaderProps {
  enTitle: string;
  hiTitle: string;
  enSubtitle: string;
  hiSubtitle: string;
  enBreadcrumb: string;
  hiBreadcrumb: string;
}

export function ToolPageHeader({
  enTitle,
  hiTitle,
  enSubtitle,
  hiSubtitle,
  enBreadcrumb,
  hiBreadcrumb,
}: ToolPageHeaderProps) {
  const { lang } = useLanguage();
  return (
    <header className="max-w-3xl space-y-3">
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-forest-700">
        <Link href="/" className="hover:underline">
          {lang === 'hi' ? 'मुख्य पृष्ठ' : 'Home'}
        </Link>{' '}
        / <span className="text-forest-950">{lang === 'hi' ? hiBreadcrumb : enBreadcrumb}</span>
      </nav>
      <h1 className="font-serif text-3xl font-semibold text-forest-950 sm:text-4xl">
        {lang === 'hi' ? hiTitle : enTitle}
      </h1>
      <p className="text-sm sm:text-base leading-relaxed text-forest-800/90">
        {lang === 'hi' ? hiSubtitle : enSubtitle}
      </p>
    </header>
  );
}
