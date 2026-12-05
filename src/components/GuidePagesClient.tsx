'use client';

import React from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  Droplets,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sprout,
  Warehouse,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { CROPS } from '@/data/crops';
import { TrustBanner } from '@/components/TrustBanner';
import { ToolPageHeader } from '@/components/ToolPageHeader';

export function MaizeGuideView() {
  const { lang } = useLanguage();
  const hi = lang === 'hi';

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:py-10 sm:px-6 lg:px-8 space-y-8">
      <ToolPageHeader
        enBreadcrumb="Maize Storage Guide"
        hiBreadcrumb="मक्का भंडारण गाइड"
        enTitle="Maize Storage Guide for Bihar Farmers"
        hiTitle="बिहार के किसानों के लिए मक्का भंडारण गाइड"
        enSubtitle="Practical, science-grounded steps for protecting Rabi maize (April–May) and Kharif maize (September–October) across Purnia, Katihar, Khagaria, Begusarai, Samastipur, and neighboring districts."
        hiSubtitle="पूर्णिया, कटिहार, खगड़िया, बेगूसराय और समस्तीपुर सहित बिहार में रबी (अप्रैल–मई) और खरीफ (सितंबर–अक्टूबर) मक्का को सुरक्षित रखने के व्यावहारिक उपाय।"
      />

      <section className="rounded-3xl border border-forest-200 bg-forest-50 p-5 sm:p-6 space-y-3">
        <h2 className="text-lg font-bold text-forest-950 flex items-center gap-2">
          <Warehouse className="h-5 w-5 text-forest-700" aria-hidden="true" />
          {hi ? 'दाना मक्का के लिए प्रमाणित नमी मानक' : 'Verified Moisture Targets for Shelled Maize'}
        </h2>
        <ul className="space-y-2 text-sm text-forest-900">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" aria-hidden="true" />
            <span>
              <strong>{hi ? 'कम समय (1–3 माह):' : 'Short-term (1–3 months):'}</strong>{' '}
              {hi ? 'मक्का को ≤ 13.0% नमी तक सुखाएं।' : 'Dry shelled maize to ≤ 13.0% moisture.'}
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest-700" aria-hidden="true" />
            <span>
              <strong>{hi ? 'लंबा समय / मानसून (4+ माह):' : 'Long-term / Monsoon (4+ months):'}</strong>{' '}
              {hi
                ? 'हर्मेटिक बोरी या टंकी में भरने से पहले ≤ 12.0% तक सुखाएं।'
                : 'Dry shelled maize to ≤ 12.0% moisture before sealing in hermetic bags or bins.'}
            </span>
          </li>
        </ul>
        <p className="text-xs text-forest-700">
          {hi
            ? 'स्रोत: FAO / ICAR के मानक फसल-उपरांत भंडारण दिशानिर्देशों पर आधारित।'
            : 'Source note: Aligned with standard FAO / ICAR post-harvest safe storage benchmarks for maize.'}
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold text-forest-950">
          {hi ? '1. बिहार के रबी मक्का में अधिक जोखिम क्यों होता है?' : '1. Why Bihar Rabi Maize Faces High Storage Risk'}
        </h2>
        <p className="text-sm leading-relaxed text-forest-900 sm:text-base">
          {hi
            ? 'अप्रैल–मई में कटने वाला रबी मक्का मानसून से ठीक पहले गोदाम में जाता है। यदि 14%–16% नमी पर जूट की बोरी में भरा जाए, तो गर्म और नम हवा से फफूंदी (एफ्लाटॉक्सिन का खतरा) और मक्का घुन तेजी से बढ़ते हैं।'
            : 'Rabi maize harvested in April–May in Koshi and Seemanchal enters storage just before pre-monsoon storms and the June–September monsoon. Bagging at 14%–16% moisture in porous sacks accelerates Aspergillus flavus mold (aflatoxin risk) and maize weevil damage.'}
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-forest-950">
          {hi ? '2. बोरी में भरने से पहले सुखाने के सही तरीके' : '2. Sun-Drying Best Practices Before Bagging'}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-cream-200 bg-white p-5">
            <h3 className="font-bold text-forest-950 text-sm">
              {hi ? 'साफ तिरपाल या पक्का फर्श' : 'Clean Drying Surface'}
            </h3>
            <p className="mt-1.5 text-sm text-forest-800/90">
              {hi
                ? 'सीधे कच्ची मिट्टी या सड़क पर न सुखाएं—मिट्टी में फफूंदी के बीजाणु होते हैं। साफ तिरपाल या पक्के फर्श का उपयोग करें।'
                : 'Never dry maize directly on bare soil or roadside dust—soil harbors mold spores. Use a clean tarpaulin or paved floor.'}
            </p>
          </div>
          <div className="rounded-2xl border border-cream-200 bg-white p-5">
            <h3 className="font-bold text-forest-950 text-sm">
              {hi ? 'पतली परत और ठंडा करना' : 'Thin Layers & Cooling'}
            </h3>
            <p className="mt-1.5 text-sm text-forest-800/90">
              {hi
                ? '3–5 सेमी पतली परत फैलाएं और हर 1–2 घंटे में पलटें। धूप से उठाने के बाद छाया में ठंडा होने पर ही बोरी में भरें।'
                : 'Spread grain 3–5 cm deep and rake every 1–2 hours. Let sun-dried grain cool in shade before sealing into bags.'}
            </p>
          </div>
        </div>
      </section>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
        <div className="text-sm text-amber-950">
          <strong>{hi ? 'गीला अनाज कभी हवाबंद बोरी में न भरें:' : 'Never Seal Wet Grain in Hermetic Bags:'}</strong>{' '}
          {hi
            ? '14% से अधिक नमी वाला मक्का हवाबंद बोरी में बंद करने से अंदर भाप और गर्मी बनती है, जिससे अनाज जल्दी सड़ जाता है।'
            : 'Sealing maize above 14% moisture traps humidity inside, causing rapid heating and mold spoilage.'}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-forest-900 p-6 text-cream-50">
        <div>
          <h2 className="text-lg font-bold">
            {hi ? 'अपने मक्का की नमी और जोखिम जाँचें' : 'Check Your Maize Batch Now'}
          </h2>
          <p className="text-sm text-cream-200/90">
            {hi
              ? 'हमारे AI भंडारण जोखिम जाँच टूल से तुरंत सलाह पाएं।'
              : 'Test your moisture % and storage setup with our AI Storage Risk Checker.'}
          </p>
        </div>
        <Link
          href="/ai-storage-risk-checker"
          className="inline-flex items-center gap-2 rounded-xl bg-cream-100 px-4 py-2.5 text-sm font-bold text-forest-950 hover:bg-white transition"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          {hi ? 'जोखिम जाँच खोलें' : 'Open Risk Checker'}
        </Link>
      </div>

      <TrustBanner />
    </article>
  );
}

export function MoistureGuideView() {
  const { lang } = useLanguage();
  const hi = lang === 'hi';

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:py-10 sm:px-6 lg:px-8 space-y-8">
      <ToolPageHeader
        enBreadcrumb="Grain Moisture Guide"
        hiBreadcrumb="अनाज नमी गाइड"
        enTitle="Grain Moisture Guide: Safe Limits for Bihar Crops"
        hiTitle="अनाज नमी गाइड: बिहार की फसलों के सुरक्षित मानक"
        enSubtitle="Moisture content is the single most important factor deciding whether stored grain stays healthy or spoils. Below are standard post-harvest safe storage benchmarks for maize, wheat, and rice/paddy."
        hiSubtitle="भंडारण में अनाज सुरक्षित रहेगा या खराब होगा—यह सबसे ज़्यादा उसकी नमी पर निर्भर करता है। नीचे मक्का, गेहूँ और धान के प्रमाणित मानक दिए गए हैं।"
      />

      <section aria-label="Safe Moisture Benchmarks Table" className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-forest-950 flex items-center gap-2">
          <Droplets className="h-5 w-5 text-forest-700" aria-hidden="true" />
          {hi ? 'मानक सुरक्षित भंडारण नमी सीमा' : 'Standard Safe Storage Moisture Thresholds'}
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-cream-200 bg-white shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-forest-900 text-cream-50">
              <tr>
                <th className="px-4 py-3 font-semibold">{hi ? 'फसल' : 'Crop'}</th>
                <th className="px-4 py-3 font-semibold">{hi ? 'कम समय सीमा' : 'Short-Term Safe'}</th>
                <th className="px-4 py-3 font-semibold">{hi ? 'लंबा समय / मानसून' : 'Long-Term / Monsoon'}</th>
                <th className="px-4 py-3 font-semibold">{hi ? 'चेतावनी सीमा' : 'Caution Limit'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200 text-forest-900">
              {(['maize', 'wheat', 'rice'] as const).map((id) => {
                const c = CROPS[id];
                return (
                  <tr key={id} className="hover:bg-cream-50">
                    <td className="px-4 py-3.5 font-bold text-forest-950">
                      {hi ? c.hindiName : c.name}
                    </td>
                    <td className="px-4 py-3.5">≤ {c.safeMoistureMax}%</td>
                    <td className="px-4 py-3.5 font-semibold text-forest-700">
                      ≤ {c.longTermMoistureMax}%
                    </td>
                    <td className="px-4 py-3.5 text-amber-800">&gt; {c.cautionMoistureMax}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-forest-700">
          {hi
            ? 'नोट: धान (छिलके सहित) को कम समय के लिए ≤ 13%–14% और लंबे समय के लिए ≤ 12.5%–13% पर रखें; कुटे हुए चावल को ≤ 12%–13% पर रखें। पैक्स/FCI खरीद मानक की पुष्टि ज़रूर करें।'
            : 'Note: Paddy (rough rice) is stored at ≤ 13%–14% short-term and ≤ 12.5%–13% long-term; milled rice should be ≤ 12%–13%. Always verify FCI/PACS procurement limits.'}
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-semibold text-forest-950">
          {hi ? 'गाँव में अनाज की नमी कैसे जाँचें?' : 'How to Check Grain Moisture in the Village'}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-cream-200 bg-white p-5">
            <h3 className="font-bold text-forest-950 text-sm">
              {hi ? '1. डिजिटल नमी मीटर (सबसे सटीक)' : '1. Digital Moisture Meter (Recommended)'}
            </h3>
            <p className="mt-1.5 text-sm text-forest-800/90">
              {hi
                ? 'मंडी, पैक्स (PACS) या FPO में हैंडहेल्ड नमी मीटर उपलब्ध होते हैं। ढेर के 3–4 अलग-अलग हिस्सों से नमूना लेकर ठंडा होने के बाद जाँचें।'
                : 'Most Bihar mandis, PACS centers, and FPOs have handheld meters. Sample from 3–4 depths after grain has cooled.'}
            </p>
          </div>
          <div className="rounded-2xl border border-cream-200 bg-white p-5">
            <h3 className="font-bold text-forest-950 text-sm">
              {hi ? '2. सूखा नमक और काँच की शीशी जाँच' : '2. Dry-Salt Jar Test (Field Screening)'}
            </h3>
            <p className="mt-1.5 text-sm text-forest-800/90">
              {hi
                ? 'सूखी काँच की शीशी में अनाज और एक चम्मच सूखा नमक डालकर 1 मिनट हिलाएं। यदि नमक शीशी की दीवार से चिपके, तो नमी अभी अधिक है।'
                : 'Shake dry grain with a spoonful of dry table salt in a dry glass jar for 1 minute. If salt clumps or sticks to the walls, moisture is still too high.'}
            </p>
          </div>
        </div>
      </section>

      <TrustBanner />
    </article>
  );
}

export function LossPreventionView() {
  const { lang } = useLanguage();
  const hi = lang === 'hi';

  const items = hi
    ? [
        {
          title: '1. कटाई से पहले गोदाम की सफाई और सुखाई',
          detail: 'पुराना भूसा, धूल और जाले साफ करें। पुराने अवशेषों में घुन और खपरा भृंग के अंडे रहते हैं।',
        },
        {
          title: '2. बोरियों को सीधे फर्श या दीवार से सटाकर न रखें',
          detail: 'जमीन से 15 सेमी ऊँचे लकड़ी के पटरे (पैलेट) का उपयोग करें और दीवार से 45–60 सेमी जगह छोड़ें।',
        },
        {
          title: '3. धूप में सुखाए अनाज को ठंडा करके ही भरें',
          detail: 'गर्म अनाज सीधे बोरी में भरने से रात में भाप बनकर पानी जमता है और फफूंदी लगती है।',
        },
        {
          title: '4. दरारें बंद करें और चूहों से सुरक्षा करें',
          detail: 'दीवार व फर्श के छेद सीमेंट से भरें और दरवाजों के नीचे जाली या पट्टी लगाएं।',
        },
        {
          title: '5. हर 15 दिन में सूखी दोपहर को जाँच करें',
          detail: 'गर्माहट, सीलन की गंध या कीड़ों की जाँच करें। बारिश के दिनों में हवाबंद बोरी न खोलें।',
        },
      ]
    : [
        {
          title: '1. Clean & Dry the Storage Room Before Harvest',
          detail:
            'Sweep out old grain dust, cobwebs, and spilled kernels at least 2 weeks before harvest to remove hidden weevil eggs.',
        },
        {
          title: '2. Never Stack Bags Directly on Floors or Against Walls',
          detail:
            'Use wooden pallets or bamboo dunnage (15 cm high) and leave a 45–60 cm gap from walls so dampness cannot wick into bottom sacks.',
        },
        {
          title: '3. Cool Sun-Dried Grain Before Bagging',
          detail:
            'Bagging hot grain straight from the afternoon sun creates condensation inside sacks at night, causing localized mold.',
        },
        {
          title: '4. Seal Cracks & Install Rodent Barriers',
          detail:
            'Patch floor and wall holes with cement, fit tight door sweeps, and keep grain separate from damp firewood.',
        },
        {
          title: '5. Inspect Stacks Every 15 Days on Dry Afternoons',
          detail:
            'Check for warm spots, musty odor, webbing, or live insects. Avoid opening hermetic bags during humid, rainy weather.',
        },
      ];

  return (
    <article className="mx-auto max-w-4xl px-4 py-8 sm:py-10 sm:px-6 lg:px-8 space-y-8">
      <ToolPageHeader
        enBreadcrumb="Post-Harvest Loss Prevention"
        hiBreadcrumb="नुकसान रोकथाम"
        enTitle="Post-Harvest Loss Prevention Checklist"
        hiTitle="कटाई के बाद अनाज नुकसान रोकथाम गाइड"
        enSubtitle="Most storage losses happen from small gaps in drying, floor dampness, and room hygiene. Follow these 5 practical steps before and during storage."
        hiSubtitle="अनाज का ज़्यादातर नुकसान सुखाने, फर्श की सीलन और गोदाम की सफाई में छोटी चूक के कारण होता है। ये 5 आसान कदम अपनाएं।"
      />

      <section className="space-y-3.5">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-cream-200 bg-white p-5 shadow-xs flex items-start gap-3.5"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest-700" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-forest-950">{item.title}</h2>
              <p className="mt-1 text-sm leading-relaxed text-forest-800/90">{item.detail}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-red-200 bg-red-50 p-5 flex items-start gap-3">
        <ShieldAlert className="h-5 w-5 shrink-0 text-red-700 mt-0.5" aria-hidden="true" />
        <div className="text-sm text-red-950 space-y-1">
          <p className="font-bold">
            {hi ? 'रासायनिक दवा और फ्यूमिगेशन सुरक्षा चेतावनी' : 'Chemical & Fumigation Safety Warning'}
          </p>
          <p>
            {hi
              ? 'घर के रहने वाले कमरों में कभी भी एल्युमिनियम फॉस्फाइड जैसी खतरनाक फ्यूमिगेशन गोलियां न रखें। किसी भी रासायनिक उपचार के लिए नज़दीकी KVK या कृषि अधिकारी से संपर्क करें।'
              : 'Never use restricted fumigants (such as aluminium phosphide tablets) inside homes or living quarters. Always consult a certified KVK or agricultural officer.'}
          </p>
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-forest-900 p-6 text-cream-50">
        <div>
          <h2 className="text-lg font-bold">
            {hi ? 'बेहतर भाव के लिए अनाज रोकने की सोच रहे हैं?' : 'Planning to Hold Grain for Better Prices?'}
          </h2>
          <p className="text-sm text-cream-200/90">
            {hi
              ? 'हमारे बेचें या रखें कैलकुलेटर से खर्च और मुनाफे का हिसाब देखें।'
              : 'Compare harvest-time selling vs storing with our Sell vs Store Calculator.'}
          </p>
        </div>
        <Link
          href="/sell-vs-store-calculator"
          className="inline-flex items-center gap-2 rounded-xl bg-cream-100 px-4 py-2.5 text-sm font-bold text-forest-950 hover:bg-white transition"
        >
          <Calculator className="h-4 w-4" aria-hidden="true" />
          {hi ? 'कैलकुलेटर खोलें' : 'Open Calculator'}
        </Link>
      </div>

      <TrustBanner />
    </article>
  );
}

export function AboutView() {
  const { lang } = useLanguage();
  const hi = lang === 'hi';

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10 sm:px-6 lg:px-8 space-y-8">
      <ToolPageHeader
        enBreadcrumb="About Us"
        hiBreadcrumb="हमारे बारे में"
        enTitle="About DanaSuraksha AI"
        hiTitle="दानासुरक्षा AI के बारे में"
        enSubtitle="DanaSuraksha AI is built with one focused goal: helping Bihar’s maize, wheat, and paddy farmers protect their harvested grain from moisture spoilage, pests, and distress selling."
        hiSubtitle="दानासुरक्षा AI का एक ही लक्ष्य है: बिहार के मक्का, गेहूँ और धान किसानों को नमी, फफूंदी, कीड़ों और मजबूरी में कम दाम पर बिक्री से होने वाले नुकसान से बचाना।"
      />

      <section className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-cream-200 bg-white p-6 space-y-2.5">
          <Sprout className="h-6 w-6 text-forest-700" aria-hidden="true" />
          <h2 className="text-lg font-bold text-forest-950">
            {hi ? 'बिहार पर विशेष ध्यान क्यों?' : 'Why We Focus on Bihar'}
          </h2>
          <p className="text-sm leading-relaxed text-forest-800/90">
            {hi
              ? 'बिहार रबी और खरीफ मक्का, गेहूँ और धान का प्रमुख उत्पादक राज्य है। मानसून की अधिक नमी और सुखाने के सीमित संसाधनों के कारण किसानों को अक्सर गीला अनाज सस्ते में बेचना पड़ता है।'
              : 'Bihar is a major producer of Rabi & Kharif maize, wheat, and paddy. High monsoon humidity and limited local drying infrastructure often force farmers to sell wet grain at discounted prices or risk storage spoilage.'}
          </p>
        </div>

        <div className="rounded-2xl border border-cream-200 bg-white p-6 space-y-2.5">
          <ShieldCheck className="h-6 w-6 text-forest-700" aria-hidden="true" />
          <h2 className="text-lg font-bold text-forest-950">
            {hi ? 'भरोसा और सटीकता के सिद्धांत' : 'Our Trust & Accuracy Principles'}
          </h2>
          <p className="text-sm leading-relaxed text-forest-800/90">
            {hi
              ? 'हम कभी भी मनगढ़ंत नमी सीमा या झूठे आंकड़े नहीं दिखाते। सभी मानक FAO, ICAR और FCI संदर्भों पर आधारित हैं, और AI द्वारा दिए गए सुझावों को हमेशा अलग दर्शाया जाता है।'
              : 'We never invent scientific thresholds or fabricate farmer statistics. Deterministic evaluations use standard FAO, ICAR, and FCI benchmarks, and AI-generated suggestions are always clearly separated.'}
          </p>
        </div>
      </section>

      <TrustBanner />
    </div>
  );
}

export function RelatedGuidesBanner() {
  const { lang } = useLanguage();
  const hi = lang === 'hi';

  return (
    <section className="rounded-2xl border border-cream-200 bg-white p-5 sm:p-6 text-sm text-forest-800">
      <h2 className="font-bold text-forest-950">
        {hi ? 'संबंधित गाइड और टूल' : 'Related Guides & Tools'}
      </h2>
      <div className="mt-3 flex flex-wrap gap-4">
        <Link href="/grain-moisture-guide" className="font-semibold text-forest-700 underline">
          {hi ? 'सुरक्षित अनाज नमी मानक →' : 'Safe Grain Moisture Thresholds →'}
        </Link>
        <Link href="/maize-storage-guide" className="font-semibold text-forest-700 underline">
          {hi ? 'बिहार मक्का भंडारण गाइड →' : 'Bihar Maize Storage Guide →'}
        </Link>
        <Link href="/sell-vs-store-calculator" className="font-semibold text-forest-700 underline">
          {hi ? 'बेचें या रखें कैलकुलेटर →' : 'Sell vs Store Calculator →'}
        </Link>
      </div>
    </section>
  );
}
