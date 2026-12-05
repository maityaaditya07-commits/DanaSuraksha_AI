import React from 'react';
import { ShieldCheck, Info } from 'lucide-react';

interface TrustBannerProps {
  compact?: boolean;
}

export function TrustBanner({ compact = false }: TrustBannerProps) {
  return (
    <aside
      aria-label="Scientific accuracy and AI guidance disclaimer"
      className="rounded-xl border border-forest-200 bg-forest-50/80 px-4 py-3 text-sm text-forest-900"
    >
      <div className="flex items-start gap-3">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-forest-700" aria-hidden="true" />
        <div className="space-y-1">
          <p className="font-semibold text-forest-900">
            Verified Thresholds + Transparent AI Guidance
          </p>
          {!compact && (
            <p className="text-forest-800/90 leading-relaxed">
              Moisture limits on DanaSuraksha AI are grounded in standard FAO, ICAR, and FCI post-harvest
              benchmarks. AI-generated recommendations are clearly labeled as advisory suggestions—always
              confirm local procurement norms or pest treatments with your nearest{' '}
              <strong>Krishi Vigyan Kendra (KVK)</strong> or <strong>PACS</strong>.
            </p>
          )}
          {compact && (
            <p className="text-xs text-forest-800/90 flex items-center gap-1.5">
              <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Verified FAO/ICAR/FCI moisture benchmarks are shown separately from Gemini AI suggestions.
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}
