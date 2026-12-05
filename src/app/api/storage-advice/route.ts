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

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<AdviceRequestBody>;

    const lang: 'en' | 'hi' = body.lang === 'hi' ? 'hi' : 'en';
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

    // Structured fallback when GEMINI_API_KEY is not configured
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      if (lang === 'hi') {
        return NextResponse.json({
          verifiedAssessment,
          aiGuidance: {
            source: 'fallback_structured',
            model: null,
            summary:
              'लाइव Gemini AI सेवा के लिए GEMINI_API_KEY कॉन्फ़िगर नहीं है। नीचे आपके अनाज की नमी और भंडारण विधि के आधार पर प्रमाणित व्यावहारिक सलाह दी गई है:',
            practicalSteps: [
              `बोरी में भरने से पहले ${cropInfo.hindiName} की नमी ${cropInfo.safeMoistureMax}% से कम रखें (${plannedMonths} महीने के भंडारण के लिए ≤ ${cropInfo.longTermMoistureMax}%)।`,
              'बोरियों को जमीन से कम से कम 15 सेमी ऊँचे लकड़ी के पटरे (पैलेट) पर और सीलन वाली दीवार से 45–60 सेमी दूर रखें।',
              humidMonsoonExposure
                ? 'मानसून के दिनों में हवाबंद बोरी या बिन को बारिश के समय न खोलें; केवल सूखी दोपहर में जाँच करें।'
                : 'हर 15–20 दिन में अनाज की गर्माहट, गंध या कीड़ों की जाँच करें।',
            ],
            cautionNote:
              'चेतावनी: AI सलाह एफ्लाटॉक्सिन या खाद्य सुरक्षा की पुष्टि नहीं करती। फफूंदी या खराबी का संदेह हो तो नज़दीकी कृषि विज्ञान केंद्र (KVK) या लैब में जाँच कराएं।',
          },
        });
      }

      return NextResponse.json({
        verifiedAssessment,
        aiGuidance: {
          source: 'fallback_structured',
          model: null,
          summary:
            'Live Gemini AI is awaiting a GEMINI_API_KEY configuration. Below is structured practical guidance aligned with your verified moisture and storage inputs.',
          practicalSteps: [
            `Before bagging ${cropInfo.name}, confirm moisture is ≤ ${cropInfo.safeMoistureMax}% (or ≤ ${cropInfo.longTermMoistureMax}% for ${plannedMonths}-month storage).`,
            `For ${storageInfo.label}, keep grain elevated on wooden pallets (15 cm) and 45–60 cm away from damp walls.`,
            humidMonsoonExposure
              ? 'During Bihar monsoon months, avoid opening sealed containers on humid/rainy days; inspect only on dry, sunny afternoons.'
              : 'Inspect a small sample every 15–20 days for warmth, clumping, or insect activity.',
          ],
          cautionNote:
            'Important: An AI text assessment cannot confirm aflatoxin or food safety. If mold or contamination is suspected, seek testing at your local KVK or accredited lab.',
        },
      });
    }

    // 2. Call Google Gemini API for tailored, concise Bihar-context advice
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
          lang === 'hi'
            ? 'संदिग्ध फफूंदी या रासायनिक उपचार के लिए अपने नज़दीकी KVK से सलाह लें।'
            : 'Suspected mold or contamination requires KVK or lab testing.',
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
          (lang === 'hi'
            ? 'AI सलाह एफ्लाटॉक्सिन या खाद्य सुरक्षा की पुष्टि नहीं करती; संदेह होने पर KVK या लैब में जाँच कराएं।'
            : 'AI guidance cannot confirm aflatoxin or food safety; seek KVK or lab testing if contamination is suspected.'),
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
