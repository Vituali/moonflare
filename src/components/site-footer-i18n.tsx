import { site } from "@/lib/content";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";

export function SiteFooterI18n({ dict }: { locale?: Locale; dict: Dictionary }) {
  return (
    <footer className="border-t border-dark-outline-variant bg-dark-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <span className="font-mono text-xs tracking-[0.06em] text-dark-on-surface-variant">
          © {new Date().getFullYear()} {site.name}. {dict.ui.footerBuiltBy}
        </span>
        <div className="flex items-center gap-6">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs tracking-[0.06em] text-dark-on-surface-variant hover:text-dark-on-surface transition-colors"
          >
            GitHub
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs tracking-[0.06em] text-dark-on-surface-variant hover:text-dark-on-surface transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="#top"
            className="font-mono text-xs tracking-[0.08em] text-moonflare-red-bright hover:text-dark-on-surface transition-colors"
          >
            {dict.ui.footerTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
