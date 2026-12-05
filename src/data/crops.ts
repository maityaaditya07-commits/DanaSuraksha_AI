export type CropId = 'maize' | 'wheat' | 'rice';

export type StorageType =
  | 'jute_sack'
  | 'pp_woven_bag'
  | 'hermetic_bag'
  | 'metal_bin'
  | 'traditional_kothi'
  | 'open_floor';

export type RiskLevel = 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';

export interface CropProfile {
  id: CropId;
  name: string;
  hindiName: string;
  safeMoistureMax: number;
  longTermMoistureMax: number;
  cautionMoistureMax: number;
  harvestSeasonBihar: string;
  harvestSeasonBiharHi: string;
  majorBiharDistricts: string;
  keyRisks: string[];
  verifiedSourceNote: string;
  guideHref: string;
}

export const CROPS: Record<CropId, CropProfile> = {
  maize: {
    id: 'maize',
    name: 'Maize (Makka)',
    hindiName: 'मक्का',
    safeMoistureMax: 13.0,
    longTermMoistureMax: 12.0,
    cautionMoistureMax: 14.5,
    harvestSeasonBihar: 'Rabi (April–May) & Kharif (September–October)',
    harvestSeasonBiharHi: 'रबी (अप्रैल–मई) और खरीफ (सितंबर–अक्टूबर)',
    majorBiharDistricts: 'Purnia, Katihar, Khagaria, Begusarai, Samastipur, Saharsa, Madhepura',
    keyRisks: [
      'Aflatoxin contamination (Aspergillus flavus) when stored above 13%–14% moisture in warm, humid weather',
      'Maize weevil (Sitophilus zeamais) and lesser grain borer infestation',
      'Rapid heating and caking in unventilated heaps before monsoon onset',
    ],
    verifiedSourceNote:
      'Based on standard FAO / ICAR post-harvest safe storage benchmarks for shelled maize (≤12% for long-term storage; ≤13% for short-term dry storage).',
    guideHref: '/maize-storage-guide',
  },
  wheat: {
    id: 'wheat',
    name: 'Wheat (Gehun)',
    hindiName: 'गेहूँ',
    safeMoistureMax: 12.0,
    longTermMoistureMax: 12.0,
    cautionMoistureMax: 13.5,
    harvestSeasonBihar: 'Rabi (March–April)',
    harvestSeasonBiharHi: 'रबी (मार्च–अप्रैल)',
    majorBiharDistricts: 'Rohtas, Kaimur, Buxar, Bhojpur, Siwan, Saran, East & West Champaran',
    keyRisks: [
      'Khapra beetle (Trogoderma granarium) and rice weevil damage during humid monsoon months',
      'Moisture reabsorption in porous jute bags during July–September rains',
      'Loss of germination and milling quality if stored above 12% moisture',
    ],
    verifiedSourceNote:
      'Based on standard FCI / ICAR safe storage benchmark for wheat grain (≤12% moisture content).',
    guideHref: '/grain-moisture-guide',
  },
  rice: {
    id: 'rice',
    name: 'Rice / Paddy (Dhan / Chawal)',
    hindiName: 'धान / चावल',
    safeMoistureMax: 13.5,
    longTermMoistureMax: 12.5,
    cautionMoistureMax: 14.5,
    harvestSeasonBihar: 'Kharif (November–December) & Summer/Boro (May–June)',
    harvestSeasonBiharHi: 'खरीफ (नवंबर–दिसंबर) और गरमा/बोरो (मई–जून)',
    majorBiharDistricts: 'Rohtas, Kaimur, Aurangabad, Nalanda, Gaya, Madhubani, Darbhanga',
    keyRisks: [
      'Yellowing, musty odor, and fungal spoilage when freshly harvested Kharif paddy (>16% moisture) is bagged without drying',
      'Angoumois grain moth and lesser grain borer infestation',
      'Fissuring and broken grains during milling if dried too rapidly under harsh midday sun without turning',
    ],
    verifiedSourceNote:
      'Based on standard FAO / IRRI / FCI benchmarks for paddy (rough rice: ≤13%–14% short-term, ≤12.5%–13% long-term; milled rice should be ≤12%–13%).',
    guideHref: '/grain-moisture-guide',
  },
};

export interface StorageOption {
  id: StorageType;
  label: string;
  moistureProtection: 'low' | 'medium' | 'high';
  summary: string;
}

export const STORAGE_OPTIONS: StorageOption[] = [
  {
    id: 'hermetic_bag',
    label: 'Hermetic Bag (e.g., PICS / GrainPro triple-layer)',
    moistureProtection: 'high',
    summary: 'Airtight barrier blocks humidity reabsorption and suffocates insects without chemicals.',
  },
  {
    id: 'metal_bin',
    label: 'Galvanized Metal Bin / Pusa Bin',
    moistureProtection: 'high',
    summary: 'Rodent-proof and low-permeability when lid gasket is sealed and placed on a dry plinth.',
  },
  {
    id: 'pp_woven_bag',
    label: 'Polypropylene (PP) Woven Bag',
    moistureProtection: 'medium',
    summary: 'Commonly used; allows some air exchange—must be stacked on wooden pallets away from walls.',
  },
  {
    id: 'jute_sack',
    label: 'Traditional Jute / Gunny Sack (Bora)',
    moistureProtection: 'low',
    summary: 'Breathable but absorbs monsoon humidity quickly; high risk of pest entry if unlined.',
  },
  {
    id: 'traditional_kothi',
    label: 'Traditional Mud Kothi / Bamboo Bukhari',
    moistureProtection: 'low',
    summary: 'Needs thorough plastering, sun-drying, and moisture barrier at the base before filling.',
  },
  {
    id: 'open_floor',
    label: 'Open Floor Heap / Uncovered Tarpaulin',
    moistureProtection: 'low',
    summary: 'Temporary only; exposed to ground dampness, rodents, and sudden rain.',
  },
];

export interface RiskAssessmentInput {
  crop: CropId;
  moisturePercent: number;
  storageType: StorageType;
  plannedMonths: number;
  humidMonsoonExposure: boolean;
  district?: string;
}

export interface RiskAssessmentResult {
  riskLevel: RiskLevel;
  headline: string;
  verifiedFindings: string[];
  immediateActions: string[];
  safeThresholdText: string;
}

/**
 * Deterministic, rule-based risk evaluation grounded strictly in standard
 * FAO / ICAR / FCI safe grain moisture thresholds.
 */
export function evaluateStorageRisk(input: RiskAssessmentInput): RiskAssessmentResult {
  const crop = CROPS[input.crop];
  const storage = STORAGE_OPTIONS.find((s) => s.id === input.storageType) ?? STORAGE_OPTIONS[0];
  const m = input.moisturePercent;
  const findings: string[] = [];
  const actions: string[] = [];

  let riskScore = 0;

  // 1. Moisture evaluation against verified crop threshold
  if (m > crop.cautionMoistureMax) {
    riskScore += 4;
    findings.push(
      `Measured moisture (${m.toFixed(1)}%) exceeds the caution limit (${crop.cautionMoistureMax}%) for ${crop.name}. High likelihood of mold growth, heating, and rapid spoilage.`
    );
    actions.push(
      `Do not seal grain in airtight or stacked bags yet. Spread in thin layers (3–5 cm) on a clean tarpaulin or drying floor and turn every 1–2 hours until moisture drops below ${crop.safeMoistureMax}%.`
    );
  } else if (m > crop.safeMoistureMax) {
    riskScore += 2;
    findings.push(
      `Moisture (${m.toFixed(1)}%) is above the standard safe storage limit (${crop.safeMoistureMax}%) for ${crop.name}.`
    );
    actions.push(
      `Dry grain further to ≤ ${crop.longTermMoistureMax}% before storing for more than 1–2 months.`
    );
  } else if (m > crop.longTermMoistureMax && input.plannedMonths >= 4) {
    riskScore += 1;
    findings.push(
      `Moisture (${m.toFixed(1)}%) is acceptable for short-term storage, but slightly above the ≤ ${crop.longTermMoistureMax}% target recommended for ${input.plannedMonths}-month storage.`
    );
    actions.push(
      `If planning to hold for ${input.plannedMonths} months, sun-dry for an additional half-day to reach ≤ ${crop.longTermMoistureMax}% and use moisture-barrier packaging.`
    );
  } else {
    findings.push(
      `Moisture (${m.toFixed(1)}%) is within the standard safe storage range (≤ ${crop.safeMoistureMax}%) for ${crop.name}.`
    );
  }

  // 2. Storage method & Bihar monsoon humidity
  if (storage.moistureProtection === 'low') {
    riskScore += input.humidMonsoonExposure ? 2 : 1;
    findings.push(
      `${storage.label} offers low protection against ambient humidity and insects.`
    );
    actions.push(
      'Elevate bags on wooden dunnage/pallets at least 15 cm off the floor and keep stacks 45–60 cm away from damp walls.'
    );
    if (input.humidMonsoonExposure) {
      actions.push(
        'Because monsoon humidity in Bihar (70%–90% RH) causes porous sacks to reabsorb moisture, consider upgrading to hermetic bags or a sealed metal bin.'
      );
    }
  } else if (storage.moistureProtection === 'medium') {
    if (input.humidMonsoonExposure && input.plannedMonths >= 3) {
      riskScore += 1;
      findings.push(
        'PP woven bags stacked for 3+ months during Bihar monsoon can still permit moisture and insect entry.'
      );
      actions.push(
        'Use a clean polyethylene inner liner or inspect stacks every 15 days for webbing, warmth, or musty odor.'
      );
    }
  } else {
    findings.push(
      `${storage.label} provides strong moisture and insect protection—provided the grain is already dried to safe levels before sealing.`
    );
    if (m > crop.safeMoistureMax) {
      riskScore += 1;
      findings.push(
        'Warning: Sealing damp grain (> safe threshold) inside an airtight bag or bin traps moisture and accelerates mold spoilage.'
      );
    }
  }

  // 3. Duration factor
  if (input.plannedMonths >= 6 && riskScore === 0) {
    actions.push(
      'For 6+ month storage, perform a monthly sensory check (smell, temperature, and sample grain bite/moisture test) without breaking hermetic seals unnecessarily.'
    );
  }

  let riskLevel: RiskLevel = 'LOW';
  let headline = 'Low Storage Risk — Safe to Store with Standard Hygiene';
  if (riskScore >= 4) {
    riskLevel = 'CRITICAL';
    headline = 'Critical Spoilage Risk — Dry Grain Immediately Before Storage';
  } else if (riskScore >= 2) {
    riskLevel = 'HIGH';
    headline = 'High Risk — Immediate Drying or Storage Upgrade Needed';
  } else if (riskScore === 1) {
    riskLevel = 'MODERATE';
    headline = 'Moderate Risk — Monitor Closely & Improve Moisture Barrier';
  }

  if (actions.length === 0) {
    actions.push(
      'Clean the storage room thoroughly, seal wall cracks, keep stacks off the floor on wooden pallets, and inspect every 15–30 days.'
    );
  }

  return {
    riskLevel,
    headline,
    verifiedFindings: findings,
    immediateActions: actions,
    safeThresholdText: crop.verifiedSourceNote,
  };
}
