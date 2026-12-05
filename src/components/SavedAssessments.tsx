'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { History, Trash2, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { UI_TEXT } from '@/data/translations';
import { CROPS, type CropId, type RiskLevel } from '@/data/crops';

export const ASSESSMENTS_STORAGE_KEY = 'danasuraksha_assessments_v1';

export interface SavedAssessmentRecord {
  id: string;
  createdAt: string;
  crop: CropId;
  moisturePercent: number;
  plannedMonths: number;
  district: string;
  riskLevel: RiskLevel;
  headline: string;
}

export function saveAssessmentRecord(record: SavedAssessmentRecord) {
  try {
    const raw = window.localStorage.getItem(ASSESSMENTS_STORAGE_KEY);
    const existing: SavedAssessmentRecord[] = raw ? JSON.parse(raw) : [];
    const updated = [record, ...existing].slice(0, 6);
    window.localStorage.setItem(ASSESSMENTS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage errors
  }
}

export function SavedAssessments() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].saved;
  const [items, setItems] = useState<SavedAssessmentRecord[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(ASSESSMENTS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
    } catch {
      // Ignore
    }
  }, []);

  const clearHistory = () => {
    setItems([]);
    try {
      window.localStorage.removeItem(ASSESSMENTS_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const getBadgeStyle = (level: RiskLevel) => {
    switch (level) {
      case 'LOW':
        return 'bg-forest-100 text-forest-900 border-forest-300';
      case 'MODERATE':
        return 'bg-harvest-100 text-harvest-600 border-amber-300';
      case 'HIGH':
        return 'bg-orange-100 text-orange-900 border-orange-300';
      case 'CRITICAL':
        return 'bg-red-100 text-red-900 border-red-300';
    }
  };

  return (
    <section aria-labelledby="saved-assessments-heading" className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-cream-200 bg-cream-100/70 p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="saved-assessments-heading"
              className="flex items-center gap-2 font-serif text-2xl font-semibold text-forest-950"
            >
              <History className="h-5 w-5 text-forest-700" aria-hidden="true" />
              {t.heading}
            </h2>
            <p className="mt-1 text-sm text-forest-800/85">{t.subheading}</p>
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearHistory}
                className="inline-flex items-center gap-1.5 rounded-xl border border-cream-300 bg-white px-3 py-2 text-xs font-semibold text-forest-800 hover:bg-cream-200 focus-ring"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                {t.clearAll}
              </button>
            )}
            <Link
              href="/ai-storage-risk-checker"
              className="inline-flex items-center gap-1.5 rounded-xl bg-forest-800 px-3.5 py-2 text-xs font-semibold text-cream-50 hover:bg-forest-700 focus-ring"
            >
              {t.openChecker}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {items.length === 0 ? (
          <p className="mt-5 rounded-2xl border border-dashed border-cream-300 bg-white/80 p-5 text-sm text-forest-800">
            {t.empty}
          </p>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => {
              const cropInfo = CROPS[item.crop] || CROPS.maize;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-cream-200 bg-white p-4 shadow-xs space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-forest-950">
                      {lang === 'hi' ? cropInfo.hindiName : cropInfo.name}
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${getBadgeStyle(
                        item.riskLevel
                      )}`}
                    >
                      {item.riskLevel}
                    </span>
                  </div>
                  <p className="text-xs text-forest-700">
                    {t.moistureLabel}: <strong>{item.moisturePercent.toFixed(1)}%</strong> ·{' '}
                    {t.durationLabel}: <strong>{item.plannedMonths} mo</strong> · {item.district}
                  </p>
                  <p className="text-xs text-forest-900 line-clamp-2">{item.headline}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
