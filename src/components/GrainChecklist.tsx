'use client';

import React, { useEffect, useState } from 'react';
import { CheckSquare, Square, RotateCcw, ClipboardCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { UI_TEXT } from '@/data/translations';

const CHECKLIST_STORAGE_KEY = 'danasuraksha_checklist_v1';

export function GrainChecklist() {
  const { lang } = useLanguage();
  const t = UI_TEXT[lang].checklist;
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setCheckedIds(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const resetChecklist = () => {
    setCheckedIds([]);
    try {
      window.localStorage.removeItem(CHECKLIST_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const completedCount = checkedIds.length;
  const totalCount = t.items.length;
  const percent = Math.round((completedCount / totalCount) * 100);

  return (
    <section aria-labelledby="checklist-heading" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-cream-200 bg-white p-5 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-cream-200 pb-5">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest-800">
              <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {t.badge}
            </span>
            <h2
              id="checklist-heading"
              className="mt-2.5 font-serif text-2xl sm:text-3xl font-semibold text-forest-950"
            >
              {t.heading}
            </h2>
            <p className="mt-1.5 text-sm text-forest-800/85">{t.subheading}</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-forest-50 px-3.5 py-2 text-right border border-forest-100">
              <span className="block text-sm font-bold text-forest-950">
                {completedCount} / {totalCount} {t.completedLabel}
              </span>
              <div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-forest-200">
                <div
                  className="h-full rounded-full bg-forest-700 transition-all duration-300"
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>

            {completedCount > 0 && (
              <button
                type="button"
                onClick={resetChecklist}
                className="inline-flex items-center gap-1.5 rounded-xl border border-cream-300 bg-cream-50 px-3 py-2 text-xs font-semibold text-forest-800 hover:bg-cream-200 focus-ring"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{t.resetBtn}</span>
              </button>
            )}
          </div>
        </div>

        <ul className="mt-6 grid gap-3.5 md:grid-cols-2">
          {t.items.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-pressed={isChecked}
                  className={`w-full h-full text-left rounded-2xl border p-4 transition flex items-start gap-3 focus-ring ${
                    isChecked
                      ? 'border-forest-400 bg-forest-50/70'
                      : 'border-cream-200 bg-cream-50/40 hover:border-forest-300 hover:bg-white'
                  }`}
                >
                  {isChecked ? (
                    <CheckSquare
                      className="mt-0.5 h-5 w-5 shrink-0 text-forest-700"
                      aria-hidden="true"
                    />
                  ) : (
                    <Square
                      className="mt-0.5 h-5 w-5 shrink-0 text-forest-500"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <span
                      className={`block text-sm font-bold ${
                        isChecked ? 'text-forest-900 line-through decoration-forest-600/60' : 'text-forest-950'
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-forest-800/85">
                      <strong className="text-forest-900">{t.whyMatters}</strong> {item.why}
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
