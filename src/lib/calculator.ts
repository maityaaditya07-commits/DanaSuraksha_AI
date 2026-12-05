export interface SellVsStoreInput {
  quantityQuintals: number;
  harvestPrice: number;
  expectedFuturePrice: number;
  storageMonths: number;
  bagAndStorageCostPerQuintal: number;
  dryingCostPerQuintal: number;
  expectedLossPercent: number;
  monthlyInterestPercent: number;
}

export interface SellVsStoreResult {
  immediateRevenue: number;
  remainingQty: number;
  grossFutureRevenue: number;
  totalDryingCost: number;
  totalStorageCost: number;
  opportunityInterestCost: number;
  totalAddedCost: number;
  netFutureRevenue: number;
  netDifference: number;
  breakEvenPrice: number;
}

/**
 * Pure financial comparison between selling grain at harvest vs storing for later sale.
 */
export function calculateSellVsStore(input: SellVsStoreInput): SellVsStoreResult {
  const qty = Math.max(1, input.quantityQuintals);
  const harvestPrice = Math.max(0, input.harvestPrice);
  const futurePrice = Math.max(0, input.expectedFuturePrice);
  const months = Math.max(1, Math.min(12, input.storageMonths));
  const lossPct = Math.min(30, Math.max(0, input.expectedLossPercent));

  const immediateRevenue = qty * harvestPrice;
  const remainingQty = qty * (1 - lossPct / 100);
  const grossFutureRevenue = remainingQty * futurePrice;

  const totalDryingCost = qty * Math.max(0, input.dryingCostPerQuintal);
  const totalStorageCost = qty * Math.max(0, input.bagAndStorageCostPerQuintal);
  const opportunityInterestCost =
    immediateRevenue * (Math.max(0, input.monthlyInterestPercent) / 100) * months;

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
}
