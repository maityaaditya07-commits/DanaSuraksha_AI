import test from 'node:test';
import assert from 'node:assert/strict';
import { CROPS, evaluateStorageRisk } from '../src/data/crops.ts';
import { calculateSellVsStore } from '../src/lib/calculator.ts';
import { buildPageMetadata } from '../src/lib/seo.ts';

test('CROPS benchmarks match standard FAO/ICAR/FCI safe limits', () => {
  assert.equal(CROPS.maize.safeMoistureMax, 13.0);
  assert.equal(CROPS.maize.longTermMoistureMax, 12.0);
  assert.equal(CROPS.wheat.safeMoistureMax, 12.0);
  assert.equal(CROPS.rice.safeMoistureMax, 13.5);
});

test('evaluateStorageRisk flags CRITICAL risk for damp maize in jute sack during monsoon', () => {
  const res = evaluateStorageRisk({
    crop: 'maize',
    moisturePercent: 15.5,
    storageType: 'jute_sack',
    plannedMonths: 4,
    humidMonsoonExposure: true,
    district: 'Purnia',
  });
  assert.equal(res.riskLevel, 'CRITICAL');
  assert.ok(res.verifiedFindings.length >= 2);
  assert.ok(res.immediateActions.some((a) => a.includes('13%')));
});

test('evaluateStorageRisk returns LOW risk for well-dried maize in hermetic bag', () => {
  const res = evaluateStorageRisk({
    crop: 'maize',
    moisturePercent: 11.5,
    storageType: 'hermetic_bag',
    plannedMonths: 6,
    humidMonsoonExposure: true,
    district: 'Katihar',
  });
  assert.equal(res.riskLevel, 'LOW');
});

test('evaluateStorageRisk warns against sealing damp grain in hermetic bag', () => {
  const res = evaluateStorageRisk({
    crop: 'wheat',
    moisturePercent: 13.2,
    storageType: 'hermetic_bag',
    plannedMonths: 3,
    humidMonsoonExposure: false,
  });
  assert.ok(
    res.verifiedFindings.some((f) => f.includes('Sealing damp grain')),
    'Should warn against sealing damp grain in airtight bag'
  );
});

test('calculateSellVsStore computes net gain, costs, and exact break-even price', () => {
  const res = calculateSellVsStore({
    quantityQuintals: 40,
    harvestPrice: 1950,
    expectedFuturePrice: 2350,
    storageMonths: 4,
    bagAndStorageCostPerQuintal: 85,
    dryingCostPerQuintal: 30,
    expectedLossPercent: 2,
    monthlyInterestPercent: 1,
  });

  assert.equal(res.immediateRevenue, 78000);
  assert.equal(res.remainingQty, 39.2);
  assert.equal(res.totalDryingCost, 1200);
  assert.equal(res.totalStorageCost, 3400);
  assert.equal(res.opportunityInterestCost, 3120);
  assert.equal(res.netFutureRevenue, 84400);
  assert.equal(res.netDifference, 6400);

  // Verify break-even price yields ~0 netDifference
  const atBreakEven = calculateSellVsStore({
    quantityQuintals: 40,
    harvestPrice: 1950,
    expectedFuturePrice: res.breakEvenPrice,
    storageMonths: 4,
    bagAndStorageCostPerQuintal: 85,
    dryingCostPerQuintal: 30,
    expectedLossPercent: 2,
    monthlyInterestPercent: 1,
  });
  assert.ok(Math.abs(atBreakEven.netDifference) < 1e-6);
});

test('buildPageMetadata avoids duplicate title suffix and sets canonical URLs', () => {
  const homeMeta = buildPageMetadata({
    title: 'Home Tagline',
    description: 'Home desc',
    path: '/',
  });
  assert.deepEqual(homeMeta.title, { absolute: 'DanaSuraksha AI — Home Tagline' });
  assert.equal(homeMeta.alternates?.canonical, 'https://danasuraksha.ai');

  const subMeta = buildPageMetadata({
    title: 'Maize Guide',
    description: 'Maize desc',
    path: '/maize-storage-guide',
  });
  assert.equal(subMeta.title, 'Maize Guide');
  assert.equal(subMeta.alternates?.canonical, 'https://danasuraksha.ai/maize-storage-guide');
});
