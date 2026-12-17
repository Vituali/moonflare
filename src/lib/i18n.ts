import type { Metadata } from "next";

export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

export const localeMeta: Record<Locale, { htmlLang: string; hreflang: string; ogLocale: string; label: string; flag: string }> = {
  pt: { htmlLang: "pt-BR", hreflang: "pt-BR", ogLocale: "pt_BR", label: "Português (BR)", flag: "🇧🇷" },
  en: { htmlLang: "en", hreflang: "en", ogLocale: "en_US", label: "English", flag: "🇺🇸" },
};

export function isLocale(v: string): v is Locale {
  return (locales as readonly string[]).includes(v);
}

export function homePath(locale: Locale) {
  return locale === "pt" ? "/" : "/en/";
}

export function projectPath(locale: Locale, slug: string) {
  return locale === "pt" ? `/projects/${slug}/` : `/en/projects/${slug}/`;
}

export function localizedPath(locale: Locale, path: string) {
  // path like "/" or "/projects/slug/" (canonical root path without locale prefix)
  if (locale === "pt") return path;
  if (path === "/") return "/en/";
  return `/en${path}`;
}

export function switchLocalePath(currentPath: string, targetLocale: Locale) {
  const normalized = currentPath.startsWith("/en/")
    ? currentPath.slice(3)
    : currentPath === "/en"
      ? "/"
      : currentPath || "/";
  return localizedPath(targetLocale, normalized.startsWith("/") ? normalized : `/${normalized}`);
}

export function alternatePaths(path: string) {
  // path is the root (pt-BR) path: "/" or "/projects/slug/"
  return {
    "pt-BR": path,
    en: path === "/" ? "/en/" : `/en${path}`,
    "x-default": path,
  } as const;
}

export function absoluteUrl(path: string) {
  return `https://moonflare.com.br${path}`;
}

export function ogImagePath(locale: Locale) {
  return locale === "pt" ? "/og.png" : "/og-en.png";
}

export function baseMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const alts = alternatePaths(path);
  const url = absoluteUrl(alts[locale === "pt" ? "pt-BR" : "en"]);
  const ogImage = absoluteUrl(ogImagePath(locale));
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        "pt-BR": absoluteUrl(alts["pt-BR"]),
        en: absoluteUrl(alts.en),
        "x-default": absoluteUrl(alts["x-default"]),
      },
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: "Moonflare Development",
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locale === "pt" ? [localeMeta.en.ogLocale] : [localeMeta.pt.ogLocale],
      images: [{ url: ogImage, width: 1200, height: 630, alt: "Moonflare Development" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
