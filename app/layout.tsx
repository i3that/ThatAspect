import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://www.thataspect.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ThatAspect — Media Production & Holding Company",
    template: "%s · ThatAspect",
  },
  description:
    "ThatAspect is a modern media production and holding company building content, services, and family-owned ventures.",
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/assets/favicon.ico", type: "image/x-icon" }],
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "ThatAspect",
    title: "ThatAspect — Media Production & Holding Company",
    description:
      "ThatAspect is a modern media production and holding company building content, services, and family-owned ventures.",
    images: [{ url: "/assets/og.png", width: 1200, height: 630, alt: "ThatAspect" }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="min-h-dvh bg-[var(--color-bg)] text-[var(--color-fg)] antialiased">
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <div className="flex min-h-dvh flex-col">
          <Navbar />
          <main id="content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <SpeedInsights />
      </body>
    </html>
  );
}
