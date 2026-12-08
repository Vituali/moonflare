import Link from "next/link";
import { SiteHeaderI18n } from "@/components/site-header-i18n";
import { SiteFooterI18n } from "@/components/site-footer-i18n";
import type { Locale } from "@/lib/i18n";
import { homePath } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";

export function NotFoundPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.ui;
  return (
    <div id="top" className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <SiteHeaderI18n locale={locale} dict={dict} />
      <main id="content" className="flex-1 tech-grid mx-auto flex w-full max-w-7xl flex-col items-start justify-center px-6 md:px-12 py-24">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-moonflare-red-bright">{t.notFoundCode}</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-dark-on-surface">{t.notFoundTitle}</h1>
        <p className="mt-4 max-w-xl font-body text-dark-on-surface-variant">{t.notFoundDesc}</p>
        <Link
          href={homePath(locale)}
          className="mt-8 inline-flex rounded bg-moonflare-red hover:bg-moonflare-red-dim px-5 py-3 font-mono text-xs uppercase tracking-[0.08em] text-on-moonflare transition-colors"
        >
          {t.backHome}
        </Link>
      </main>
      <SiteFooterI18n locale={locale} dict={dict} />
    </div>
  );
}
