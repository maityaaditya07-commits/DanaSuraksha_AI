import type { Metadata } from 'next';

export const SITE_NAME = 'DanaSuraksha AI';
export const SITE_TAGLINE = 'Practical Post-Harvest Grain Storage Guidance for Bihar Farmers';

export function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL || 'https://danasuraksha.ai';
  return url.replace(/\/$/, '');
}

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: 'website' | 'article';
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = 'website',
}: PageSeoOptions): Metadata {
  const siteUrl = getSiteUrl();
  const normalizedPath = path === '/' ? '' : path;
  const canonicalUrl = `${siteUrl}${normalizedPath}`;
  const fullTitle = path === '/' ? `${SITE_NAME} — ${title}` : `${title} | ${SITE_NAME}`;

  return {
    title: path === '/' ? { absolute: fullTitle } : title,
    description,
    keywords: [
      'Bihar grain storage',
      'post-harvest loss prevention',
      'maize storage Bihar',
      'grain moisture guide',
      'DanaSuraksha AI',
      ...keywords,
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type,
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
