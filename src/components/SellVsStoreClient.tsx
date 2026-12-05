'use client';

import React, { useMemo, useState } from 'react';
import { Calculator, AlertCircle, TrendingUp, Info } from 'lucide-react';
import { CROPS, type CropId } from '@/data/crops';

export function SellVsStoreClient() {
  const [crop, setCrop] = useState<CropId>('maize');
  const [quantityQuintals, setQuantityQuintals] = useState<number>(40);
  const [harvestPrice, setHarvestPrice] = useState<number>(1950);
  const [expectedFuturePrice, setExpectedFuturePrice] = useState<number>(2350);
  const [storageMonths, setStorageMonths] = useState<number>(4);
  const [bagAndStorageCostPerQuintal, setBagAndStorageCostPerQuintal] = useState<number>(85);
  const [dryingCostPerQuintal, setDryingCostPerQuintal] = useState<number>(30);
  const [expectedLossPercent, setExpectedLossPercent] = useState<number>(2.0);
  const [monthlyInterestPercent, setMonthlyInterestPercent] = useState<number>(1.0);

  const calc = useMemo(() => {
    const qty = Math.max(1, quantityQuintals);
    const immediateRevenue = qty * harvestPrice;

    const remainingQty = qty * (1 - Math.min(30, Math.max(0, expectedLossPercent)) / 100);
    const grossFutureRevenue = remainingQty * expectedFuturePrice;

    const totalDryingCost = qty * dryingCostPerQuintal;
    const totalStorageCost = qty * bagAndStorageCostPerQuintal;
    const opportunityInterestCost =
      immediateRevenue * (monthlyInterestPercent / 100) * storageMonths;

    const totalAddedCost = totalDryingCost + totalStorageCost + opportunityInterestCost;
    const netFutureRevenue = grossFutureRevenue - totalAddedCost;
    const netDifference = netFutureRevenue - immediateRevenue;

    const breakEvenPrice =
      remainingQty > 0 ? (immediateRevenue + totalAddedCost) / remainingQty : 0;

    return {
      immediateRevenue,
      remainingQty,
      grossFutureRevenue,
      totalDryingCost,
      totalStorageCost,
      opportunityInterestCost,
      totalAddedCost,
      netFutureRevenue,
      netDifference,
      breakEvenPrice,
    };
  }, [
    quantityQuintals,
    harvestPrice,
    expectedFuturePrice,
    storageMonths,
    bagAndStorageCostPerQuintal,
    dryingCostPerQuintal,
    expectedLossPercent,
    monthlyInterestPercent,
  ]);

  const formatINR = (val: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);

  const isStoreBetter = calc.netDifference > 0;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Inputs */}
      <div className="lg:col-span-6 rounded-2xl border border-cream-200 bg-white p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-2.5 border-b border-cream-200 pb-4">
          <Calculator className="h-5 w-5 text-forest-700" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-bold text-forest-950">Harvest &amp; Storage Assumptions</h2>
            <p className="text-xs text-forest-700">
              Adjust values to match your local Bihar mandi / PACS rates and storage costs.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="calc-crop" className="block text-sm font-semibold text-forest-900 mb-1">
              Crop
            </label>
            <select
              id="calc-crop"
              value={crop}
              onChange={(e) => setCrop(e.target.value as CropId)}
              className="w-full rounded-xl border border-cream-300 bg-white px-3 py-2 text-sm text-forest-950 focus-ring"
            >
              {(Object.keys(CROPS) as CropId[]).map((id) => (
                <option key={id} value={id}>
                  {CROPS[id].name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="calc-qty" className="block text-sm font-semibold text-forest-900 mb-1">
              Quantity (Quintals)
            </label>
            <input
              id="calc-qty"
              type="number"
              min={1}
              max={5000}
              value={quantityQuintals}
              onChange={(e) => setQuantityQuintals(Math.max(1, Number(e.target.value) || 1))}
              className="w-full rounded-xl border border-cream-300 px-3 py-2 text-sm focus-ring"
            />
          </div>

          <div>
            <label htmlFor="calc-harvest-price" className="block text-sm font-semibold text-forest-900 mb-1">
              Harvest Price (₹ / Quintal)
            </label>
            <input
              id="calc-harvest-price"
              type="number"
              min={500}
              step={50}
              value={harvestPrice}
              onChange={(e) => setHarvestPrice(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-xl border border-cream-300 px-3 py-2 text-sm focus-ring"
            />
          </div>

          <div>
            <label htmlFor="calc-future-price" className="block text-sm font-semibold text-forest-900 mb-1">
              Expected Future Price (₹ / Quintal)
            </label>
            <input
              id="calc-future-price"
              type="number"
              min={500}
              step={50}
              value={expectedFuturePrice}
              onChange={(e) => setExpectedFuturePrice(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-xl border border-cream-300 px-3 py-2 text-sm focus-ring"
            />
          </div>

          <div>
            <label htmlFor="calc-months" className="block text-sm font-semibold text-forest-900 mb-1">
              Planned Storage (Months)
            </label>
            <input
              id="calc-months"
              type="number"
              min={1}
              max={12}
              value={storageMonths}
              onChange={(e) => setStorageMonths(Math.max(1, Math.min(12, Number(e.target.value) || 1)))}
              className="w-full rounded-xl border border-cream-300 px-3 py-2 text-sm focus-ring"
            />
          </div>

          <div>
            <label htmlFor="calc-loss" className="block text-sm font-semibold text-forest-900 mb-1">
              Est. Storage Weight Loss (%)
            </label>
            <input
              id="calc-loss"
              type="number"
              min={0}
              max={30}
              step={0.5}
              value={expectedLossPercent}
              onChange={(e) => setExpectedLossPercent(Math.max(0, Math.min(30, Number(e.target.value) || 0)))}
              className="w-full rounded-xl border border-cream-300 px-3 py-2 text-sm focus-ring"
            />
          </div>

          <div>
            <label htmlFor="calc-storage-cost" className="block text-sm font-semibold text-forest-900 mb-1">
              Bags / Godown Cost (₹ / Quintal)
            </label>
            <input
              id="calc-storage-cost"
              type="number"
              min={0}
              step={10}
              value={bagAndStorageCostPerQuintal}
              onChange={(e) => setBagAndStorageCostPerQuintal(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-xl border border-cream-300 px-3 py-2 text-sm focus-ring"
            />
          </div>

          <div>
            <label htmlFor="calc-drying-cost" className="block text-sm font-semibold text-forest-900 mb-1">
              Drying &amp; Handling (₹ / Quintal)
            </label>
            <input
              id="calc-drying-cost"
              type="number"
              min={0}
              step={10}
              value={dryingCostPerQuintal}
              onChange={(e) => setDryingCostPerQuintal(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-xl border border-cream-300 px-3 py-2 text-sm focus-ring"
            />
          </div>
        </div>

        <div>
          <label htmlFor="calc-interest" className="block text-sm font-semibold text-forest-900 mb-1">
            Monthly Credit / Opportunity Cost (% per month)
          </label>
          <input
            id="calc-interest"
            type="number"
            min={0}
            max={5}
            step={0.25}
            value={monthlyInterestPercent}
            onChange={(e) => setMonthlyInterestPercent(Math.max(0, Number(e.target.value) || 0))}
            className="w-full rounded-xl border border-cream-300 px-3 py-2 text-sm focus-ring"
          />
          <p className="mt-1 text-xs text-forest-700">
            Accounts for interest on KCC / crop loans or cash needed immediately at harvest.
          </p>
        </div>
      </div>

      {/* Results */}
      <div className="lg:col-span-6 space-y-5">
        <div
          className={`rounded-2xl border p-6 shadow-sm ${
            isStoreBetter
              ? 'border-forest-300 bg-forest-50'
              : 'border-amber-300 bg-amber-50/80'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest-800">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
            Financial Comparison Summary
          </div>
          <h3 className="mt-2 text-2xl font-bold text-forest-950">
            {isStoreBetter
              ? `Storing may yield +${formatINR(calc.netDifference)} net gain`
              : `Selling at harvest is better by ${formatINR(Math.abs(calc.netDifference))}`}
          </h3>
          <p className="mt-2 text-sm text-forest-800">
            Break-even future price needed to cover drying, bags, weight loss, and credit cost:{' '}
            <strong className="text-forest-950">{formatINR(calc.breakEvenPrice)} / quintal</strong>.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-cream-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-forest-700">
              Option A: Sell at Harvest
            </p>
            <p className="mt-2 text-2xl font-bold text-forest-950">
              {formatINR(calc.immediateRevenue)}
            </p>
            <p className="mt-1 text-xs text-forest-700">
              Immediate cash for {quantityQuintals} quintals at {formatINR(harvestPrice)}/qtl. Zero
              storage spoilage risk.
            </p>
          </div>

          <div className="rounded-2xl border border-cream-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-forest-700">
              Option B: Net After Storing {storageMonths} Mo
            </p>
            <p className="mt-2 text-2xl font-bold text-forest-950">
              {formatINR(calc.netFutureRevenue)}
            </p>
            <p className="mt-1 text-xs text-forest-700">
              Sellable weight after {expectedLossPercent}% loss: {calc.remainingQty.toFixed(1)} qtl.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-cream-200 bg-white p-5 shadow-xs space-y-2.5 text-sm">
          <h4 className="font-bold text-forest-950">Cost Breakdown for Storing</h4>
          <div className="flex justify-between text-forest-800">
            <span>Gross Future Sale ({calc.remainingQty.toFixed(1)} qtl)</span>
            <span className="font-semibold">{formatINR(calc.grossFutureRevenue)}</span>
          </div>
          <div className="flex justify-between text-forest-800">
            <span>Drying &amp; Handling</span>
            <span>− {formatINR(calc.totalDryingCost)}</span>
          </div>
          <div className="flex justify-between text-forest-800">
            <span>Bags / Storage Infrastructure</span>
            <span>− {formatINR(calc.totalStorageCost)}</span>
          </div>
          <div className="flex justify-between text-forest-800">
            <span>Credit / Opportunity Cost ({storageMonths} mo)</span>
            <span>− {formatINR(calc.opportunityInterestCost)}</span>
          </div>
          <div className="border-t border-cream-200 pt-2 flex justify-between font-bold text-forest-950">
            <span>Net Estimated Return</span>
            <span>{formatINR(calc.netFutureRevenue)}</span>
          </div>
        </div>

        {expectedLossPercent >= 5 && (
          <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-900">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
            <p>
              <strong>High Loss Warning:</strong> A {expectedLossPercent}% storage loss significantly
              erodes your margin. Reducing moisture to ≤ {CROPS[crop].safeMoistureMax}% and using
              hermetic bags can help minimize physical and quality losses.
            </p>
          </div>
        )}

        <div className="flex items-start gap-2.5 rounded-xl border border-cream-200 bg-cream-50 p-4 text-xs text-forest-800">
          <Info className="h-4 w-4 shrink-0 text-forest-700 mt-0.5" aria-hidden="true" />
          <p>
            Disclaimer: Future mandi prices are uncertain and depend on market arrivals, quality
            grade, and MSP procurement. This calculator is an educational planning aid, not a price
            guarantee.
          </p>
        </div>
      </div>
    </div>
  );
}
