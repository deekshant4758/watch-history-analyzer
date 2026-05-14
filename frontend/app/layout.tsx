import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trakt Analyzer — Your Cinematic Legacy, Decoded",
  description: "Transform your Trakt watch history into stunning visual narratives.",
  openGraph: {
    title: "Trakt Analyzer",
    description: "Your cinematic legacy, decoded.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Hanken+Grotesk:wght@400;600;700&family=Space+Grotesk:wght@700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-background text-on-surface antialiased">{children}</body>
    </html>
  );
}
