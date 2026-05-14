import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trakt Analyzer API",
  description: "Backend API for Trakt Analyzer uploads, results, and share cards.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
