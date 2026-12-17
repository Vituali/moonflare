import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { getDictionary } from "@/lib/dictionaries";
import { absoluteUrl, alternatePaths } from "@/lib/i18n";
import { JsonLd, profilePageSchema } from "@/lib/jsonld";

const dict = getDictionary("en");
const alts = alternatePaths("/");

export const metadata: Metadata = {
  alternates: {
    canonical: absoluteUrl(alts.en),
    languages: { "pt-BR": absoluteUrl(alts["pt-BR"]), en: absoluteUrl(alts.en), "x-default": absoluteUrl(alts["x-default"]) },
  },
};

export default function HomeEn() {
  return (
    <>
      <JsonLd data={profilePageSchema("en", dict.meta.homeDescription)} />
      <HomePage locale="en" dict={dict} />
    </>
  );
}
