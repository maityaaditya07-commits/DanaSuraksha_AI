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
  lang?: 'en' | 'hi';
}

function buildFallbackGuidance(params: {
  lang: 'en' | 'hi';
  cropName: string;
  cropHindiName: string;
  safeMoistureMax: number;
  longTermMoistureMax: number;
  plannedMonths: number;
  storageLabel: string;
  humidMonsoonExposure: boolean;
}) {
  const {
    lang,
    cropName,
    cropHindiName,
    safeMoistureMax,
    longTermMoistureMax,
    plannedMonths,
    storageLabel,
    humidMonsoonExposure,
  } = params;

  if (lang === 'hi') {
    return {
      source: 'fallback_structured' as const,
      model: null,
      summary:
        'नीचे आपके अनाज की नमी और भंडारण विधि के आधार पर प्रमाणित व्यावहारिक सलाह दी गई है:',
      practicalSteps: [
        `बोरी में भरने से पहले ${cropHindiName} की नमी ${safeMoistureMax}% से कम रखें (${plannedMonths} महीने के भंडारण के लिए ≤ ${longTermMoistureMax}%)।`,
        'बोरियों को जमीन से कम से कम 15 सेमी ऊँचे लकड़ी के पटरे (पैलेट) पर और सीलन वाली दीवार से 45–60 सेमी दूर रखें।',
        humidMonsoonExposure
          ? 'मानसून के दिनों में हवाबंद बोरी या बिन को बारिश के समय न खोलें; केवल सूखी दोपहर में जाँच करें।'
          : 'हर 15–20 दिन में अनाज की गर्माहट, गंध या कीड़ों की जाँच करें।',
      ],
      cautionNote:
        'चेतावनी: AI सलाह एफ्लाटॉक्सिन या खाद्य सुरक्षा की पुष्टि नहीं करती। फफूंदी या खराबी का संदेह हो तो नज़दीकी कृषि विज्ञान केंद्र (KVK) या लैब में जाँच कराएं।',
    };
  }

  return {
    source: 'fallback_structured' as const,
    model: null,
    summary:
      'Below is structured practical guidance aligned with your verified moisture and storage inputs.',
    practicalSteps: [
      `Before bagging ${cropName}, confirm moisture is ≤ ${safeMoistureMax}% (or ≤ ${longTermMoistureMax}% for ${plannedMonths}-month storage).`,
      `For ${storageLabel}, keep grain elevated on wooden pallets (15 cm) and 45–60 cm away from damp walls.`,
      humidMonsoonExposure
        ? 'During Bihar monsoon months, avoid opening sealed containers on humid/rainy days; inspect only on dry, sunny afternoons.'
        : 'Inspect a small sample every 15–20 days for warmth, clumping, or insect activity.',
    ],
    cautionNote:
      'Important: An AI text assessment cannot confirm aflatoxin or food safety. If mold or contamination is suspected, seek testing at your local KVK or accredited lab.',
  };
}

export async function POST(req: NextRequest) {
  let body: Partial<AdviceRequestBody>;
  try {
    body = (await req.json()) as Partial<AdviceRequestBody>;
  } catch {
    return NextResponse.json({ error: 'Invalid request JSON.' }, { status: 400 });
  }

  const lang: 'en' | 'hi' = body.lang === 'hi' ? 'hi' : 'en';
  const cropId: CropId = body.crop && body.crop in CROPS ? body.crop : 'maize';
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

  // 1. Deterministic, verified threshold evaluation (always succeeds)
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

  const fallbackGuidance = buildFallbackGuidance({
    lang,
    cropName: cropInfo.name,
    cropHindiName: cropInfo.hindiName,
    safeMoistureMax: cropInfo.safeMoistureMax,
    longTermMoistureMax: cropInfo.longTermMoistureMax,
    plannedMonths,
    storageLabel: storageInfo.label,
    humidMonsoonExposure,
  });

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return NextResponse.json({
      verifiedAssessment,
      aiGuidance: fallbackGuidance,
    });
  }

  // 2. Call AI API with graceful fallback on any network/API error
  try {
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `You are an agricultural post-harvest advisor assisting a farmer in Bihar, India.
Respond in ${lang === 'hi' ? 'natural, simple, farmer-friendly Hindi (Devanagari script)' : 'clear, simple English'}.
Strict rules:
- Do NOT invent scientific moisture thresholds, market prices, or statistics. Use ONLY the verified thresholds provided below.
- Keep your response concise, practical, and suitable for smallholder farmers in Bihar.
- Never claim that AI text confirms aflatoxin absence or food safety; explicitly state that suspected mold/contamination requires lab or KVK testing.
- Never recommend unsafe indoor chemical fumigation.
- Return valid JSON with keys: "summary" (2 concise sentences), "practicalSteps" (array of 3-4 short actionable strings), and "cautionNote" (1-2 sentences).

Farmer Context:
- District/Region: ${district}
- Crop: ${cropInfo.name} (${cropInfo.hindiName})
- Verified Safe Moisture Limit: <= ${cropInfo.safeMoistureMax}% short-term, <= ${cropInfo.longTermMoistureMax}% long-term
- Farmer-Provided Moisture: ${moisturePercent}%
- Storage Method: ${storageInfo.label}
- Planned Storage Duration: ${plannedMonths} months
- Monsoon Humidity Exposure: ${humidMonsoonExposure ? 'Yes (high humidity expected)' : 'No'}
- Deterministic Risk Level: ${verifiedAssessment.riskLevel}
- Farmer Notes: ${farmerNotes || 'None provided'}

Return valid JSON only.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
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
        cautionNote: fallbackGuidance.cautionNote,
      };
    }

    return NextResponse.json({
      verifiedAssessment,
      aiGuidance: {
        source: 'gemini',
        model: 'gemini-3.5-flash-lite',
        summary: parsed.summary || verifiedAssessment.headline,
        practicalSteps: Array.isArray(parsed.practicalSteps)
          ? parsed.practicalSteps.slice(0, 5)
          : verifiedAssessment.immediateActions,
        cautionNote: parsed.cautionNote || fallbackGuidance.cautionNote,
      },
    });
  } catch (error) {
    console.error('AI service fallback triggered in /api/storage-advice:', error);
    return NextResponse.json({
      verifiedAssessment,
      aiGuidance: fallbackGuidance,
    });
  }
}
