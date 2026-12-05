import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import {
  CROPS,
  STORAGE_OPTIONS,
  evaluateStorageRisk,
  type CropId,
  type StorageType,
} from '@/data/crops';

interface AdviceRequestBody {
  crop: CropId;
  moisturePercent: number;
  storageType: StorageType;
  plannedMonths: number;
  humidMonsoonExposure: boolean;
  district?: string;
  farmerNotes?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<AdviceRequestBody>;

    const cropId: CropId =
      body.crop && body.crop in CROPS ? body.crop : 'maize';
    const moisturePercent =
      typeof body.moisturePercent === 'number' &&
      !Number.isNaN(body.moisturePercent) &&
      body.moisturePercent >= 5 &&
      body.moisturePercent <= 35
        ? body.moisturePercent
        : 14.0;
    const storageType: StorageType =
      body.storageType && STORAGE_OPTIONS.some((s) => s.id === body.storageType)
        ? body.storageType
        : 'jute_sack';
    const plannedMonths =
      typeof body.plannedMonths === 'number' &&
      body.plannedMonths >= 1 &&
      body.plannedMonths <= 12
        ? Math.round(body.plannedMonths)
        : 3;
    const humidMonsoonExposure = Boolean(body.humidMonsoonExposure);
    const district = (body.district || 'Bihar (General)').slice(0, 60);
    const farmerNotes = (body.farmerNotes || '').slice(0, 300);

    // 1. Deterministic, verified threshold evaluation
    const verifiedAssessment = evaluateStorageRisk({
      crop: cropId,
      moisturePercent,
      storageType,
      plannedMonths,
      humidMonsoonExposure,
      district,
    });

    const cropInfo = CROPS[cropId];
    const storageInfo =
      STORAGE_OPTIONS.find((s) => s.id === storageType) ?? STORAGE_OPTIONS[0];

    const apiKey = process.env.GEMINI_API_KEY;

    // If no API key is configured, return verified assessment + structured fallback advisory
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return NextResponse.json({
        verifiedAssessment,
        aiGuidance: {
          source: 'fallback_structured',
          model: null,
          summary:
            'Live Gemini AI advisory is awaiting a GEMINI_API_KEY environment variable. Below is a structured practical checklist aligned with your verified moisture and storage inputs.',
          practicalSteps: [
            `Before bagging ${cropInfo.name}, confirm moisture is at or below ${cropInfo.safeMoistureMax}% (or ≤ ${cropInfo.longTermMoistureMax}% for ${plannedMonths}-month storage).`,
            `For ${storageInfo.label}, keep grain elevated on wooden pallets (15 cm) and away from damp walls.`,
            humidMonsoonExposure
              ? 'During Bihar monsoon months, avoid opening sealed containers on humid/rainy days; inspect only on dry, sunny afternoons.'
              : 'Inspect a small sample every 15–20 days for warmth, clumping, or insect activity.',
          ],
          cautionNote:
            'Do not apply chemical fumigants (such as aluminium phosphide) inside living spaces or without guidance from a certified KVK / agricultural officer.',
        },
      });
    }

    // 2. Call Google Gemini API for tailored, practical Bihar-context advice
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `You are an agricultural post-harvest advisor assisting a farmer in Bihar, India.
Strict rules:
- Do NOT invent scientific moisture thresholds or statistics. Use ONLY the verified thresholds provided below.
- Give practical, low-cost, actionable steps suitable for smallholder farmers in Bihar.
- Distinguish practical suggestions from chemical safety: never recommend unsafe indoor fumigation.
- Keep your response concise and structured in JSON with keys: "summary" (2-3 sentences), "practicalSteps" (array of 3-4 concise action strings), and "cautionNote" (1-2 sentences).

Farmer Context:
- District/Region: ${district}
- Crop: ${cropInfo.name} (${cropInfo.hindiName})
- Verified Safe Moisture Limit: <= ${cropInfo.safeMoistureMax}% short-term, <= ${cropInfo.longTermMoistureMax}% long-term
- Measured/Estimated Moisture: ${moisturePercent}%
- Storage Method: ${storageInfo.label}
- Planned Storage Duration: ${plannedMonths} months
- Monsoon Humidity Exposure: ${humidMonsoonExposure ? 'Yes (high humidity expected)' : 'No'}
- Deterministic Risk Level: ${verifiedAssessment.riskLevel}
- Farmer Notes: ${farmerNotes || 'None provided'}

Return valid JSON only.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.3,
      },
    });

    const rawText = response.text || '';
    let parsed: {
      summary?: string;
      practicalSteps?: string[];
      cautionNote?: string;
    } = {};

    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = {
        summary: rawText.slice(0, 400),
        practicalSteps: verifiedAssessment.immediateActions,
        cautionNote:
          'Verify any pest-control treatment with your local Krishi Vigyan Kendra (KVK) before application.',
      };
    }

    return NextResponse.json({
      verifiedAssessment,
      aiGuidance: {
        source: 'gemini',
        model: 'gemini-2.5-flash',
        summary: parsed.summary || verifiedAssessment.headline,
        practicalSteps: Array.isArray(parsed.practicalSteps)
          ? parsed.practicalSteps.slice(0, 5)
          : verifiedAssessment.immediateActions,
        cautionNote:
          parsed.cautionNote ||
          'Always verify local procurement moisture norms and safe pest management with your nearest KVK or PACS.',
      },
    });
  } catch (error) {
    console.error('Error in /api/storage-advice:', error);
    return NextResponse.json(
      { error: 'Unable to complete storage risk assessment right now.' },
      { status: 500 }
    );
  }
}
