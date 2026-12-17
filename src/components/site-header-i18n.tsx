"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/content";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { homePath, switchLocalePath } from "@/lib/i18n";

export function SiteHeaderI18n({
  locale,
  dict,
  currentPath = homePath(locale),
}: {
  locale: Locale;
  dict: Dictionary;
  currentPath?: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const home = homePath(locale);
  const targetLocale: Locale = locale === "en" ? "pt" : "en";
  const switchedHref = switchLocalePath(currentPath, targetLocale);
  const primaryNavLabel = locale === "pt" ? "Navegação principal" : "Primary";
  const mobileNavLabel = locale === "pt" ? "Navegação móvel" : "Mobile navigation";
  const toggleMenuLabel =
    locale === "pt" ? "Abrir ou fechar menu de navegação" : "Toggle navigation menu";

  const navItems = [
    { href: `${home}#projects`, label: dict.ui.nav.projects },
    { href: `${home}#approach`, label: dict.ui.nav.approach },
    { href: `${home}#about`, label: dict.ui.nav.about },
    { href: `${home}#skills`, label: dict.ui.nav.skills },
    { href: `${home}#contact`, label: dict.ui.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-dark-surface/90 backdrop-blur-md border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between gap-6">
        <Link
          href={home}
          aria-label={dict.ui.homeAria}
          className="inline-flex items-center gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-moonflare-red"
        >
          <Image
            src="/logo-mark.svg"
            alt=""
            width={37}
            height={50}
            priority
            className="h-9 w-auto transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-display text-lg font-semibold tracking-tight text-dark-on-surface">
            moon<span className="text-moonflare-red">flare</span>
          </span>
        </Link>

        <nav aria-label={primaryNavLabel} className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-xs tracking-[0.08em] text-dark-on-surface-variant hover:text-dark-on-surface transition-colors uppercase"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.06em] text-dark-on-surface-variant hover:text-dark-on-surface border border-dark-outline-variant hover:border-dark-outline px-3 py-1.5 rounded transition-colors"
          >
            <span>{dict.ui.nav.github}</span>
            <span aria-hidden="true" className="text-xs leading-none">
              ↗
            </span>
          </a>

          <Link
            href={switchedHref}
            hrefLang={targetLocale === "en" ? "en" : "pt-BR"}
            aria-label={`${dict.ui.language}: ${targetLocale.toUpperCase()}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.08em] bg-dark-surface-card border border-dark-outline-variant hover:border-moonflare-red text-dark-on-surface px-3 py-1.5 rounded transition-colors uppercase"
          >
            {targetLocale.toUpperCase()}
          </Link>

          <button
            type="button"
            aria-label={toggleMenuLabel}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-dark-outline-variant bg-dark-surface-card text-dark-on-surface hover:border-moonflare-red transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label={mobileNavLabel}
          className="md:hidden border-t border-dark-outline-variant bg-dark-surface px-6 py-4 flex flex-col gap-3"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="font-mono text-xs tracking-[0.08em] uppercase text-dark-on-surface-variant hover:text-dark-on-surface py-1.5 transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="font-mono text-xs tracking-[0.08em] uppercase text-moonflare-red-bright py-1.5"
          >
            {dict.ui.nav.github} ↗
          </a>
        </nav>
      )}
    </header>
  );
}
