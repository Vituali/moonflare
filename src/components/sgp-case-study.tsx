import Link from "next/link";
import { site } from "@/lib/content";
import type { Dictionary, Project, ProjectCaseStudy } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { homePath, projectPath } from "@/lib/i18n";
import { SiteHeaderI18n } from "./site-header-i18n";
import { SiteFooterI18n } from "./site-footer-i18n";

function SectionHeading({
  id,
  eyebrow,
  title,
}: {
  id: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-moonflare-red-bright">
        <span aria-hidden="true" className="h-px w-5 bg-moonflare-red/70" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-3 font-display text-2xl font-semibold tracking-[-0.025em] text-dark-on-surface text-balance sm:text-3xl md:text-[2.25rem] md:leading-[1.12]"
      >
        {title}
      </h2>
    </div>
  );
}

function ComparisonCard({
  label,
  subtitle,
  time,
  timeUnit,
  items,
  tone,
}: {
  label: string;
  subtitle: string;
  time: string;
  timeUnit: string;
  items: string[];
  tone: "before" | "after";
}) {
  const isAfter = tone === "after";

  return (
    <div
      className={`flex min-w-0 flex-col rounded-2xl border p-6 sm:p-7 lg:p-8 ${
        isAfter
          ? "border-moonflare-red/35 bg-dark-surface-card"
          : "border-dark-outline-variant/70 bg-dark-surface-low/70"
      }`}
    >
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <h3
          className={`font-mono text-xs uppercase tracking-[0.14em] ${
            isAfter ? "text-moonflare-red-bright" : "text-dark-on-surface-variant"
          }`}
        >
          {label}
        </h3>
        <span aria-hidden="true" className="text-dark-outline">
          ·
        </span>
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-dark-on-surface-variant">
          {subtitle}
        </span>
      </div>

      <div className="mt-6">
        <p className="font-display text-4xl font-semibold leading-none tracking-[-0.03em] text-dark-on-surface sm:text-5xl">
          {time}
        </p>
        <p className="mt-2 font-body text-sm text-dark-on-surface-variant">{timeUnit}</p>
        <div
          aria-hidden="true"
          className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]"
        >
          <div
            className={`h-full rounded-full ${
              isAfter ? "w-[40%] bg-moonflare-red" : "w-full bg-dark-outline"
            }`}
          />
        </div>
      </div>

      <ul className="mt-6 space-y-3 border-t border-dark-outline-variant/60 pt-5 font-body text-[15px] leading-6 text-dark-on-surface-variant">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span
              aria-hidden="true"
              className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                isAfter ? "bg-moonflare-red" : "bg-dark-outline"
              }`}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ArchitectureNode({
  title,
  subtitle,
  highlight = false,
}: {
  title: string;
  subtitle: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex min-h-[86px] min-w-0 flex-col items-center justify-center rounded-xl border px-4 py-4 text-center ${
        highlight
          ? "border-moonflare-red/50 bg-moonflare-red-dim/15"
          : "border-dark-outline-variant/80 bg-dark-surface-card"
      }`}
    >
      <p className="font-display text-lg font-medium leading-6 text-dark-on-surface">{title}</p>
      <p
        className={`mt-1 font-mono text-xs tracking-[0.04em] ${
          highlight ? "text-moonflare-red-bright" : "text-dark-on-surface-variant"
        }`}
      >
        {subtitle}
      </p>
    </div>
  );
}

export function SgpCaseStudy({
  locale,
  dict,
  project,
  caseStudy,
}: {
  locale: Locale;
  dict: Dictionary;
  project: Project;
  caseStudy: ProjectCaseStudy;
}) {
  const { ui } = dict;
  const home = homePath(locale);
  const currentIndex = dict.projects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    currentIndex >= 0 ? dict.projects[(currentIndex + 1) % dict.projects.length] : undefined;
  const links = project.links ?? [];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      <SiteHeaderI18n locale={locale} dict={dict} currentPath={projectPath(locale, project.slug)} />

      <main id="content" className="relative flex-1 overflow-x-clip tech-grid">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[460px]"
          style={{
            background:
              "radial-gradient(ellipse at top right, rgba(224, 90, 102, 0.10), transparent 62%)",
          }}
        />

        <div className="relative mx-auto max-w-5xl px-5 pt-10 pb-24 sm:px-6 md:px-10 md:pt-16 md:pb-32">
          <Link
            href={`${home}#projects`}
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-dark-on-surface-variant transition-colors hover:text-moonflare-red-bright"
          >
            {ui.backToProjects}
          </Link>

          {/* 1. Lean hero */}
          <header className="mt-10 md:mt-14">
            <p className="font-mono text-xs uppercase leading-5 tracking-[0.1em] sm:tracking-[0.12em]">
              <span className="text-moonflare-red-bright">{project.statusLabel}</span>
              <span aria-hidden="true" className="mx-2 hidden text-dark-outline sm:inline">
                ·
              </span>
              <span className="block text-dark-on-surface-variant sm:inline">
                {project.domains.join(" / ")}
              </span>
            </p>

            <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-dark-on-surface text-balance sm:text-5xl md:text-6xl">
              {project.title}
            </h1>

            <p className="mt-6 max-w-2xl font-body text-base leading-7 text-dark-on-surface-variant text-pretty sm:text-lg sm:leading-8 md:text-xl md:leading-8">
              {project.summary}
            </p>

            {links.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-dark-on-surface-variant transition-colors hover:text-dark-on-surface"
                  >
                    <span className="border-b border-dark-outline pb-0.5 transition-colors group-hover:border-moonflare-red">
                      {l.label}
                    </span>
                    <span aria-hidden="true" className="text-moonflare-red-bright">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            )}

            <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-dark-outline-variant/70 pt-5">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-dark-on-surface-variant">
                {ui.stack}
              </span>
              <ul className="flex flex-wrap items-center gap-2" aria-label={ui.stack}>
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded bg-dark-surface-card/80 px-2.5 py-1 font-mono text-xs text-dark-on-surface-variant"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </header>

          {/* 2. Four main metric cards */}
          <section aria-labelledby="sgp-impact-title" className="mt-20 md:mt-28 lg:mt-32">
            <SectionHeading
              id="sgp-impact-title"
              eyebrow={caseStudy.metrics.eyebrow}
              title={caseStudy.metrics.title}
            />
            <dl className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 md:mt-10">
              {caseStudy.metrics.items.map((metric) => (
                <div
                  key={`${metric.value}-${metric.label}`}
                  className="flex min-w-0 flex-col rounded-2xl border border-dark-outline-variant/70 bg-dark-surface-card/70 p-5 sm:p-6 lg:p-7"
                >
                  <div className="flex flex-col gap-1.5">
                    <dt className="order-2 font-body text-base font-semibold leading-6 text-dark-on-surface">
                      {metric.label}
                    </dt>
                    <dd className="order-1 font-display text-[2rem] font-semibold leading-[1.05] tracking-[-0.03em] text-dark-on-surface sm:text-3xl md:text-4xl lg:text-[2.75rem]">
                      {metric.value}
                    </dd>
                  </div>
                  <dd className="mt-3.5 border-t border-dark-outline-variant/50 pt-3.5 font-body text-sm leading-5 text-dark-on-surface-variant">
                    {metric.note}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* 3. Before -> After */}
          <section aria-labelledby="sgp-comparison-title" className="mt-20 md:mt-28 lg:mt-32">
            <SectionHeading
              id="sgp-comparison-title"
              eyebrow={caseStudy.comparison.eyebrow}
              title={caseStudy.comparison.title}
            />
            <div className="mt-8 grid grid-cols-1 items-stretch gap-4 md:mt-10 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
              <ComparisonCard
                label={caseStudy.comparison.beforeLabel}
                subtitle={caseStudy.comparison.beforeSubtitle}
                time={caseStudy.comparison.beforeTime}
                timeUnit={caseStudy.comparison.timeUnit}
                items={caseStudy.comparison.beforeItems}
                tone="before"
              />
              <div className="flex items-center justify-center" aria-hidden="true">
                <span className="flex h-10 w-10 rotate-90 items-center justify-center rounded-full border border-moonflare-red/50 bg-dark-surface font-mono text-base text-moonflare-red-bright md:rotate-0">
                  →
                </span>
              </div>
              <ComparisonCard
                label={caseStudy.comparison.afterLabel}
                subtitle={caseStudy.comparison.afterSubtitle}
                time={caseStudy.comparison.afterTime}
                timeUnit={caseStudy.comparison.timeUnit}
                items={caseStudy.comparison.afterItems}
                tone="after"
              />
            </div>
          </section>

          {/* 4. Flow diagram */}
          <section aria-labelledby="sgp-flow-title" className="mt-20 md:mt-28 lg:mt-32">
            <SectionHeading
              id="sgp-flow-title"
              eyebrow={caseStudy.flow.eyebrow}
              title={caseStudy.flow.title}
            />
            <div className="mt-8 rounded-2xl border border-dark-outline-variant/60 bg-dark-surface-low/50 px-5 py-7 sm:px-8 sm:py-8 md:mt-10">
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1 left-[17.5px] top-1 w-px bg-dark-outline-variant lg:hidden"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[7.14%] right-[7.14%] top-[17.5px] hidden h-px bg-dark-outline-variant lg:block"
                />
                <ol className="relative grid grid-cols-1 gap-6 lg:grid-cols-7 lg:gap-0">
                  {caseStudy.flow.steps.map((step, index) => (
                    <li
                      key={step}
                      className="relative z-10 flex items-center gap-4 lg:flex-col lg:gap-3 lg:text-center"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-moonflare-red/40 bg-dark-surface font-mono text-xs tracking-[0.04em] text-moonflare-red-bright">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-body text-sm font-medium leading-5 text-dark-on-surface">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <p className="mt-7 max-w-3xl border-t border-dark-outline-variant/60 pt-5 font-body text-sm leading-6 text-dark-on-surface-variant">
                {caseStudy.flow.note}
              </p>
            </div>
          </section>

          {/* 5. Lightweight architecture diagram */}
          <section aria-labelledby="sgp-architecture-title" className="mt-20 md:mt-28 lg:mt-32">
            <SectionHeading
              id="sgp-architecture-title"
              eyebrow={caseStudy.architecture.eyebrow}
              title={caseStudy.architecture.title}
            />
            <div className="mt-8 rounded-2xl border border-dark-outline-variant/60 bg-dark-surface-low/50 p-5 sm:p-8 md:mt-10">
              <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.15fr)_auto_minmax(0,1fr)] lg:gap-4">
                <ArchitectureNode
                  title={caseStudy.architecture.source.title}
                  subtitle={caseStudy.architecture.source.subtitle}
                />
                <span
                  aria-hidden="true"
                  className="inline-block rotate-90 text-center font-mono text-lg text-moonflare-red-bright lg:rotate-0"
                >
                  →
                </span>
                <ArchitectureNode
                  title={caseStudy.architecture.bridge.title}
                  subtitle={caseStudy.architecture.bridge.subtitle}
                  highlight
                />
                <span
                  aria-hidden="true"
                  className="inline-block rotate-90 text-center font-mono text-lg text-moonflare-red-bright lg:rotate-0"
                >
                  →
                </span>
                <ArchitectureNode
                  title={caseStudy.architecture.target.title}
                  subtitle={caseStudy.architecture.target.subtitle}
                />
              </div>

              <div className="mt-8 border-t border-dark-outline-variant/60 pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-dark-on-surface-variant">
                  {caseStudy.architecture.layersLabel}
                </p>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                  {caseStudy.architecture.layers.map((layer) => (
                    <li
                      key={layer}
                      className="flex items-start gap-2.5 rounded-lg bg-dark-surface-card/75 px-3.5 py-3 font-body text-sm leading-5 text-dark-on-surface"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-moonflare-red/80"
                      />
                      <span>{layer}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-5 max-w-3xl font-body text-sm leading-6 text-dark-on-surface-variant">
              {caseStudy.architecture.caption}
            </p>
          </section>

          {/* 6. Timeline */}
          <section aria-labelledby="sgp-timeline-title" className="mt-20 md:mt-28 lg:mt-32">
            <SectionHeading
              id="sgp-timeline-title"
              eyebrow={caseStudy.timeline.eyebrow}
              title={caseStudy.timeline.title}
            />
            <div className="relative mt-8 md:mt-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2 left-[4.5px] top-2 w-px bg-dark-outline-variant lg:hidden"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-[10%] right-[10%] top-[7.5px] hidden h-px bg-dark-outline-variant lg:block"
              />
              <ol className="relative grid grid-cols-1 gap-6 lg:grid-cols-5 lg:gap-0">
                {caseStudy.timeline.items.map((item) => (
                  <li key={item.date} className="relative z-10 flex flex-col gap-2 lg:gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 shrink-0 rounded-full border-2 border-moonflare-red bg-dark-surface"
                      />
                      <span className="font-mono text-xs uppercase tracking-[0.06em] text-moonflare-red-bright">
                        {item.date}
                      </span>
                    </div>
                    <p className="pl-[22px] font-body text-sm leading-6 text-dark-on-surface lg:pl-0 lg:pr-4">
                      {item.label}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
            <p className="mt-6 max-w-3xl font-body text-sm leading-6 text-dark-on-surface-variant">
              {caseStudy.timeline.footnote}
            </p>
          </section>

          {/* 7. Technical details on demand */}
          <section aria-labelledby="sgp-details-title" className="mt-20 md:mt-28 lg:mt-32">
            <SectionHeading
              id="sgp-details-title"
              eyebrow={caseStudy.details.eyebrow}
              title={caseStudy.details.title}
            />
            <p className="mt-4 max-w-2xl font-body text-base leading-7 text-dark-on-surface-variant">
              {caseStudy.details.intro}
            </p>

            <div className="mt-8 border-y border-dark-outline-variant/70">
              {caseStudy.details.sections.map((section) => (
                <details
                  key={section.title}
                  className="group border-b border-dark-outline-variant/70 last:border-b-0"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-5 pr-1 [-webkit-details-marker:none] [&::-webkit-details-marker]:hidden">
                    <h3 className="font-display text-lg font-medium tracking-[-0.01em] text-dark-on-surface sm:text-xl">
                      {section.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-dark-outline-variant/80 text-dark-on-surface-variant transition-transform duration-200 group-open:rotate-45 group-open:border-moonflare-red/60 group-open:text-moonflare-red-bright"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="h-3.5 w-3.5"
                      >
                        <path d="M8 3v10M3 8h10" strokeLinecap="round" />
                      </svg>
                    </span>
                  </summary>
                  <div className="max-w-3xl pb-7 sm:pr-10">
                    {section.bullets && (
                      <ul className="space-y-3 font-body text-[15px] leading-7 text-dark-on-surface-variant">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-3">
                            <span
                              aria-hidden="true"
                              className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-moonflare-red"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {section.glossary && (
                      <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                        {section.glossary.map((item) => (
                          <div key={item.term}>
                            <dt className="font-mono text-xs uppercase tracking-[0.08em] text-moonflare-red-bright">
                              {item.term}
                            </dt>
                            <dd className="mt-1 font-body text-sm leading-6 text-dark-on-surface-variant">
                              {item.definition}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                </details>
              ))}
            </div>
            <p className="mt-5 font-mono text-xs tracking-[0.04em] text-dark-on-surface-variant">
              {caseStudy.details.tooling}
            </p>
          </section>

          {/* 8. Closing */}
          <section
            aria-labelledby="sgp-closing-title"
            className="mt-20 border-t border-dark-outline-variant/70 pt-12 md:mt-28 md:pt-16 lg:mt-32"
          >
            <h2
              id="sgp-closing-title"
              className="max-w-3xl font-display text-2xl font-semibold tracking-[-0.025em] text-dark-on-surface text-balance sm:text-3xl md:text-[2.25rem] md:leading-[1.15]"
            >
              {caseStudy.closing.statement}
            </h2>

            <div className="mt-9 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="font-display text-lg font-medium text-dark-on-surface">
                  {caseStudy.closing.ctaTitle}
                </p>
                <p className="mt-1.5 font-body text-[15px] leading-6 text-dark-on-surface-variant">
                  {caseStudy.closing.ctaText}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 rounded-md border border-moonflare-red/50 bg-dark-surface-card px-4 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-dark-on-surface transition-colors hover:border-moonflare-red hover:text-moonflare-red-bright"
                >
                  <span>{ui.projectCtaContact}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                {nextProject && nextProject.slug !== project.slug && (
                  <Link
                    href={projectPath(locale, nextProject.slug)}
                    className="inline-flex w-full max-w-md items-center justify-between gap-4 rounded-md border border-dark-outline-variant px-4 py-2.5 text-left transition-colors hover:border-moonflare-red/60 sm:w-auto"
                  >
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="font-mono text-xs uppercase tracking-[0.1em] text-dark-on-surface-variant">
                        {ui.nextProject}
                      </span>
                      <span className="font-body text-sm font-medium leading-5 text-dark-on-surface">
                        {nextProject.title}
                      </span>
                    </span>
                    <span aria-hidden="true" className="shrink-0 text-moonflare-red-bright">
                      →
                    </span>
                  </Link>
                )}
              </div>
            </div>

            <p className="mt-12 max-w-3xl border-t border-dark-outline-variant/60 pt-6 font-body text-sm leading-6 text-dark-on-surface-variant">
              <span className="mr-2 font-mono text-xs uppercase tracking-[0.08em] text-moonflare-red-bright">
                {caseStudy.closing.evidenceLabel}
              </span>
              {caseStudy.closing.evidenceText}
            </p>
          </section>
        </div>
      </main>

      <SiteFooterI18n dict={dict} />
    </div>
  );
}
