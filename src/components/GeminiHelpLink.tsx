'use client';

import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export const GEMINI_EXTERNAL_URL = 'https://gemini.google.com/app';

export function GeminiSparkleIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient
          id="ds-gemini-grad"
          x1="2"
          y1="2"
          x2="22"
          y2="22"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1A73E8" />
          <stop offset="50%" stopColor="#8E63F0" />
          <stop offset="100%" stopColor="#2D6A4F" />
        </linearGradient>
      </defs>
      <path
        d="M12 2C12.4 7.3 16.7 11.6 22 12C16.7 12.4 12.4 16.7 12 22C11.6 16.7 7.3 12.4 2 12C7.3 11.6 11.6 7.3 12 2Z"
        fill="url(#ds-gemini-grad)"
      />
    </svg>
  );
}

interface GeminiHelpLinkProps {
  variant?: 'icon' | 'pill' | 'banner';
}

export function GeminiHelpLink({ variant = 'icon' }: GeminiHelpLinkProps) {
  const { lang } = useLanguage();
  const hi = lang === 'hi';

  const title = hi
    ? 'कुछ समझ न आए तो Gemini पर पूछें'
    : 'Unable to understand something? Open Gemini';

  if (variant === 'icon') {
    return (
      <a
        href={GEMINI_EXTERNAL_URL}
        target="_blank"
        rel="noopener noreferrer"
        title={title}
        aria-label={title}
        className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-cream-300 bg-white shadow-xs transition hover:border-forest-500 hover:bg-forest-50 active:scale-95 focus-ring"
      >
        <GeminiSparkleIcon className="h-5 w-5" />
      </a>
    );
  }

  if (variant === 'pill') {
    return (
      <a
        href={GEMINI_EXTERNAL_URL}
        target="_blank"
        rel="noopener noreferrer"
        title={title}
        className="inline-flex items-center gap-1.5 rounded-xl border border-cream-300 bg-white px-3 py-1.5 text-xs font-semibold text-forest-900 shadow-xs transition hover:border-forest-500 hover:bg-forest-50 focus-ring"
      >
        <GeminiSparkleIcon className="h-4 w-4 shrink-0" />
        <span>{hi ? 'Gemini पर पूछें' : 'Ask on Gemini'}</span>
        <ExternalLink className="h-3 w-3 text-forest-600" aria-hidden="true" />
      </a>
    );
  }

  return (
    <a
      href={GEMINI_EXTERNAL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between gap-3 rounded-2xl border border-cream-300 bg-white px-4 py-3.5 text-sm text-forest-900 shadow-xs transition hover:border-forest-500 hover:bg-forest-50/60 focus-ring"
    >
      <div className="flex items-center gap-3 min-w-0">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cream-100 border border-cream-200">
          <GeminiSparkleIcon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="font-semibold text-forest-950">
            {hi ? 'कुछ समझ में नहीं आ रहा है?' : 'Unable to understand something here?'}
          </p>
          <p className="text-xs text-forest-700 truncate">
            {hi
              ? 'सरल भाषा में पूछने के लिए Gemini खोलें'
              : 'Click this Gemini icon to get help in a new tab'}
          </p>
        </div>
      </div>
      <ExternalLink
        className="h-4 w-4 shrink-0 text-forest-600 transition-transform group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
