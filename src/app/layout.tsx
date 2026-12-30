import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muazam Ali | AI/ML Developer & Generative AI Engineer",
  description:
    "AI/ML developer in Lahore building intelligent applications with Python, FastAPI, LLMs, RAG pipelines, and computer vision. Explore Magic Fill, experience, and projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
