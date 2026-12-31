import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import ParticleBackground from '@/components/ParticleBackground';
import SmoothScroll from '@/components/SmoothScroll';
import ScrollProgress from '@/components/ScrollProgress';
import AIChatWidget from '@/components/AIChatWidget';

const kanit = localFont({
  display: 'swap',
  src: [
    { path: '../../node_modules/@fontsource/kanit/files/kanit-latin-100-normal.woff2', weight: '100', style: 'normal' },
    { path: '../../node_modules/@fontsource/kanit/files/kanit-latin-200-normal.woff2', weight: '200', style: 'normal' },
    { path: '../../node_modules/@fontsource/kanit/files/kanit-latin-300-normal.woff2', weight: '300', style: 'normal' },
    { path: '../../node_modules/@fontsource/kanit/files/kanit-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../../node_modules/@fontsource/kanit/files/kanit-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../../node_modules/@fontsource/kanit/files/kanit-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../../node_modules/@fontsource/kanit/files/kanit-latin-700-normal.woff2', weight: '700', style: 'normal' },
    { path: '../../node_modules/@fontsource/kanit/files/kanit-latin-800-normal.woff2', weight: '800', style: 'normal' },
    { path: '../../node_modules/@fontsource/kanit/files/kanit-latin-900-normal.woff2', weight: '900', style: 'normal' },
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
      <body className={`${kanit.className} antialiased text-[#D7E2EA]`}>
        <SmoothScroll>
          <ScrollProgress />
          <ParticleBackground />
          <div className="relative z-10 flex flex-col min-h-screen">
            {children}
          </div>
          <AIChatWidget />
        </SmoothScroll>
      </body>
    </html>
  );
}
