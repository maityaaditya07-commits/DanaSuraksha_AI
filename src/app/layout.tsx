import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { LanguageProvider } from '@/context/LanguageContext';
import { VoiceProvider } from '@/context/VoiceContext';
import { getSiteUrl, SITE_NAME } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${SITE_NAME} — AI Grain Storage & Post-Harvest Advisory for Bihar Farmers`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Practical, science-grounded grain storage guidance, moisture risk checks, and sell-vs-store financial planning for Bihar maize, wheat, and rice farmers.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-cream-50 text-[#1a241e] antialiased">
        <LanguageProvider>
          <VoiceProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-forest-900 focus:px-4 focus:py-2 focus:text-cream-50"
            >
              Skip to main content
            </a>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </VoiceProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
