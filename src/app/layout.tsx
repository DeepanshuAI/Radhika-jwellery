import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppFAB } from '@/components/WhatsAppFAB';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import NextTopLoader from 'nextjs-toploader';
import { absoluteUrl, pageMetadata, safeJsonLd, siteOrigin } from '@/lib/site-config';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Gold, Bridal & Diamond Jewellery Collections',
    description:
      'Explore jewellery collections from Radhika Jewellery. Browse rings, earrings, necklaces and bridal designs, then enquire about a piece on WhatsApp.',
    path: '/',
  }),
  metadataBase: siteOrigin,
  title: {
    default: 'Gold, Bridal & Diamond Jewellery Collections',
    template: '%s | Radhika Jewellery',
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Radhika Jewellery',
  ...(absoluteUrl('/') ? { url: absoluteUrl('/') } : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <head>
        <meta
          name="google-site-verification"
          content="oTFy51HrtVRxUPB8kfpuJFMPWsEjZncO0Xk5oqWN_CY"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(organizationSchema) }}
        />
      </head>
      <body className="antialiased">
        <NextTopLoader 
          color="#C6A15B" 
          initialPosition={0.08} 
          crawlSpeed={200} 
          height={2} 
          crawl={true} 
          showSpinner={false} 
          easing="ease" 
          speed={200} 
          shadow="0 0 10px #C6A15B,0 0 5px #C6A15B" 
        />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppFAB />
        <MobileBottomNav />
      </body>
    </html>
  );
}
