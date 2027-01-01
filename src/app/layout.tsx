import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import './refinements.css';
import SmoothScroll from '@/components/SmoothScroll';
import ScrollProgress from '@/components/ScrollProgress';
import AIChatWidget from '@/components/AIChatWidget';

const manrope = localFont({
  display: 'swap',
  src: [
    { path: '../../node_modules/@fontsource/manrope/files/manrope-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../../node_modules/@fontsource/manrope/files/manrope-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../../node_modules/@fontsource/manrope/files/manrope-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../../node_modules/@fontsource/manrope/files/manrope-latin-700-normal.woff2', weight: '700', style: 'normal' },
    { path: '../../node_modules/@fontsource/manrope/files/manrope-latin-800-normal.woff2', weight: '800', style: 'normal' },
  ],
});

export const metadata: Metadata = {
  title: 'Muazam Ali | AI/ML Developer & Generative AI Engineer',
  description: 'AI/ML developer in Lahore building intelligent applications with Python, FastAPI, LLMs, RAG pipelines, and computer vision. Explore Magic Fill, experience, and projects.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.className} antialiased text-[#D7E2EA]`}>
        <SmoothScroll>
          <ScrollProgress />
          <div className="portfolio-background" aria-hidden="true" />
          <div className="relative z-10 flex flex-col min-h-screen">
            {children}
          </div>
          <AIChatWidget />
        </SmoothScroll>
      </body>
    </html>
  );
}
