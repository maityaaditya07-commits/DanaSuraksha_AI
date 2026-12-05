# DanaSuraksha AI

Practical, science-grounded post-harvest grain storage guidance, moisture risk checks, voice Q&A, and sell-vs-store financial planning for Bihar farmers.

## Features
- **Bilingual Experience (English & हिंदी)**: Instant language toggle persisted across all pages and tools.
- **Voice & Text Assistant ("Ask DanaSuraksha")**: Browser speech-to-text and text-to-speech support in Hindi and English with manual text fallback.
- **AI Storage Risk Checker** (`/ai-storage-risk-checker`): Combines deterministic FAO/ICAR/FCI moisture thresholds with practical advisory and local assessment history.
- **Sell vs Store Calculator** (`/sell-vs-store-calculator`): Calculates break-even future price after drying, bags/godown rent, weight loss, and credit cost.
- **Interactive Grain Storage Checklist**: 6-step field readiness checklist saved locally on the farmer's device.
- **Connective Gemini Help Icon**: Quick external link for farmers who want deeper explanations on Gemini.
- **SEO-Optimized Bihar Storage Guides**:
  - [Homepage](/)
  - [Maize Storage Guide](/maize-storage-guide)
  - [Grain Moisture Guide](/grain-moisture-guide)
  - [Post-Harvest Loss Prevention](/post-harvest-loss-prevention)
  - [About Us](/about)
- **Technical SEO**: Server-rendered metadata, canonical URLs, Open Graph, Schema.org JSON-LD, `/sitemap.xml`, and `/robots.txt`.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and add your API key (optional—structured verified fallback works offline without a key):
   ```bash
   cp .env.example .env.local
   ```
3. Run tests, typecheck, and dev server:
   ```bash
   npm test
   npx tsc --noEmit
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Google Cloud Run Deployment

Build and deploy directly from source using Google Cloud CLI:

```bash
gcloud run deploy danasuraksha-ai \
  --source . \
  --region asia-south1 \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=your_api_key_here,NEXT_PUBLIC_SITE_URL=https://your-service-url.a.run.app
```
