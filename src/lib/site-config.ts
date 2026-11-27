import type { Metadata } from 'next';

function normalizeOrigin(value: string | undefined): URL | undefined {
  if (!value) return undefined;

  try {
    const url = new URL(value.includes('://') ? value : `https://${value}`);
    return ['http:', 'https:'].includes(url.protocol) ? new URL(url.origin) : undefined;
  } catch {
    return undefined;
  }
}

// Set SITE_URL to the canonical production origin when the Radhika domain is ready.
// Vercel's production URL is the fallback so previews never become canonical.
export const siteOrigin = normalizeOrigin(
  process.env.SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL,
);

export function absoluteUrl(path: string): string | undefined {
  return siteOrigin ? new URL(path, siteOrigin).toString() : undefined;
}

export function pageMetadata({
  title,
  description,
  path,
  image = '/images/hero/hero-main.jpg',
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    robots: noIndex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: 'Radhika Jewellery',
      locale: 'en_IN',
      url,
      images: [image],
    },
  };
}

export function safeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
