import type { Metadata } from "next";
import { Geist_Mono, Inter_Tight } from "next/font/google";
import { site } from "@/content";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { JsonLd } from "@/lib/json-ld";
import "./globals.css";

const display = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-display",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.seoTitle,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: `${site.url}/` },
  // Off until the site moves to its own domain (see site.indexable).
  robots: site.indexable ? undefined : { index: false, follow: true },
  keywords: [
    "software development company Malaysia",
    "custom software development Malaysia",
    "digital transformation Malaysia",
    "data platform Malaysia",
    "operational dashboard Malaysia",
    "plantation management system Malaysia",
    "GIS mapping Malaysia",
    "software development company Sarawak",
    "systems provider Sarawak",
    "digital transformation Sarawak",
    "Kuching software company",
    "GIS mapping Sarawak",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.seoTitle,
    description: site.description,
    locale: "en_MY",
    images: [{ url: `${site.url}/og.jpg`, width: 1200, height: 630, alt: site.seoTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.seoTitle,
    description: site.description,
    images: [`${site.url}/og.jpg`],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: site.legalName,
            alternateName: site.name,
            url: site.url,
            logo: `${site.url}/icon.svg`,
            slogan: site.tagline,
            description: site.description,
            areaServed: [
              { "@type": "Country", name: "Malaysia" },
              { "@type": "State", name: "Sarawak" },
            ],
            address: { "@type": "PostalAddress", addressRegion: "Sarawak", addressCountry: "MY" },
            knowsAbout: [
              "Custom software development",
              "Digital transformation",
              "Operational dashboards",
              "Geospatial and GIS platforms",
              "Plantation management systems",
              "Asset monitoring",
            ],
          }}
        />
        <SiteHeader />
        <main className="flex-1 pt-[74px]">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
