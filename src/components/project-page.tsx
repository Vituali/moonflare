import Link from "next/link";
import { site } from "@/lib/content";
import type { Dictionary, Project } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { homePath, projectPath } from "@/lib/i18n";
import { SiteHeaderI18n } from "./site-header-i18n";
import { SiteFooterI18n } from "./site-footer-i18n";
import { SgpCaseStudy } from "./sgp-case-study";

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
  if (project.caseStudy) {
    return (
      <SgpCaseStudy locale={locale} dict={dict} project={project} caseStudy={project.caseStudy} />
    );
  }

  const { ui } = dict;
  const home = homePath(locale);
  const currentIndex = dict.projects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    currentIndex >= 0 ? dict.projects[(currentIndex + 1) % dict.projects.length] : undefined;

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

            {project.summaryMetrics && project.summaryMetrics.length > 0 && (
              <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {project.summaryMetrics.map((metric) => (
                  <div
                    key={`${metric.value}-${metric.label}`}
                    className="flex flex-col gap-1 rounded border border-dark-outline-variant bg-dark-surface-card p-4"
                  >
                    <dt className="order-2 font-body text-sm leading-5 text-dark-on-surface-variant">
                      {metric.label}
                    </dt>
                    <dd className="order-1 font-display text-2xl font-semibold tracking-[-0.02em] text-dark-on-surface">
                      {metric.value}
                    </dd>
                    {metric.note && (
                      <dd className="order-3 mt-0.5 font-body text-[13px] leading-5 text-dark-on-surface-variant/80">
                        {metric.note}
                      </dd>
                    )}
                  </div>
                ))}
              </dl>
            )}

            <div className="mt-5 flex flex-wrap gap-2" aria-label={ui.stack}>
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-dark-outline-variant bg-dark-surface-card px-3 py-1 font-mono text-xs text-dark-on-surface-variant"
                >
                  {tech}
                </span>
              ))}
            </div>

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

            {project.impact && (
              <section className="space-y-5 rounded border border-dark-outline-variant bg-dark-surface-card p-6 md:p-8">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-display text-xl font-medium tracking-[-0.015em] text-dark-on-surface">
                    {ui.impact}
                  </h2>
                  <span aria-hidden="true" className="mt-1 h-2 w-2 shrink-0 rounded-full bg-moonflare-red-bright" />
                </div>
                <p className="font-body text-[15px] leading-7 text-dark-on-surface-variant">
                  {project.impact.intro}
                </p>
                <div className="grid grid-cols-1 gap-6 border-t border-dark-outline-variant pt-5 md:grid-cols-2">
                  <div className="space-y-3">
                    <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-moonflare-red-bright">
                      {ui.manualSteps}
                    </h3>
                    <ol className="space-y-2 font-body text-[14px] leading-6 text-dark-on-surface-variant">
                      {project.impact.steps.map((step, index) => (
                        <li key={step} className="flex gap-2.5">
                          <span className="shrink-0 font-mono text-xs text-moonflare-red-bright">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-moonflare-red-bright">
                      {ui.exceptions}
                    </h3>
                    <ul className="space-y-2 font-body text-[14px] leading-6 text-dark-on-surface-variant">
                      {project.impact.exceptions.map((exception) => (
                        <li key={exception} className="flex gap-2.5">
                          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-moonflare-red" />
                          <span>{exception}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className="border-t border-dark-outline-variant pt-5 font-body text-[15px] leading-7 text-dark-on-surface">
                  {project.impact.closing}
                </p>
              </section>
            )}

            {project.milestones && project.milestones.length > 0 && (
              <section className="space-y-4 rounded border border-dark-outline-variant bg-dark-surface-card p-6 md:p-8">
                <h2 className="font-display text-xl font-medium tracking-[-0.015em] text-dark-on-surface">
                  {ui.timeline}
                </h2>
                <ol className="relative space-y-4 border-l border-dark-outline-variant pl-5">
                  {project.milestones.map((milestone) => (
                    <li key={`${milestone.date}-${milestone.text}`} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[25px] top-2 h-2 w-2 rounded-full bg-moonflare-red-bright"
                      />
                      <div className="font-mono text-xs tracking-[0.06em] uppercase text-moonflare-red-bright">
                        {milestone.date}
                      </div>
                      <p className="mt-1 font-body text-[15px] leading-7 text-dark-on-surface-variant">
                        {milestone.text}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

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

            {project.glossary && project.glossary.length > 0 && (
              <section className="space-y-4 rounded border border-dark-outline-variant bg-dark-surface-card p-6 md:p-8">
                <h2 className="font-display text-xl font-medium tracking-[-0.015em] text-dark-on-surface">
                  {ui.glossary}
                </h2>
                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {project.glossary.map((item) => (
                    <div key={item.term} className="rounded border border-dark-outline-variant bg-dark-surface-low p-4">
                      <dt className="font-mono text-xs uppercase tracking-[0.08em] text-moonflare-red-bright">
                        {item.term}
                      </dt>
                      <dd className="mt-1.5 font-body text-[14px] leading-6 text-dark-on-surface-variant">
                        {item.definition}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {project.tooling && project.tooling.length > 0 && (
              <section className="space-y-3 border-t border-dark-outline-variant pt-8">
                <h2 className="font-mono text-xs tracking-[0.1em] uppercase text-moonflare-red-bright">
                  {ui.supportingTools}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.tooling.map((tool) => (
                    <span
                      key={tool}
                      className="rounded border border-dark-outline-variant bg-dark-surface-card px-3 py-1 font-mono text-xs text-dark-on-surface-variant"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </section>
            )}

            <section className="mt-4 flex flex-col gap-5 rounded border border-dark-outline-variant bg-dark-surface-low p-6 md:flex-row md:items-center md:justify-between md:p-8">
              <div className="space-y-1.5">
                <h2 className="font-display text-xl font-medium tracking-[-0.015em] text-dark-on-surface">
                  {ui.projectCtaTitle}
                </h2>
                <p className="font-body text-[15px] leading-6 text-dark-on-surface-variant">
                  {ui.projectCtaText}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 rounded border border-moonflare-red/40 bg-dark-surface-card hover:border-moonflare-red px-4 py-2 font-mono text-xs tracking-[0.06em] uppercase text-dark-on-surface transition-colors"
                >
                  <span>{ui.projectCtaContact}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                {nextProject && nextProject.slug !== project.slug && (
                  <Link
                    href={projectPath(locale, nextProject.slug)}
                    className="inline-flex items-center gap-2 rounded border border-dark-outline bg-dark-surface-card hover:border-moonflare-red px-4 py-2 font-mono text-xs tracking-[0.06em] uppercase text-dark-on-surface transition-colors"
                  >
                    <span>{ui.nextProject}: {nextProject.title}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>

      <SiteFooterI18n dict={dict} />
    </div>
  );
}
