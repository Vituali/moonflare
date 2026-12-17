import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "../globals.css";
import { site } from "@/lib/content";
import { getDictionary } from "@/lib/dictionaries";
import { absoluteUrl, alternatePaths, ogImagePath } from "@/lib/i18n";
import { JsonLd, personSchema, websiteSchema } from "@/lib/jsonld";

const display = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const body = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "600"] });
const mono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], weight: ["400", "500"] });

const dict = getDictionary("en");
const alts = alternatePaths("/");

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: { default: dict.meta.homeTitle, template: `%s — ${site.name}` },
  description: dict.meta.homeDescription,
  alternates: {
    canonical: absoluteUrl(alts.en),
    languages: { "pt-BR": absoluteUrl(alts["pt-BR"]), en: absoluteUrl(alts.en), "x-default": absoluteUrl(alts["x-default"]) },
  },
  openGraph: {
    type: "website",
    url: absoluteUrl(alts.en),
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
    siteName: site.name,
    locale: "en_US",
    alternateLocale: ["pt_BR"],
    images: [{ url: absoluteUrl(ogImagePath("en")), width: 1200, height: 630, alt: "Moonflare Development" }],
  },
  twitter: { card: "summary_large_image", title: dict.meta.homeTitle, description: dict.meta.homeDescription, images: [absoluteUrl(ogImagePath("en"))] },
  manifest: "/manifest.webmanifest",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  // Add Search Console / Bing verification tokens in metadata.verification when available (do not invent tokens).
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#09090B", colorScheme: "dark" };

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="bg-dark-surface text-dark-on-surface font-body antialiased selection:bg-moonflare-red selection:text-on-moonflare">
        <JsonLd data={[personSchema(), websiteSchema("en")]} />
        <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-dark-surface-card focus:border focus:border-moonflare-red focus:px-4 focus:py-2 focus:text-dark-on-surface">
          {dict.ui.skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
