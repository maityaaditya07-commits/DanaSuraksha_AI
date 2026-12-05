'use client';

import React, { useMemo, useState } from 'react';
import { Calculator, AlertCircle, TrendingUp, Info } from 'lucide-react';
import { CROPS, type CropId } from '@/data/crops';
import { useLanguage } from '@/context/LanguageContext';

export function SellVsStoreClient() {
  const { lang } = useLanguage();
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

  const txt =
    lang === 'hi'
      ? {
          formTitle: 'कटाई और भंडारण के अनुमान भरें',
          formSub: 'अपने स्थानीय बिहार मंडी / पैक्स भाव और खर्च के अनुसार बदलाव करें।',
          crop: 'फसल',
          qty: 'मात्रा (क्विंटल)',
          harvestPrice: 'कटाई के समय भाव (₹ / क्विंटल)',
          futurePrice: 'भविष्य का अनुमानित भाव (₹ / क्विंटल)',
          months: 'भंडारण अवधि (महीने)',
          loss: 'अनुमानित वजन कमी (%)',
          bagCost: 'बोरी / गोदाम खर्च (₹ / क्विंटल)',
          dryingCost: 'सुखाने व मजदूरी (₹ / क्विंटल)',
          interest: 'मासिक ब्याज / कर्ज लागत (% प्रति माह)',
          interestNote: 'किसान क्रेडिट कार्ड (KCC) ब्याज या तुरंत नकदी की ज़रूरत को दर्शाता है।',
          summaryTitle: 'आर्थिक तुलना सारांश',
          storeBetter: `रखकर बेचने से लगभग +${formatINR(calc.netDifference)} का शुद्ध लाभ हो सकता है`,
          sellBetter: `कटाई पर तुरंत बेचना ${formatINR(Math.abs(calc.netDifference))} से बेहतर है`,
          breakEven: 'सभी खर्च और वजन कमी निकालने के बाद आवश्यक ब्रेक-ईवन भाव:',
          optionA: 'विकल्प A: कटाई पर बेचें',
          optionADesc: `${quantityQuintals} क्विंटल × ${formatINR(harvestPrice)}/क्विंटल। भंडारण नुकसान का शून्य जोखिम।`,
          optionB: `विकल्प B: ${storageMonths} माह बाद शुद्ध कमाई`,
          optionBDesc: `${expectedLossPercent}% कमी के बाद बेचने योग्य वजन: ${calc.remainingQty.toFixed(1)} क्विंटल।`,
          breakdown: 'भंडारण खर्च का विवरण',
          grossFuture: `अनुमानित कुल बिक्री (${calc.remainingQty.toFixed(1)} क्विंटल)`,
          dryingLabel: 'सुखाने और मजदूरी खर्च',
          bagLabel: 'बोरी / गोदाम खर्च',
          creditLabel: `ब्याज लागत (${storageMonths} माह)`,
          netReturn: 'शुद्ध अनुमानित आय',
          highLossTitle: 'अधिक नुकसान चेतावनी:',
          highLossBody: `${expectedLossPercent}% वजन या गुणवत्ता नुकसान आपकी कमाई को काफी कम कर देता है। सुरक्षित नमी (≤ ${CROPS[crop].safeMoistureMax}%) और हर्मेटिक बोरी से नुकसान घटाया जा सकता है।`,
          disclaimer:
            'अस्वीकरण: भविष्य के मंडी भाव निश्चित नहीं होते। यह कैलकुलेटर केवल शिक्षा और योजना बनाने के लिए है, किसी भाव की गारंटी नहीं देता।',
        }
      : {
          formTitle: 'Harvest & Storage Assumptions',
          formSub: 'Adjust values to match your local Bihar mandi / PACS rates and storage costs.',
          crop: 'Crop',
          qty: 'Quantity (Quintals)',
          harvestPrice: 'Harvest Price (₹ / Quintal)',
          futurePrice: 'Expected Future Price (₹ / Quintal)',
          months: 'Planned Storage (Months)',
          loss: 'Est. Storage Weight Loss (%)',
          bagCost: 'Bags / Godown Cost (₹ / Quintal)',
          dryingCost: 'Drying & Handling (₹ / Quintal)',
          interest: 'Monthly Credit / Opportunity Cost (% per month)',
          interestNote: 'Accounts for interest on KCC / crop loans or immediate cash needs at harvest.',
          summaryTitle: 'Financial Comparison Summary',
          storeBetter: `Storing may yield +${formatINR(calc.netDifference)} net gain`,
          sellBetter: `Selling at harvest is better by ${formatINR(Math.abs(calc.netDifference))}`,
          breakEven: 'Break-even future price needed to cover drying, bags, weight loss, and credit cost:',
          optionA: 'Option A: Sell at Harvest',
          optionADesc: `Immediate cash for ${quantityQuintals} quintals at ${formatINR(harvestPrice)}/qtl. Zero storage spoilage risk.`,
          optionB: `Option B: Net After Storing ${storageMonths} Mo`,
          optionBDesc: `Sellable weight after ${expectedLossPercent}% loss: ${calc.remainingQty.toFixed(1)} qtl.`,
          breakdown: 'Cost Breakdown for Storing',
          grossFuture: `Gross Future Sale (${calc.remainingQty.toFixed(1)} qtl)`,
          dryingLabel: 'Drying & Handling',
          bagLabel: 'Bags / Storage Infrastructure',
          creditLabel: `Credit / Opportunity Cost (${storageMonths} mo)`,
          netReturn: 'Net Estimated Return',
          highLossTitle: 'High Loss Warning:',
          highLossBody: `A ${expectedLossPercent}% storage loss significantly erodes your margin. Reducing moisture to ≤ ${CROPS[crop].safeMoistureMax}% and using hermetic bags can help minimize losses.`,
          disclaimer:
            'Disclaimer: Future mandi prices are uncertain and depend on market arrivals and quality grade. This calculator is an educational planning aid, not a price guarantee.',
        };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Inputs */}
      <div className="lg:col-span-6 rounded-3xl border border-cream-200 bg-white p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-2.5 border-b border-cream-200 pb-4">
          <Calculator className="h-5 w-5 text-forest-700 shrink-0" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-bold text-forest-950">{txt.formTitle}</h2>
            <p className="text-xs text-forest-700">{txt.formSub}</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="calc-crop" className="block text-sm font-semibold text-forest-900 mb-1">
              {txt.crop}
            </label>
            <select
              id="calc-crop"
              value={crop}
              onChange={(e) => setCrop(e.target.value as CropId)}
              className="w-full rounded-xl border border-cream-300 bg-white px-3 py-2.5 text-sm text-forest-950 focus-ring"
            >
              {(Object.keys(CROPS) as CropId[]).map((id) => (
                <option key={id} value={id}>
                  {lang === 'hi' ? CROPS[id].hindiName : CROPS[id].name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="calc-qty" className="block text-sm font-semibold text-forest-900 mb-1">
              {txt.qty}
            </label>
            <input
              id="calc-qty"
              type="number"
              min={1}
              max={5000}
              value={quantityQuintals}
              onChange={(e) => setQuantityQuintals(Math.max(1, Number(e.target.value) || 1))}
              className="w-full rounded-xl border border-cream-300 px-3 py-2.5 text-sm focus-ring"
            />
          </div>

          <div>
            <label htmlFor="calc-harvest-price" className="block text-sm font-semibold text-forest-900 mb-1">
              {txt.harvestPrice}
            </label>
            <input
              id="calc-harvest-price"
              type="number"
              min={500}
              step={50}
              value={harvestPrice}
              onChange={(e) => setHarvestPrice(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-xl border border-cream-300 px-3 py-2.5 text-sm focus-ring"
            />
          </div>

          <div>
            <label htmlFor="calc-future-price" className="block text-sm font-semibold text-forest-900 mb-1">
              {txt.futurePrice}
            </label>
            <input
              id="calc-future-price"
              type="number"
              min={500}
              step={50}
              value={expectedFuturePrice}
              onChange={(e) => setExpectedFuturePrice(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-xl border border-cream-300 px-3 py-2.5 text-sm focus-ring"
            />
          </div>

          <div>
            <label htmlFor="calc-months" className="block text-sm font-semibold text-forest-900 mb-1">
              {txt.months}
            </label>
            <input
              id="calc-months"
              type="number"
              min={1}
              max={12}
              value={storageMonths}
              onChange={(e) => setStorageMonths(Math.max(1, Math.min(12, Number(e.target.value) || 1)))}
              className="w-full rounded-xl border border-cream-300 px-3 py-2.5 text-sm focus-ring"
            />
          </div>

          <div>
            <label htmlFor="calc-loss" className="block text-sm font-semibold text-forest-900 mb-1">
              {txt.loss}
            </label>
            <input
              id="calc-loss"
              type="number"
              min={0}
              max={30}
              step={0.5}
              value={expectedLossPercent}
              onChange={(e) => setExpectedLossPercent(Math.max(0, Math.min(30, Number(e.target.value) || 0)))}
              className="w-full rounded-xl border border-cream-300 px-3 py-2.5 text-sm focus-ring"
            />
          </div>

          <div>
            <label htmlFor="calc-storage-cost" className="block text-sm font-semibold text-forest-900 mb-1">
              {txt.bagCost}
            </label>
            <input
              id="calc-storage-cost"
              type="number"
              min={0}
              step={10}
              value={bagAndStorageCostPerQuintal}
              onChange={(e) => setBagAndStorageCostPerQuintal(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-xl border border-cream-300 px-3 py-2.5 text-sm focus-ring"
            />
          </div>

          <div>
            <label htmlFor="calc-drying-cost" className="block text-sm font-semibold text-forest-900 mb-1">
              {txt.dryingCost}
            </label>
            <input
              id="calc-drying-cost"
              type="number"
              min={0}
              step={10}
              value={dryingCostPerQuintal}
              onChange={(e) => setDryingCostPerQuintal(Math.max(0, Number(e.target.value) || 0))}
              className="w-full rounded-xl border border-cream-300 px-3 py-2.5 text-sm focus-ring"
            />
          </div>
        </div>

        <div>
          <label htmlFor="calc-interest" className="block text-sm font-semibold text-forest-900 mb-1">
            {txt.interest}
          </label>
          <input
            id="calc-interest"
            type="number"
            min={0}
            max={5}
            step={0.25}
            value={monthlyInterestPercent}
            onChange={(e) => setMonthlyInterestPercent(Math.max(0, Number(e.target.value) || 0))}
            className="w-full rounded-xl border border-cream-300 px-3 py-2.5 text-sm focus-ring"
          />
          <p className="mt-1 text-xs text-forest-700">{txt.interestNote}</p>
        </div>
      </div>

      {/* Results */}
      <div className="lg:col-span-6 space-y-5">
        <div
          className={`rounded-3xl border p-6 shadow-sm transition-colors duration-300 ${
            isStoreBetter
              ? 'border-forest-300 bg-forest-50'
              : 'border-amber-300 bg-amber-50/80'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest-800">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
            {txt.summaryTitle}
          </div>
          <h3 className="mt-2 text-2xl font-bold text-forest-950 transition-all">
            {isStoreBetter ? txt.storeBetter : txt.sellBetter}
          </h3>
          <p className="mt-2 text-sm text-forest-800">
            {txt.breakEven}{' '}
            <strong className="text-forest-950">
              {formatINR(calc.breakEvenPrice)} / {lang === 'hi' ? 'क्विंटल' : 'quintal'}
            </strong>
            .
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-cream-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-forest-700">
              {txt.optionA}
            </p>
            <p className="mt-2 text-2xl font-bold text-forest-950">
              {formatINR(calc.immediateRevenue)}
            </p>
            <p className="mt-1 text-xs text-forest-700">{txt.optionADesc}</p>
          </div>

          <div className="rounded-2xl border border-cream-200 bg-white p-5 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-forest-700">
              {txt.optionB}
            </p>
            <p className="mt-2 text-2xl font-bold text-forest-950">
              {formatINR(calc.netFutureRevenue)}
            </p>
            <p className="mt-1 text-xs text-forest-700">{txt.optionBDesc}</p>
          </div>
        </div>

        <div className="rounded-2xl border border-cream-200 bg-white p-5 shadow-xs space-y-2.5 text-sm">
          <h4 className="font-bold text-forest-950">{txt.breakdown}</h4>
          <div className="flex justify-between text-forest-800">
            <span>{txt.grossFuture}</span>
            <span className="font-semibold">{formatINR(calc.grossFutureRevenue)}</span>
          </div>
          <div className="flex justify-between text-forest-800">
            <span>{txt.dryingLabel}</span>
            <span>− {formatINR(calc.totalDryingCost)}</span>
          </div>
          <div className="flex justify-between text-forest-800">
            <span>{txt.bagLabel}</span>
            <span>− {formatINR(calc.totalStorageCost)}</span>
          </div>
          <div className="flex justify-between text-forest-800">
            <span>{txt.creditLabel}</span>
            <span>− {formatINR(calc.opportunityInterestCost)}</span>
          </div>
          <div className="border-t border-cream-200 pt-2 flex justify-between font-bold text-forest-950">
            <span>{txt.netReturn}</span>
            <span>{formatINR(calc.netFutureRevenue)}</span>
          </div>
        </div>

        {expectedLossPercent >= 5 && (
          <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-900">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
            <p>
              <strong>{txt.highLossTitle}</strong> {txt.highLossBody}
            </p>
          </div>
        )}

        <div className="flex items-start gap-2.5 rounded-xl border border-cream-200 bg-cream-50 p-4 text-xs text-forest-800">
          <Info className="h-4 w-4 shrink-0 text-forest-700 mt-0.5" aria-hidden="true" />
          <p>{txt.disclaimer}</p>
        </div>
      </div>
    </div>
  );
}
