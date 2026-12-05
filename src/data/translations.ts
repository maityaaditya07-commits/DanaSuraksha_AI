import type { Language } from '@/context/LanguageContext';

export const UI_TEXT: Record<
  Language,
  {
    brandSub: string;
    nav: {
      home: string;
      riskChecker: string;
      calculator: string;
      maizeGuide: string;
      moistureGuide: string;
      lossPrevention: string;
      about: string;
      cta: string;
      askVoice: string;
    };
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      voiceCta: string;
      cardOverline: string;
      cardTitle: string;
      cardLink: string;
      shortTerm: string;
      longTerm: string;
    };
    tools: {
      heading: string;
      subheading: string;
      riskTitle: string;
      riskDesc: string;
      calcTitle: string;
      calcDesc: string;
      maizeTitle: string;
      maizeDesc: string;
      moistureTitle: string;
      moistureDesc: string;
    };
    checklist: {
      badge: string;
      heading: string;
      subheading: string;
      completedLabel: string;
      resetBtn: string;
      whyMatters: string;
      items: Array<{
        id: string;
        title: string;
        why: string;
      }>;
    };
    saved: {
      heading: string;
      subheading: string;
      empty: string;
      clearAll: string;
      moistureLabel: string;
      durationLabel: string;
      openChecker: string;
    };
    journey: {
      badge: string;
      heading: string;
      note: string;
      link: string;
      steps: Array<{
        step: string;
        title: string;
        body: string;
      }>;
    };
    trust: {
      title: string;
      body: string;
      compact: string;
      contaminationWarning: string;
    };
    footer: {
      tagline: string;
      toolsHeading: string;
      guidesHeading: string;
      trustHeading: string;
      disclaimer: string;
      copyright: string;
      poweredBy: string;
    };
  }
> = {
  en: {
    brandSub: 'Bihar Grain Storage Advisor',
    nav: {
      home: 'Home',
      riskChecker: 'Risk Checker',
      calculator: 'Sell vs Store',
      maizeGuide: 'Maize Guide',
      moistureGuide: 'Moisture Guide',
      lossPrevention: 'Loss Prevention',
      about: 'About',
      cta: 'Check Grain Risk',
      askVoice: 'Ask DanaSuraksha',
    },
    hero: {
      badge: 'Built for Bihar Maize, Wheat & Paddy Farmers',
      title: 'Protect Every Quintal After Harvest. Store Smarter, Sell Better.',
      subtitle:
        'Practical grain storage guidance combining verified FAO, ICAR, and FCI moisture benchmarks with Google Gemini advisory—designed for Bihar’s harvests and monsoon humidity.',
      primaryCta: 'Check Storage Risk',
      secondaryCta: 'Sell vs Store Calculator',
      voiceCta: 'Ask DanaSuraksha',
      cardOverline: 'Verified Reference Benchmarks',
      cardTitle: 'Safe Grain Moisture Targets',
      cardLink: 'Read the Grain Moisture Guide →',
      shortTerm: 'short-term',
      longTerm: 'long-term',
    },
    tools: {
      heading: 'Practical Post-Harvest Decision Tools',
      subheading:
        'Built for mobile use in the field, mandi, or village godown—fast, clear, and transparent.',
      riskTitle: 'AI Storage Risk Checker',
      riskDesc:
        'Check crop moisture against verified benchmarks and get practical Google Gemini storage advice.',
      calcTitle: 'Sell vs Store Calculator',
      calcDesc:
        'Compare selling at harvest vs storing after drying, bag costs, weight loss, and loan interest.',
      maizeTitle: 'Bihar Maize Storage Guide',
      maizeDesc:
        'Protect Rabi and Kharif maize in Koshi & Seemanchal from mold, aflatoxin, and weevils.',
      moistureTitle: 'Grain Moisture Guide',
      moistureDesc:
        'Safe moisture limits for maize, wheat, and paddy/rice plus village testing tips.',
    },
    checklist: {
      badge: 'Interactive Field Checklist',
      heading: 'Your Grain Storage Checklist',
      subheading:
        'Tick off each step before sealing bags or stacking grain. Your progress is saved on this phone automatically.',
      completedLabel: 'completed',
      resetBtn: 'Reset checklist',
      whyMatters: 'Why this matters:',
      items: [
        {
          id: 'check-moisture',
          title: 'Check grain moisture with an appropriate instrument',
          why: 'Visual or hand-bite guesses can miss hidden moisture inside kernels; a calibrated meter at your mandi, PACS, or FPO gives a reliable reading.',
        },
        {
          id: 'dry-adequately',
          title: 'Dry grain adequately before bagging',
          why: 'Storing grain above safe moisture (e.g., >12%–13% for maize/wheat) triggers heating, mold growth, and insect multiplication.',
        },
        {
          id: 'clean-area',
          title: 'Clean and dry the storage area thoroughly',
          why: 'Old grain dust and cracks harbor weevil eggs and Khapra beetle larvae that quickly infest fresh harvest.',
        },
        {
          id: 'elevate-grain',
          title: 'Keep grain away from damp floors and walls',
          why: 'Placing sacks on 15 cm wooden pallets and 45–60 cm from walls prevents ground moisture from wicking into bottom bags.',
        },
        {
          id: 'inspect-regularly',
          title: 'Inspect regularly for insects and visible mould',
          why: 'Checking every 15 days on dry afternoons catches warm spots, webbing, or musty odors early before an entire stack spoils.',
        },
        {
          id: 'seek-testing',
          title: 'Seek appropriate testing if contamination is suspected',
          why: 'AI or visual checks cannot confirm aflatoxin or chemical safety—if you see mold, discoloration, or sour smell, contact your local KVK or accredited lab.',
        },
      ],
    },
    saved: {
      heading: 'My Previous Assessments',
      subheading:
        'Your recent Risk Checker results are saved locally on this device—no login needed.',
      empty:
        'No saved assessments yet. Run a check in the AI Storage Risk Checker and it will appear here automatically.',
      clearAll: 'Clear history',
      moistureLabel: 'Moisture',
      durationLabel: 'Duration',
      openChecker: 'New Assessment',
    },
    journey: {
      badge: 'Illustrative Scenario (Sample Journey)',
      heading: 'How a Rabi Maize Farmer in Purnia Uses DanaSuraksha AI',
      note: 'Note: This is an illustrative walkthrough showing how the tools work together—not a fabricated testimonial.',
      link: 'Read Full Loss Prevention Checklist →',
      steps: [
        {
          step: 'Step 1 · Harvest & Moisture Check',
          title: '15.5% Moisture Detected in May',
          body: 'Freshly shelled Rabi maize is tested at a local meter at 15.5%. The Risk Checker flags HIGH RISK because safe long-term maize storage requires ≤ 12%–13%.',
        },
        {
          step: 'Step 2 · Sun-Drying & Hermetic Bagging',
          title: 'Dried to 12.0% Before Monsoon',
          body: 'The farmer sun-dries maize in thin 4 cm layers on a clean tarpaulin, cools it in shade, and seals it in hermetic bags raised on wooden pallets.',
        },
        {
          step: 'Step 3 · Financial Planning',
          title: 'Comparing Costs in Sell vs Store',
          body: 'Using the Sell vs Store Calculator, the farmer sees the exact break-even price needed after bag costs and loan interest before deciding.',
        },
      ],
    },
    trust: {
      title: 'Verified Benchmarks + Transparent AI Guidance',
      body: 'Moisture benchmarks are grounded in FAO, ICAR, and FCI post-harvest references. Farmer-entered measurements and Gemini AI suggestions are always clearly separated.',
      compact:
        'Verified FAO/ICAR/FCI benchmarks are shown separately from farmer inputs and Gemini AI suggestions.',
      contaminationWarning:
        'Important: An AI text assessment cannot confirm aflatoxin or food safety. If mold, heating, or contamination is suspected, seek testing at your local KVK or accredited laboratory.',
    },
    footer: {
      tagline:
        'Practical, science-grounded post-harvest grain storage guidance built for Bihar’s maize, wheat, and rice farmers.',
      toolsHeading: 'Decision Tools',
      guidesHeading: 'Bihar Storage Guides',
      trustHeading: 'Project & Trust',
      disclaimer:
        'Educational advisory tool. Always verify MSP procurement norms, lab testing, and pest treatments with your local KVK or PACS.',
      copyright: 'DanaSuraksha AI. Built for Bihar agricultural resilience.',
      poweredBy: 'Verified post-harvest benchmarks & Google Gemini.',
    },
  },
  hi: {
    brandSub: 'बिहार अनाज भंडारण सलाहकार',
    nav: {
      home: 'मुख्य पृष्ठ',
      riskChecker: 'जोखिम जाँच',
      calculator: 'बेचें या रखें',
      maizeGuide: 'मक्का गाइड',
      moistureGuide: 'नमी गाइड',
      lossPrevention: 'नुकसान रोकथाम',
      about: 'हमारे बारे में',
      cta: 'अनाज जाँचें',
      askVoice: 'दानासुरक्षा से पूछें',
    },
    hero: {
      badge: 'बिहार के मक्का, गेहूँ और धान किसानों के लिए',
      title: 'कटाई के बाद हर क्विंटल अनाज सुरक्षित रखें। सही भंडारण, बेहतर कमाई।',
      subtitle:
        'दानासुरक्षा AI प्रमाणित FAO, ICAR और FCI नमी मानकों को Google Gemini की व्यावहारिक सलाह के साथ जोड़ता है—ताकि बिहार के किसान मानसून की नमी, फफूंदी और कीड़ों से अपना अनाज बचा सकें।',
      primaryCta: 'भंडारण जोखिम जाँचें',
      secondaryCta: 'बेचें या रखें कैलकुलेटर',
      voiceCta: 'दानासुरक्षा से पूछें',
      cardOverline: 'प्रमाणित संदर्भ मानक',
      cardTitle: 'अनाज की सुरक्षित नमी सीमा',
      cardLink: 'अनाज नमी गाइड पढ़ें →',
      shortTerm: 'कम समय',
      longTerm: 'लंबा समय',
    },
    tools: {
      heading: 'कटाई के बाद सही निर्णय लेने के आसान टूल',
      subheading:
        'खेत, मंडी या गाँव के गोदाम में मोबाइल पर आसानी से चलाने के लिए बनाया गया—तेज़, सरल और भरोसेमंद।',
      riskTitle: 'AI भंडारण जोखिम जाँच',
      riskDesc:
        'अपने अनाज की नमी और भंडारण के तरीके की जाँच करें और Google Gemini से व्यावहारिक सलाह पाएं।',
      calcTitle: 'बेचें या रखें कैलकुलेटर',
      calcDesc:
        'सुखाने, बोरी/गोदाम, वजन घटने और ब्याज के खर्च के बाद कटाई पर बेचने बनाम रखने का मुनाफा देखें।',
      maizeTitle: 'बिहार मक्का भंडारण गाइड',
      maizeDesc:
        'कोसी और सीमांचल में रबी व खरीफ मक्का को फफूंदी, एफ्लाटॉक्सिन और घुन से बचाने के उपाय।',
      moistureTitle: 'अनाज नमी गाइड',
      moistureDesc:
        'मक्का, गेहूँ और धान/चावल की सुरक्षित नमी सीमा और गाँव में नमी जाँचने के तरीके।',
    },
    checklist: {
      badge: 'आपकी भंडारण तैयारी सूची',
      heading: 'आपकी अनाज भंडारण चेकलिस्ट',
      subheading:
        'अनाज बोरी में भरने या रखने से पहले हर कदम पर टिक लगाएं। आपकी प्रगति इसी फोन में सुरक्षित रहेगी।',
      completedLabel: 'पूर्ण',
      resetBtn: 'सूची रीसेट करें',
      whyMatters: 'यह क्यों ज़रूरी है:',
      items: [
        {
          id: 'check-moisture',
          title: 'उचित नमी मापक यंत्र (मॉइस्चर मीटर) से अनाज की नमी जाँचें',
          why: 'सिर्फ हाथ या दाँत से दबाकर देखने से अंदर की नमी का सही अंदाज़ा नहीं मिलता; मंडी, पैक्स (PACS) या FPO में मीटर से सही जाँच होती है।',
        },
        {
          id: 'dry-adequately',
          title: 'भंडारण से पहले अनाज को अच्छी तरह सुखाएं',
          why: 'सुरक्षित सीमा (जैसे मक्का/गेहूँ में 12%–13%) से अधिक नमी होने पर अनाज गर्म होने, फफूंदी लगने और कीड़े बढ़ने का खतरा रहता है।',
        },
        {
          id: 'clean-area',
          title: 'भंडारण कमरे या गोदाम को अच्छी तरह साफ और सूखा करें',
          why: 'पुरानी धूल और दीवार की दरारों में घुन व खपरा भृंग के अंडे छिपे रहते हैं, जो नए अनाज को जल्दी खराब करते हैं।',
        },
        {
          id: 'elevate-grain',
          title: 'अनाज को सीलन वाले फर्श और दीवारों से दूर रखें',
          why: 'बोरियों को जमीन से 15 सेमी ऊँचे लकड़ी के पटरे (पैलेट) पर और दीवार से 45–60 सेमी दूर रखने से नीचे की नमी अनाज में नहीं चढ़ती।',
        },
        {
          id: 'inspect-regularly',
          title: 'कीड़ों और दिखने वाली फफूंदी के लिए नियमित जाँच करें',
          why: 'हर 15 दिन में सूखी दोपहर के समय जाँच करने से गर्माहट, जाला या सीलन की गंध समय रहते पकड़ में आ जाती है।',
        },
        {
          id: 'seek-testing',
          title: 'खराबी या फफूंदी का संदेह हो तो उचित प्रयोगशाला जाँच कराएं',
          why: 'AI या आँखों से देखकर एफ्लाटॉक्सिन या खाद्य सुरक्षा की पुष्टि नहीं हो सकती; संदेह होने पर कृषि विज्ञान केंद्र (KVK) या मान्यता प्राप्त लैब से जाँच कराएं।',
        },
      ],
    },
    saved: {
      heading: 'मेरी पिछली जाँचें',
      subheading:
        'आपकी हाल की जोखिम जाँच के परिणाम इसी फोन में सुरक्षित हैं—किसी लॉगिन की ज़रूरत नहीं।',
      empty:
        'अभी कोई पुरानी जाँच सुरक्षित नहीं है। AI भंडारण जोखिम जाँच चलाएं, परिणाम यहाँ अपने आप दिखेंगे।',
      clearAll: 'इतिहास मिटाएं',
      moistureLabel: 'नमी',
      durationLabel: 'अवधि',
      openChecker: 'नई जाँच करें',
    },
    journey: {
      badge: 'उदाहरण परिदृश्य (नमूना यात्रा)',
      heading: 'पूर्णिया के एक रबी मक्का किसान दानासुरक्षा AI का उपयोग कैसे करते हैं',
      note: 'नोट: यह केवल समझाने के लिए एक उदाहरण यात्रा है—यह कोई गढ़ा हुआ प्रमाणपत्र या दावा नहीं है।',
      link: 'नुकसान रोकथाम की पूरी सूची पढ़ें →',
      steps: [
        {
          step: 'कदम 1 · कटाई और नमी की जाँच',
          title: 'मई में 15.5% नमी पाई गई',
          body: 'तुरंत निकाले गए रबी मक्का की नमी स्थानीय मीटर पर 15.5% निकली। जोखिम जाँच टूल ने इसे "उच्च जोखिम" बताया क्योंकि सुरक्षित भंडारण के लिए ≤ 12%–13% नमी चाहिए।',
        },
        {
          step: 'कदम 2 · धूप में सुखाना और हर्मेटिक बोरी',
          title: 'मानसून से पहले 12.0% तक सुखाया',
          body: 'किसान ने साफ तिरपाल पर 4 सेमी पतली परत में मक्का सुखाया, छाया में ठंडा किया और लकड़ी के पटरे पर रखी हवाबंद (हर्मेटिक) बोरियों में भरा।',
        },
        {
          step: 'कदम 3 · आर्थिक तुलना',
          title: 'बेचें या रखें कैलकुलेटर से हिसाब',
          body: 'बोरी, सुखाने और कर्ज के ब्याज को जोड़कर किसान ने सही ब्रेक-ईवन भाव देखा, ताकि बिना अंदाज़े के सही फैसला ले सकें।',
        },
      ],
    },
    trust: {
      title: 'प्रमाणित मानक + पारदर्शी AI सलाह',
      body: 'अनाज की नमी के मानक FAO, ICAR और FCI के संदर्भों पर आधारित हैं। किसान द्वारा दी गई जानकारी और Google Gemini के सुझाव हमेशा अलग दिखाए जाते हैं।',
      compact:
        'प्रमाणित FAO/ICAR/FCI मानक, किसान के इनपुट और Gemini AI सुझाव अलग-अलग दिखाए गए हैं।',
      contaminationWarning:
        'ज़रूरी चेतावनी: AI टेक्स्ट जाँच एफ्लाटॉक्सिन या खाद्य सुरक्षा की पुष्टि नहीं करती। फफूंदी, बदबू या खराबी का संदेह हो तो अपने नज़दीकी KVK या लैब में जाँच कराएं।',
    },
    footer: {
      tagline:
        'बिहार के मक्का, गेहूँ और धान किसानों के लिए व्यावहारिक, विज्ञान-आधारित अनाज भंडारण सलाह।',
      toolsHeading: 'निर्णय टूल',
      guidesHeading: 'बिहार भंडारण गाइड',
      trustHeading: 'परियोजना और भरोसा',
      disclaimer:
        'यह एक शैक्षिक सलाह टूल है। MSP खरीद मानक, लैब जाँच और कीटनाशक उपयोग की पुष्टि हमेशा अपने नज़दीकी KVK या पैक्स (PACS) से करें।',
      copyright: 'दानासुरक्षा AI। बिहार के किसानों की मदद के लिए निर्मित।',
      poweredBy: 'प्रमाणित भंडारण मानक और Google Gemini द्वारा संचालित।',
    },
  },
};
