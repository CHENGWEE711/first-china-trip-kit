import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AttributionCapture } from "@/components/AttributionCapture";
import { Footer } from "@/components/Footer";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { Header } from "@/components/Header";
import { MetricoolAnalytics } from "@/components/MetricoolAnalytics";
import { inter, sourceSerif } from "@/app/fonts";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { isPreviewDeployment, isProductionDeployment } from "@/lib/runtime";
import "./globals.css";

const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  icons: { icon: "/brand/ctk-icon-ink.svg" },
  title: {
    default: `${siteConfig.name} | First-Time China Travel Guides`,
    template: `%s`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    title: `${siteConfig.name} | First-Time China Travel Guides`,
    description: siteConfig.description,
    url: absoluteUrl("/"),
    siteName: siteConfig.name,
    images: [
      {
        url: absoluteUrl(siteConfig.heroImage),
        width: 1600,
        height: 900,
        alt: "China travel planning essentials on a modern desk",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | First-Time China Travel Guides`,
    description: siteConfig.description,
    images: [absoluteUrl(siteConfig.heroImage)],
  },
  verification: isProductionDeployment && googleSiteVerification
    ? {
        google: googleSiteVerification,
      }
    : undefined,
  robots: isPreviewDeployment
    ? {
        index: false,
        follow: false,
        googleBot: { index: false, follow: false },
      }
    : undefined,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <AttributionCapture />
        <GoogleAnalytics />
        <MetricoolAnalytics />
        <Header />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
