# DanaSuraksha AI

Practical, science-grounded post-harvest grain storage guidance, AI risk checks, and sell-vs-store financial planning for Bihar farmers.

## Features
- **AI Storage Risk Checker** (`/ai-storage-risk-checker`): Combines deterministic FAO/ICAR/FCI moisture thresholds with Google Gemini (`gemini-2.5-flash`) practical advisory.
- **Sell vs Store Calculator** (`/sell-vs-store-calculator`): Calculates break-even future price after drying, bags/godown rent, weight loss, and credit cost.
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
2. Copy `.env.example` to `.env.local` and add your Google Gemini API key:
   ```bash
   cp .env.example .env.local
   ```
3. Run the development server:
   ```bash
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
  --set-env-vars GEMINI_API_KEY=your_gemini_api_key_here,NEXT_PUBLIC_SITE_URL=https://your-service-url.a.run.app
```

> Note: Ensure `public/` exists or is created if you add static assets; the `Dockerfile` uses Next.js `output: 'standalone'` listening on `PORT=8080`.
