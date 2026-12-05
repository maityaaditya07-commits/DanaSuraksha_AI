import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

interface AskRequestBody {
  question?: string;
  lang?: 'en' | 'hi';
}

function getFallbackAnswer(question: string, lang: 'en' | 'hi') {
  const q = question.toLowerCase();
  const isMaize = q.includes('maize') || q.includes('makka') || q.includes('मक्का');
  const isMonsoon = q.includes('monsoon') || q.includes('rain') || q.includes('बारिश') || q.includes('मानसून');
  const isMold = q.includes('mold') || q.includes('mould') || q.includes('aflatoxin') || q.includes('फफूंदी');

  if (lang === 'hi') {
    if (isMold) {
      return {
        answer:
          'यदि अनाज में फफूंदी, बदबू या रंग बदलने का संदेह है, तो AI या आँखों से सुरक्षा की पुष्टि नहीं की जा सकती। कृपया ऐसे अनाज को अलग रखें और अपने नज़दीकी कृषि विज्ञान केंद्र (KVK) या मान्यता प्राप्त लैब में जाँच कराएं।',
        warning: 'फफूंदी या एफ्लाटॉक्सिन संदेह होने पर प्रयोगशाला जाँच ज़रूरी है।',
      };
    }
    if (isMaize || isMonsoon) {
      return {
        answer:
          'बिहार में मक्का के सुरक्षित भंडारण के लिए नमी 12%–13% से कम होनी चाहिए (मानसून या लंबे समय के लिए ≤ 12%)। धूप में तिरपाल पर सुखाकर ठंडा करें, बोरियों को लकड़ी के पटरे पर रखें और यदि संभव हो तो हर्मेटिक (हवाबंद) बोरी का उपयोग करें।',
        warning: 'सीधे गीले अनाज को हवाबंद बोरी में न भरें।',
      };
    }
    return {
      answer:
        'भंडारण से पहले 3 बातें ज़रूर जाँचें: (1) मीटर से अनाज की नमी (मक्का ≤12–13%, गेहूँ ≤12%, धान ≤13–14%), (2) गोदाम की सफाई और सूखापन, (3) बोरियों के नीचे लकड़ी का पटरा।',
      warning: 'अधिक जानकारी के लिए अपने नज़दीकी KVK या पैक्स (PACS) से सलाह लें।',
    };
  }

  if (isMold) {
    return {
      answer:
        'If you suspect mold, musty odor, or discoloration, an AI or visual check cannot confirm aflatoxin or food safety. Isolate the batch and seek testing at your local Krishi Vigyan Kendra (KVK) or an accredited lab.',
      warning: 'Suspected contamination requires proper laboratory testing.',
    };
  }
  if (isMaize || isMonsoon) {
    return {
      answer:
        'For safe maize storage in Bihar, dry shelled maize to ≤ 13% moisture for short-term storage or ≤ 12% before the monsoon. Cool sun-dried grain in shade, keep bags on 15 cm wooden pallets away from walls, and prefer airtight hermetic bags if grain is dry.',
      warning: 'Never seal damp grain (>14%) inside airtight bags.',
    };
  }
  return {
    answer:
      'Before storing grain, check three essentials: (1) measure moisture with a meter (Maize ≤12–13%, Wheat ≤12%, Paddy ≤13–14%), (2) clean and dry the storage room, and (3) stack bags on wooden pallets 45–60 cm away from walls.',
    warning: 'Confirm local procurement or pest treatment norms with your nearest KVK or PACS.',
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AskRequestBody;
    const question = (body.question || '').trim().slice(0, 400);
    const lang: 'en' | 'hi' = body.lang === 'hi' ? 'hi' : 'en';

    if (!question) {
      return NextResponse.json(
        { error: lang === 'hi' ? 'कृपया अपना प्रश्न लिखें या बोलें।' : 'Please enter or speak a question.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      const fallback = getFallbackAnswer(question, lang);
      return NextResponse.json({
        source: 'reference_fallback',
        answer: fallback.answer,
        warning: fallback.warning,
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are DanaSuraksha AI, a practical post-harvest grain storage advisor for farmers in Bihar, India.
Respond in ${lang === 'hi' ? 'natural, simple, farmer-friendly Hindi (Devanagari script)' : 'clear, simple English'}.
Rules:
- Keep the answer short (2 to 4 sentences), practical, and easy to understand when read aloud.
- Use standard verified benchmarks only: Maize <= 12-13%, Wheat <= 12%, Paddy <= 13-14% (long-term <= 12.5-13%).
- Never invent market prices, statistics, or guarantee food safety/aflatoxin absence.
- If mold or contamination is mentioned, explicitly advise seeking testing at a local KVK or lab.
- Return valid JSON with keys: "answer" (string) and "warning" (short 1-sentence string).

Farmer question: "${question}"`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.3,
      },
    });

    const raw = response.text || '';
    try {
      const parsed = JSON.parse(raw) as { answer?: string; warning?: string };
      return NextResponse.json({
        source: 'gemini',
        answer: parsed.answer || getFallbackAnswer(question, lang).answer,
        warning: parsed.warning || getFallbackAnswer(question, lang).warning,
      });
    } catch {
      return NextResponse.json({
        source: 'gemini',
        answer: raw.slice(0, 450),
        warning: getFallbackAnswer(question, lang).warning,
      });
    }
  } catch (err) {
    console.error('Error in /api/ask-assistant:', err);
    return NextResponse.json(
      {
        source: 'reference_fallback',
        answer:
          'Unable to reach AI service right now. Please check our verified Moisture Guide or try again in a moment.',
        warning: 'Always verify suspected spoilage with your local KVK.',
      },
      { status: 200 }
    );
  }
}
