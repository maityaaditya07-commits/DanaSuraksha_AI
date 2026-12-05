'use client';

import React from 'react';
import { ShieldCheck, Info, AlertTriangle } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { UI_TEXT } from '@/data/translations';

interface TrustBannerProps {
  compact?: boolean;
}

export function TrustBanner({ compact = false }: TrustBannerProps) {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].trust;

  return (
    <aside
      aria-label="Scientific accuracy and AI guidance disclaimer"
      className="rounded-2xl border border-forest-200 bg-forest-50/90 px-4 py-3.5 text-sm text-forest-900 space-y-2"
    >
      <div className="flex items-start gap-3">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-forest-700" aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-semibold text-forest-900">{t.title}</p>
          {!compact ? (
            <p className="text-forest-800/90 leading-relaxed">{t.body}</p>
          ) : (
            <p className="text-xs text-forest-800/90 flex items-center gap-1.5">
              <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {t.compact}
            </p>
          )}
        </div>
      </div>
      {!compact && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/90 px-3 py-2 text-xs text-amber-950">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <p>{t.contaminationWarning}</p>
        </div>
      )}
    </aside>
  );
}
