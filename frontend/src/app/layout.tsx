import type { Metadata } from "next";
import { Fraunces, Public_Sans } from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { OrganizationJsonLd } from "@/components/json-ld";
import { business } from "@/content/site-data";

const bodyFont = Public_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const headingFont = Fraunces({
  variable: "--font-heading",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.reliablemedicalservices.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${business.shortName} | Home Health Care in Chicagoland, IL`,
    template: `%s | ${business.shortName}`,
  },
  description: business.description,
  openGraph: {
    title: `${business.shortName} | Home Health Care in Chicagoland, IL`,
    description: business.description,
    url: siteUrl,
    siteName: business.shortName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${business.shortName} | Home Health Care in Chicagoland, IL`,
    description: business.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${headingFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <OrganizationJsonLd />
        {/* reducedMotion="user" auto-disables all Motion animations for anyone with
            prefers-reduced-motion set, site-wide, without touching every component. */}
        <MotionConfig reducedMotion="user">
          <TooltipProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </TooltipProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
