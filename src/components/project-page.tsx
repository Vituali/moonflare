import Link from "next/link";
import type { Dictionary, Project } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { homePath, projectPath } from "@/lib/i18n";
import { SiteHeaderI18n } from "./site-header-i18n";
import { SiteFooterI18n } from "./site-footer-i18n";

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="space-y-4 rounded border border-dark-outline-variant bg-dark-surface-card p-6 md:p-8">
      <h2 className="font-display text-xl font-medium tracking-[-0.015em] text-dark-on-surface">
        {title}
      </h2>
      <ul className="prose-list space-y-2.5 text-[15px] leading-7 text-dark-on-surface-variant">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectPageContent({
  locale,
  dict,
  project,
}: {
  locale: Locale;
  dict: Dictionary;
  project: Project;
}) {
  const { ui } = dict;
  const home = homePath(locale);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <SiteHeaderI18n locale={locale} dict={dict} currentPath={projectPath(locale, project.slug)} />

      <main id="content" className="flex-1 tech-grid">
        <div className="mx-auto max-w-4xl px-6 md:px-12 py-16 md:py-24">
          <Link
            href={`${home}#projects`}
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] uppercase text-dark-on-surface-variant hover:text-moonflare-red-bright transition-colors"
          >
            {ui.backToProjects}
          </Link>

          <header className="mt-8 border-b border-dark-outline-variant pb-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs px-2.5 py-1 rounded bg-dark-surface-elevated text-dark-on-surface border border-dark-outline-variant">
                {project.statusLabel}
              </span>
              <span className="font-mono text-xs px-2.5 py-1 rounded bg-moonflare-red-dim/40 text-moonflare-red-bright border border-moonflare-red/30">
                {project.visibilityLabel}
              </span>
              <span className="font-mono text-xs text-dark-on-surface-variant">
                {project.domains.join(" · ")}
              </span>
            </div>

            <h1 className="mt-5 font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.025em] text-dark-on-surface text-balance">
              {project.title}
            </h1>
            <p className="mt-4 font-body text-base sm:text-lg leading-7 text-dark-on-surface-variant text-pretty">
              {project.summary}
            </p>

            {project.links && project.links.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded border border-dark-outline bg-dark-surface-card hover:border-moonflare-red px-4 py-2 font-mono text-xs tracking-[0.06em] uppercase text-dark-on-surface transition-colors"
                  >
                    <span>{l.label}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}

            {project.evidenceNote && (
              <p className="mt-6 rounded border border-dark-outline-variant bg-dark-surface-low px-4 py-3 text-sm text-dark-on-surface-variant">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-moonflare-red-bright mr-2">
                  {ui.evidenceNote}
                </span>
                {project.evidenceNote}
              </p>
            )}
          </header>

          <div className="mt-10 space-y-6">
            <section className="space-y-3 rounded border border-dark-outline-variant bg-dark-surface-card p-6 md:p-8">
              <h2 className="font-display text-xl font-medium tracking-[-0.015em] text-dark-on-surface">
                {ui.context}
              </h2>
              <p className="font-body text-[15px] leading-7 text-dark-on-surface-variant">{project.context}</p>
            </section>

            <section className="space-y-3 rounded border border-dark-outline-variant bg-dark-surface-card p-6 md:p-8">
              <h2 className="font-display text-xl font-medium tracking-[-0.015em] text-dark-on-surface">
                {ui.problem}
              </h2>
              <p className="font-body text-[15px] leading-7 text-dark-on-surface-variant">{project.problem}</p>
            </section>

            <Block title={ui.constraints} items={project.constraints} />
            <Block title={ui.architecture} items={project.architecture} />
            <Block title={ui.decisions} items={project.decisions} />
            <Block title={ui.implementation} items={project.implementation} />
            <Block title={ui.challenges} items={project.challenges} />
            <Block title={ui.outcomes} items={project.outcomes} />
            <Block title={ui.lessons} items={project.lessons} />

            <section className="space-y-4 border-t border-dark-outline-variant pt-8">
              <h2 className="font-mono text-xs tracking-[0.1em] uppercase text-moonflare-red-bright">
                {ui.stack}
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-dark-outline-variant bg-dark-surface-card px-3 py-1 font-mono text-xs text-dark-on-surface-variant"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      <SiteFooterI18n dict={dict} />
    </div>
  );
}
