import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { siteConfig } from "@/content/site";
import { CriticalReadinessLoader } from "@/components/layout/critical-readiness-loader";
import { RouteTransitionProvider } from "@/components/navigation/route-transition-provider";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const socialImageUrl = new URL("/images/og-home.jpg", siteConfig.url).toString();

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { absolute: siteConfig.seo.title },
  description: siteConfig.seo.description,
  applicationName: siteConfig.applicationName,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: siteConfig.seo.keywords,
  alternates: {
    canonical: `${siteConfig.url}/`,
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: `${siteConfig.url}/`,
    siteName: siteConfig.name,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [{ url: socialImageUrl, width: 1200, height: 630, alt: `Portrait of ${siteConfig.name} beside the name` }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [{ url: socialImageUrl, width: 1200, height: 630, alt: `Portrait of ${siteConfig.name} beside the name` }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    address: false,
    email: false,
    telephone: false,
  },
  category: "technology",
  classification: "Portfolio",
  referrer: "origin-when-cross-origin",
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={siteConfig.language}
      className={`${inter.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden bg-background text-foreground selection:bg-foreground selection:text-background">
        <CriticalReadinessLoader />
        <RouteTransitionProvider>{children}</RouteTransitionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
