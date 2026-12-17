import type { MetadataRoute } from "next";
import { getDictionary } from "@/lib/dictionaries";
import { absoluteUrl, projectPath, homePath } from "@/lib/i18n";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const slugs = getDictionary("pt").projects.map((p) => p.slug);
  const entries: MetadataRoute.Sitemap = [];

  const homeAlts = {
    languages: {
      "pt-BR": absoluteUrl(homePath("pt")),
      en: absoluteUrl(homePath("en")),
    },
  };
  entries.push({ url: absoluteUrl(homePath("pt")), lastModified: now, changeFrequency: "monthly", priority: 1, alternates: homeAlts });
  entries.push({ url: absoluteUrl(homePath("en")), lastModified: now, changeFrequency: "monthly", priority: 0.9, alternates: homeAlts });

  for (const slug of slugs) {
    const alts = {
      languages: {
        "pt-BR": absoluteUrl(projectPath("pt", slug)),
        en: absoluteUrl(projectPath("en", slug)),
      },
    };
    entries.push({ url: absoluteUrl(projectPath("pt", slug)), lastModified: now, changeFrequency: "monthly", priority: 0.8, alternates: alts });
    entries.push({ url: absoluteUrl(projectPath("en", slug)), lastModified: now, changeFrequency: "monthly", priority: 0.8, alternates: alts });
  }

  return entries;
}
