'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Sparkles,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import {
  CROPS,
  STORAGE_OPTIONS,
  type CropId,
  type StorageType,
  type RiskAssessmentResult,
} from '@/data/crops';

interface ApiResponse {
  verifiedAssessment: RiskAssessmentResult;
  aiGuidance: {
    source: 'gemini' | 'fallback_structured';
    model: string | null;
    summary: string;
    practicalSteps: string[];
    cautionNote: string;
  };
}

const BIHAR_DISTRICTS = [
  'Purnia',
  'Katihar',
  'Khagaria',
  'Begusarai',
  'Samastipur',
  'Rohtas',
  'Kaimur',
  'Nalanda',
  'Darbhanga',
  'Saharsa',
  'East Champaran',
  'Other Bihar District',
];

export function RiskCheckerClient() {
  const [crop, setCrop] = useState<CropId>('maize');
  const [moisturePercent, setMoisturePercent] = useState<number>(14.5);
  const [storageType, setStorageType] = useState<StorageType>('jute_sack');
  const [plannedMonths, setPlannedMonths] = useState<number>(4);
  const [humidMonsoonExposure, setHumidMonsoonExposure] = useState<boolean>(true);
  const [district, setDistrict] = useState<string>('Purnia');
  const [farmerNotes, setFarmerNotes] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ApiResponse | null>(null);

  const selectedCrop = CROPS[crop];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/storage-advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          crop,
          moisturePercent,
          storageType,
          plannedMonths,
          humidMonsoonExposure,
          district,
          farmerNotes,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to evaluate storage risk. Please try again.');
      }
      const data = (await res.json()) as ApiResponse;
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  }

  function getRiskBadgeStyles(level: RiskAssessmentResult['riskLevel']) {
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
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 rounded-2xl border border-cream-200 bg-white p-6 shadow-sm space-y-5"
      >
        <div>
          <h2 className="text-lg font-bold text-forest-950">Enter Your Grain &amp; Storage Details</h2>
          <p className="mt-1 text-sm text-forest-800/80">
            Select your crop, measured or estimated moisture %, and storage setup.
          </p>
        </div>

        {/* Crop selector */}
        <div>
          <label className="block text-sm font-semibold text-forest-900 mb-2">
            1. Select Crop
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(CROPS) as CropId[]).map((id) => {
              const item = CROPS[id];
              const active = crop === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCrop(id)}
                  className={`rounded-xl border px-3 py-2.5 text-left transition focus-ring ${
                    active
                      ? 'border-forest-700 bg-forest-50 text-forest-950 ring-1 ring-forest-700'
                      : 'border-cream-200 bg-cream-50/50 text-forest-800 hover:bg-cream-100'
                  }`}
                >
                  <span className="block text-sm font-semibold">{item.name.split(' ')[0]}</span>
                  <span className="block text-xs text-forest-700">{item.hindiName}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-1.5 text-xs text-forest-700">
            Safe threshold for {selectedCrop.name}: <strong>≤ {selectedCrop.safeMoistureMax}%</strong>{' '}
            (≤ {selectedCrop.longTermMoistureMax}% for long-term storage).
          </p>
        </div>

        {/* Moisture input */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="moisture-input" className="text-sm font-semibold text-forest-900">
              2. Grain Moisture Content (%)
            </label>
            <span className="rounded-md bg-forest-100 px-2 py-0.5 text-sm font-bold text-forest-900">
              {moisturePercent.toFixed(1)}%
            </span>
          </div>
          <input
            id="moisture-input"
            type="range"
            min={8}
            max={25}
            step={0.5}
            value={moisturePercent}
            onChange={(e) => setMoisturePercent(parseFloat(e.target.value))}
            className="w-full accent-forest-700 cursor-pointer"
          />
          <div className="mt-1 flex justify-between text-[11px] text-forest-700">
            <span>8% (Very Dry)</span>
            <span>12–13% (Safe Zone)</span>
            <span>25% (Fresh Harvest)</span>
          </div>
        </div>

        {/* Storage Type */}
        <div>
          <label htmlFor="storage-type" className="block text-sm font-semibold text-forest-900 mb-1.5">
            3. Storage Container / Method
          </label>
          <select
            id="storage-type"
            value={storageType}
            onChange={(e) => setStorageType(e.target.value as StorageType)}
            className="w-full rounded-xl border border-cream-300 bg-white px-3 py-2.5 text-sm text-forest-950 focus-ring"
          >
            {STORAGE_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Duration & District */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="planned-months" className="block text-sm font-semibold text-forest-900 mb-1.5">
              4. Planned Months
            </label>
            <input
              id="planned-months"
              type="number"
              min={1}
              max={12}
              value={plannedMonths}
              onChange={(e) => setPlannedMonths(Math.max(1, Math.min(12, Number(e.target.value) || 1)))}
              className="w-full rounded-xl border border-cream-300 bg-white px-3 py-2 text-sm text-forest-950 focus-ring"
            />
          </div>

          <div>
            <label htmlFor="district" className="block text-sm font-semibold text-forest-900 mb-1.5">
              5. Bihar District
            </label>
            <select
              id="district"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full rounded-xl border border-cream-300 bg-white px-3 py-2 text-sm text-forest-950 focus-ring"
            >
              {BIHAR_DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Monsoon Toggle */}
        <label className="flex items-start gap-3 rounded-xl border border-cream-200 bg-cream-50 p-3 cursor-pointer">
          <input
            type="checkbox"
            checked={humidMonsoonExposure}
            onChange={(e) => setHumidMonsoonExposure(e.target.checked)}
            className="mt-1 h-4 w-4 rounded accent-forest-700"
          />
          <span className="text-sm text-forest-900">
            <strong>Monsoon / High Humidity Exposure</strong>
            <span className="block text-xs text-forest-700">
              Check if grain will remain stored during June–September rains or in a damp room.
            </span>
          </span>
        </label>

        {/* Optional Notes */}
        <div>
          <label htmlFor="farmer-notes" className="block text-sm font-semibold text-forest-900 mb-1.5">
            6. Optional Notes (e.g., sun-drying space, observed insects)
          </label>
          <textarea
            id="farmer-notes"
            rows={2}
            value={farmerNotes}
            onChange={(e) => setFarmerNotes(e.target.value)}
            placeholder="e.g., Harvested 2 days ago, storing in ground-floor room..."
            className="w-full rounded-xl border border-cream-300 bg-white px-3 py-2 text-sm text-forest-950 focus-ring"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-forest-800 px-5 py-3 text-sm font-semibold text-cream-50 shadow-sm transition hover:bg-forest-700 disabled:opacity-60 focus-ring"
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Evaluating Storage Risk...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              Run Storage Risk Check
            </>
          )}
        </button>

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800 border border-red-200">
            {error}
          </p>
        )}
      </form>

      {/* Output Panel */}
      <div className="lg:col-span-7 space-y-6">
        {!result ? (
          <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-dashed border-cream-300 bg-cream-50/70 p-8 text-center">
            <ShieldCheck className="h-12 w-12 text-forest-600 mb-3" aria-hidden="true" />
            <h3 className="text-lg font-bold text-forest-950">
              Ready to Assess Your Grain Storage Risk
            </h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-forest-800/85">
              Fill out the form on the left and click <strong>Run Storage Risk Check</strong>. You will
              receive two clearly separated outputs:
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-forest-800 text-left">
              <li>1. <strong>Verified Threshold Assessment</strong> (FAO / ICAR / FCI benchmarks)</li>
              <li>2. <strong>AI-Generated Practical Guidance</strong> (tailored via Google Gemini)</li>
            </ul>
          </div>
        ) : (
          <>
            {/* Section 1: Verified Rule-Based Assessment */}
            <section
              aria-label="Verified Threshold Assessment"
              className="rounded-2xl border border-cream-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cream-200 pb-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-forest-700" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-wider text-forest-700">
                    Verified Benchmark Assessment
                  </span>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${getRiskBadgeStyles(
                    result.verifiedAssessment.riskLevel
                  )}`}
                >
                  {result.verifiedAssessment.riskLevel === 'LOW' ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <AlertTriangle className="h-3.5 w-3.5" />
                  )}
                  {result.verifiedAssessment.riskLevel} RISK
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-forest-950">
                {result.verifiedAssessment.headline}
              </h3>

              <div className="mt-4 space-y-2.5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-forest-700">
                  Threshold Findings
                </h4>
                <ul className="space-y-2">
                  {result.verifiedAssessment.verifiedFindings.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-forest-900"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-forest-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 rounded-xl bg-forest-50 p-4 border border-forest-100">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-forest-800">
                  Standard Recommended Actions
                </h4>
                <ul className="mt-2 space-y-1.5">
                  {result.verifiedAssessment.immediateActions.map((act, idx) => (
                    <li key={idx} className="text-sm text-forest-900 flex items-start gap-2">
                      <span className="font-bold text-forest-700">{idx + 1}.</span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-4 text-xs text-forest-700">
                {result.verifiedAssessment.safeThresholdText}
              </p>
            </section>

            {/* Section 2: AI-Generated Practical Guidance */}
            <section
              aria-label="AI Generated Guidance"
              className="rounded-2xl border border-forest-200 bg-gradient-to-br from-forest-50 to-cream-50 p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-forest-200/70 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-forest-700" aria-hidden="true" />
                  <span className="text-xs font-bold uppercase tracking-wider text-forest-800">
                    AI Practical Guidance ({result.aiGuidance.source === 'gemini' ? 'Google Gemini' : 'Structured Advisory'})
                  </span>
                </div>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-forest-800 border border-forest-200">
                  AI Suggestion — Verify Locally
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-forest-950 font-medium">
                {result.aiGuidance.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {result.aiGuidance.practicalSteps.map((step, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl bg-white/90 px-4 py-3 text-sm text-forest-900 border border-forest-100 shadow-xs"
                  >
                    <span className="font-semibold text-forest-700 mr-2">Step {idx + 1}:</span>
                    {step}
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-amber-50/90 border border-amber-200 p-3.5 text-xs text-amber-950">
                <ShieldAlert className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
                <p>
                  <strong>Safety &amp; Verification Note:</strong> {result.aiGuidance.cautionNote}
                </p>
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}
