import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/content";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { homePath, projectPath } from "@/lib/i18n";
import { SiteHeaderI18n } from "./site-header-i18n";
import { SiteFooterI18n } from "./site-footer-i18n";
import { LazyHeroScene, LazyWorkstationScene } from "./three/LazyScenes";
import { ScrollReveal } from "./ScrollReveal";

export function HomePage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { ui, projects, archive, skillGroups } = dict;

  const nexus = projects.find((p) => p.slug === "nexus");
  const ati = projects.find((p) => p.slug === "ati-v2");
  const sgp = projects.find((p) => p.slug === "sgp-migration-automator");
  const supervisor = projects.find((p) => p.slug === "production-line-supervisor");

  const workstationCopy = {
    sceneLabel: ui.workstationSceneLabel,
    statusSkinned: ui.workstationStatusSkinned,
    statusGlb: ui.workstationStatusGlb,
    mountHint: ui.workstationMountHint,
    camWide: ui.workstationCamWide,
    camShoulder: ui.workstationCamShoulder,
    camKeys: ui.workstationCamKeys,
    fallbackTitle: ui.workstationFallbackTitle,
    fallbackDesc: ui.workstationFallbackDesc,
    reducedMotionNote: ui.workstationReducedMotion,
  };

  return (
    <div id="top" className="min-h-screen flex flex-col relative overflow-x-hidden bg-dark-surface text-dark-on-surface">
      <ScrollReveal />
      <SiteHeaderI18n locale={locale} dict={dict} currentPath={homePath(locale)} />

      <main id="content" className="flex-1">
        {/* Cinematic 3D Hero Section */}
        <section className="relative min-h-[700px] lg:min-h-[760px] flex items-center tech-grid border-b border-dark-outline-variant overflow-hidden">
          {/* Atmospheric Radial Depth Glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 72% 45%, rgba(224, 90, 102, 0.16) 0%, rgba(17, 17, 21, 0) 58%)",
            }}
          />

          {/* Interactive 3D Three.js Hero Canvas */}
          <LazyHeroScene />

          {/* Static/Fallback Geometric System Reticle */}
          <div
            className="pointer-events-none absolute right-[-6%] top-1/2 -translate-y-1/2 w-[520px] h-[520px] opacity-35 hidden lg:block"
            aria-hidden="true"
          >
            <svg viewBox="0 0 400 400" fill="none" className="w-full h-full">
              <circle cx="200" cy="200" r="170" stroke="#27272F" strokeWidth="1" strokeDasharray="4 6" />
              <circle cx="200" cy="200" r="120" stroke="#E05A66" strokeOpacity="0.38" strokeWidth="1" />
              <polygon points="200,50 330,125 330,275 200,350 70,275 70,125" stroke="#3F3F46" strokeWidth="1" />
              <line x1="200" y1="30" x2="200" y2="370" stroke="#27272F" strokeWidth="1" />
              <line x1="30" y1="200" x2="370" y2="200" stroke="#27272F" strokeWidth="1" />
            </svg>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-20 lg:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
              <div className="lg:col-span-8 flex flex-col gap-6">
                <div data-hero-reveal className="inline-flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-moonflare-red" />
                  <span className="font-mono text-xs tracking-[0.12em] text-moonflare-red-bright uppercase">
                    {ui.heroEyebrow}
                  </span>
                </div>

                <h1
                  data-hero-reveal
                  className="font-display text-4xl sm:text-5xl md:text-[72px] md:leading-[76px] font-semibold tracking-[-0.03em] text-dark-on-surface text-balance"
                >
                  <span className="block">{ui.heroLine1}</span>
                  <span className="block text-dark-on-surface-variant">{ui.heroLine2}</span>
                </h1>

                <p
                  data-hero-reveal
                  className="font-body text-base sm:text-lg leading-7 text-dark-on-surface-variant max-w-2xl text-pretty"
                >
                  {ui.heroIntro}
                </p>

                <div data-hero-reveal className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 bg-moonflare-red hover:bg-moonflare-red-dim text-on-moonflare px-6 py-3 rounded font-mono text-xs tracking-[0.08em] uppercase transition-colors"
                  >
                    <span>{ui.ctaProjects}</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    href="#about"
                    className="inline-flex items-center gap-2 border border-dark-outline hover:border-dark-on-surface text-dark-on-surface px-6 py-3 rounded font-mono text-xs tracking-[0.08em] uppercase transition-colors"
                  >
                    <span>{ui.ctaAbout}</span>
                  </a>
                </div>
              </div>

              {/* Focus & Role Telemetry Card */}
              <div data-hero-reveal className="lg:col-span-4">
                <div className="bg-dark-surface-card/90 backdrop-blur-sm border border-dark-outline-variant rounded p-6 flex flex-col gap-4">
                  <span className="font-mono text-xs tracking-[0.1em] text-moonflare-red-bright uppercase">
                    {ui.focusTitle}
                  </span>
                  <ul className="flex flex-col gap-2.5 font-body text-[15px] leading-6 text-dark-on-surface">
                    {ui.focusItems.map((item, idx) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs text-moonflare-red-bright shrink-0 mt-1">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3 border-t border-dark-outline-variant flex items-center justify-between">
                    <span className="font-mono text-xs text-dark-on-surface-variant">{ui.role}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Scroll Indicator */}
            <div data-hero-reveal className="mt-14 flex items-center gap-3 text-dark-on-surface-variant">
              <span className="w-8 h-px bg-moonflare-red" />
              <span className="font-mono text-xs tracking-[0.08em] uppercase">{ui.scrollCue}</span>
            </div>
          </div>
        </section>

        {/* Featured Projects (Asymmetric Layout + Conceptual System Schematics) */}
        <section id="projects" className="max-w-7xl mx-auto px-6 md:px-12 py-24 flex flex-col gap-16">
          <div
            data-scroll-reveal
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-dark-outline-variant pb-8"
          >
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs tracking-[0.1em] text-moonflare-red-bright uppercase">
                {ui.selectedWork}
              </span>
              <h2 className="font-display text-3xl md:text-[44px] md:leading-[48px] font-semibold tracking-[-0.025em] text-dark-on-surface">
                {ui.featuredTitle}
              </h2>
            </div>
            <p className="font-body text-[15px] leading-6 text-dark-on-surface-variant max-w-md text-pretty">
              {ui.featuredIntro}
            </p>
          </div>

          {/* Asymmetric Project Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Project 1: Nexus (Full-width Hero Case Study) */}
            {nexus && (
              <article
                data-scroll-reveal
                className="lg:col-span-12 perspective-card bg-dark-surface-card border border-dark-outline-variant hover:border-moonflare-red/60 rounded overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs px-2.5 py-1 rounded bg-dark-surface-elevated text-dark-on-surface border border-dark-outline-variant">
                        {nexus.statusLabel}
                      </span>
                      <span className="font-mono text-xs px-2.5 py-1 rounded bg-moonflare-red-dim/40 text-moonflare-red-bright border border-moonflare-red/30">
                        {nexus.visibilityLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl md:text-[36px] md:leading-[42px] font-semibold tracking-[-0.02em] text-dark-on-surface">
                      <Link
                        href={projectPath(locale, nexus.slug)}
                        className="hover:text-moonflare-red-bright transition-colors"
                      >
                        {nexus.title}
                      </Link>
                    </h3>
                    <p className="font-body text-base sm:text-lg leading-7 text-dark-on-surface-variant text-pretty max-w-2xl">
                      {nexus.summary}
                    </p>
                  </div>

                  <div className="flex flex-col gap-6">
                    <div className="flex flex-wrap gap-2">
                      {nexus.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-xs px-2.5 py-1 rounded bg-dark-surface text-dark-on-surface-variant border border-dark-outline-variant"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4">
                      <Link
                        href={projectPath(locale, nexus.slug)}
                        className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-moonflare-red-bright hover:text-dark-on-surface uppercase transition-colors"
                      >
                        <span>{ui.readCaseStudy}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Conceptual System Topology Mockup (Nexus) */}
                <div className="lg:col-span-5 bg-dark-surface-low border-t lg:border-t-0 lg:border-l border-dark-outline-variant p-8 flex items-center justify-center tech-grid">
                  <div className="w-full max-w-sm flex flex-col gap-3">
                    <div className="flex items-center justify-between font-mono text-xs text-dark-on-surface-variant border-b border-dark-outline-variant pb-2">
                      <span>CONCEPTUAL TOPOLOGY</span>
                      <span className="text-moonflare-red-bright">MULTI-SERVICE</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded bg-dark-surface-card border border-dark-outline-variant">
                        <div className="font-mono text-xs text-moonflare-red-bright">CRM</div>
                        <div className="font-body text-sm text-dark-on-surface mt-1">Workflows</div>
                      </div>
                      <div className="p-3 rounded bg-dark-surface-card border border-dark-outline-variant">
                        <div className="font-mono text-xs text-moonflare-red-bright">NET</div>
                        <div className="font-body text-sm text-dark-on-surface mt-1">Visibility</div>
                      </div>
                      <div className="p-3 rounded bg-dark-surface-card border border-dark-outline-variant">
                        <div className="font-mono text-xs text-moonflare-red-bright">KB</div>
                        <div className="font-body text-sm text-dark-on-surface mt-1">Knowledge</div>
                      </div>
                      <div className="p-3 rounded bg-dark-surface-card border border-dark-outline-variant">
                        <div className="font-mono text-xs text-moonflare-red-bright">AUTO</div>
                        <div className="font-body text-sm text-dark-on-surface mt-1">Safeguards</div>
                      </div>
                    </div>
                    <div className="p-3 rounded bg-dark-surface border border-dark-outline-variant flex items-center justify-between font-mono text-xs text-dark-on-surface-variant">
                      <span>PostgreSQL · Drizzle ORM</span>
                      <span className="text-moonflare-red">CORE</span>
                    </div>
                  </div>
                </div>
              </article>
            )}

            {/* Project 2: ATI V2 */}
            {ati && (
              <article
                data-scroll-reveal
                className="lg:col-span-7 perspective-card bg-dark-surface-card border border-dark-outline-variant hover:border-moonflare-red/60 rounded p-8 flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs px-2.5 py-1 rounded bg-dark-surface-elevated text-dark-on-surface border border-dark-outline-variant">
                        {ati.statusLabel}
                      </span>
                      <span className="font-mono text-xs px-2.5 py-1 rounded bg-dark-surface text-dark-on-surface-variant border border-dark-outline-variant">
                        {ati.visibilityLabel}
                      </span>
                    </div>
                    {ati.links?.[0] && (
                      <a
                        href={ati.links[0].href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-dark-on-surface-variant hover:text-dark-on-surface transition-colors"
                      >
                        <span>{ui.source}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                  <h3 className="font-display text-2xl font-medium tracking-[-0.015em] text-dark-on-surface">
                    <Link
                      href={projectPath(locale, ati.slug)}
                      className="hover:text-moonflare-red-bright transition-colors"
                    >
                      {ati.title}
                    </Link>
                  </h3>
                  <p className="font-body text-[15px] leading-6 text-dark-on-surface-variant text-pretty">
                    {ati.summary}
                  </p>

                  {/* Conceptual Architecture Strip */}
                  <div className="grid grid-cols-3 gap-2 pt-2">
                    <div className="p-3 rounded bg-dark-surface-low border border-dark-outline-variant font-mono text-xs text-dark-on-surface-variant">
                      MV3 Extension
                    </div>
                    <div className="p-3 rounded bg-dark-surface-low border border-moonflare-red/40 font-mono text-xs text-moonflare-red-bright text-center">
                      ⇄ Firebase
                    </div>
                    <div className="p-3 rounded bg-dark-surface-low border border-dark-outline-variant font-mono text-xs text-dark-on-surface-variant text-right">
                      Admin Panel
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-5 pt-4 border-t border-dark-outline-variant">
                  <div className="flex flex-wrap gap-2">
                    {ati.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2.5 py-1 rounded bg-dark-surface text-dark-on-surface-variant border border-dark-outline-variant"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={projectPath(locale, ati.slug)}
                    className="self-start inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-moonflare-red-bright hover:text-dark-on-surface uppercase transition-colors"
                  >
                    <span>{ui.readCaseStudy}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            )}

            {/* Project 3: SGP Migration Automator */}
            {sgp && (
              <article
                data-scroll-reveal
                className="lg:col-span-5 perspective-card bg-dark-surface-card border border-dark-outline-variant hover:border-moonflare-red/60 rounded p-8 flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs px-2.5 py-1 rounded bg-dark-surface-elevated text-dark-on-surface border border-dark-outline-variant">
                        {sgp.statusLabel}
                      </span>
                      <span className="font-mono text-xs px-2.5 py-1 rounded bg-dark-surface text-dark-on-surface-variant border border-dark-outline-variant">
                        {sgp.visibilityLabel}
                      </span>
                    </div>
                    {sgp.links?.[0] && (
                      <a
                        href={sgp.links[0].href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-dark-on-surface-variant hover:text-dark-on-surface transition-colors"
                      >
                        <span>{ui.source}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                  <h3 className="font-display text-2xl font-medium tracking-[-0.015em] text-dark-on-surface">
                    <Link
                      href={projectPath(locale, sgp.slug)}
                      className="hover:text-moonflare-red-bright transition-colors"
                    >
                      {sgp.title}
                    </Link>
                  </h3>
                  <p className="font-body text-[15px] leading-6 text-dark-on-surface-variant text-pretty">
                    {sgp.summary}
                  </p>
                </div>

                <div className="flex flex-col gap-5 pt-4 border-t border-dark-outline-variant">
                  <div className="flex flex-wrap gap-2">
                    {sgp.stack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2.5 py-1 rounded bg-dark-surface text-dark-on-surface-variant border border-dark-outline-variant"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={projectPath(locale, sgp.slug)}
                    className="self-start inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-moonflare-red-bright hover:text-dark-on-surface uppercase transition-colors"
                  >
                    <span>{ui.readCaseStudy}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            )}

            {/* Project 4: Intelligent Production Line Supervisor */}
            {supervisor && (
              <article
                data-scroll-reveal
                className="lg:col-span-12 perspective-card bg-dark-surface-card border border-dark-outline-variant hover:border-moonflare-red/60 rounded overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div className="lg:col-span-5 bg-dark-surface-low border-b lg:border-b-0 lg:border-r border-dark-outline-variant p-8 flex items-center justify-center tech-grid">
                  <div className="w-full max-w-sm flex flex-col gap-3">
                    <div className="flex items-center justify-between font-mono text-xs text-dark-on-surface-variant border-b border-dark-outline-variant pb-2">
                      <span>SUPERVISORY TELEMETRY</span>
                      <span className="text-moonflare-red-bright">MECHATRONICS</span>
                    </div>
                    <div className="flex items-end gap-2 h-24 pt-2" aria-hidden="true">
                      <div className="flex-1 bg-dark-surface-elevated rounded-t h-12 border-t-2 border-moonflare-red" />
                      <div className="flex-1 bg-dark-surface-elevated rounded-t h-20 border-t-2 border-moonflare-red" />
                      <div className="flex-1 bg-dark-surface-elevated rounded-t h-16 border-t-2 border-moonflare-red" />
                      <div className="flex-1 bg-dark-surface-elevated rounded-t h-24 border-t-2 border-moonflare-red" />
                      <div className="flex-1 bg-dark-surface-elevated rounded-t h-14 border-t-2 border-moonflare-red" />
                    </div>
                    <div className="font-mono text-xs text-dark-on-surface-variant flex justify-between pt-2 border-t border-dark-outline-variant">
                      <span>Zustand State</span>
                      <span>Chart.js KPIs</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs px-2.5 py-1 rounded bg-dark-surface-elevated text-dark-on-surface border border-dark-outline-variant">
                        {supervisor.statusLabel}
                      </span>
                      <span className="font-mono text-xs px-2.5 py-1 rounded bg-moonflare-red-dim/40 text-moonflare-red-bright border border-moonflare-red/30">
                        {supervisor.visibilityLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl md:text-[36px] md:leading-[42px] font-semibold tracking-[-0.02em] text-dark-on-surface">
                      <Link
                        href={projectPath(locale, supervisor.slug)}
                        className="hover:text-moonflare-red-bright transition-colors"
                      >
                        {supervisor.title}
                      </Link>
                    </h3>
                    <p className="font-body text-base sm:text-lg leading-7 text-dark-on-surface-variant text-pretty max-w-2xl">
                      {supervisor.summary}
                    </p>
                  </div>

                  <div className="flex flex-col gap-6">
                    <div className="flex flex-wrap gap-2">
                      {supervisor.stack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-xs px-2.5 py-1 rounded bg-dark-surface text-dark-on-surface-variant border border-dark-outline-variant"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={projectPath(locale, supervisor.slug)}
                      className="self-start inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] text-moonflare-red-bright hover:text-dark-on-surface uppercase transition-colors"
                    >
                      <span>{ui.readCaseStudy}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            )}
          </div>

          {/* Additional Project Archive */}
          <div className="pt-8 border-t border-dark-outline-variant flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="font-mono text-xs tracking-[0.1em] text-moonflare-red-bright uppercase">
                {ui.archiveEyebrow}
              </span>
              <span className="font-mono text-xs text-dark-on-surface-variant">{ui.archiveSubtitle}</span>
            </div>
            <div data-stagger-group className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {archive.map((item) =>
                item.href ? (
                  <a
                    key={item.title}
                    data-stagger-item
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-6 rounded bg-dark-surface-card border border-dark-outline-variant hover:border-moonflare-red/60 flex flex-col justify-between gap-4 transition-colors"
                  >
                    <div className="flex flex-col gap-2">
                      <h4 className="font-display text-base font-medium text-dark-on-surface group-hover:text-moonflare-red-bright transition-colors">
                        {item.title}
                      </h4>
                      <p className="font-body text-[15px] leading-6 text-dark-on-surface-variant">{item.description}</p>
                    </div>
                    <span className="font-mono text-xs text-dark-on-surface-variant group-hover:text-dark-on-surface transition-colors">
                      {item.stack.slice(0, 3).join(" · ")} →
                    </span>
                  </a>
                ) : (
                  <article
                    key={item.title}
                    data-stagger-item
                    className="p-6 rounded bg-dark-surface-card border border-dark-outline-variant flex flex-col justify-between gap-4"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="font-display text-base font-medium text-dark-on-surface">
                          {item.title}
                        </h4>
                        {item.note && (
                          <span className="shrink-0 font-mono text-[11px] px-2 py-0.5 rounded bg-moonflare-red-dim/40 text-moonflare-red-bright border border-moonflare-red/30">
                            {item.note}
                          </span>
                        )}
                      </div>
                      <p className="font-body text-[15px] leading-6 text-dark-on-surface-variant">{item.description}</p>
                    </div>
                    <span className="font-mono text-xs text-dark-on-surface-variant">
                      {item.stack.slice(0, 3).join(" · ")}
                    </span>
                  </article>
                )
              )}
            </div>
          </div>
        </section>

        {/* 3D Developer Workstation Experience */}
        <section id="workstation-3d" className="border-t border-dark-outline-variant bg-dark-surface relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 flex flex-col gap-10">
            <div data-scroll-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs tracking-[0.1em] text-moonflare-red-bright uppercase">
                  {ui.workstationEyebrow}
                </span>
                <h2 className="font-display text-3xl md:text-[44px] md:leading-[48px] font-semibold tracking-[-0.025em] text-dark-on-surface">
                  {ui.workstationTitle}
                </h2>
              </div>
              <p className="font-body text-[15px] leading-6 text-dark-on-surface-variant max-w-md text-pretty">
                {ui.workstationIntro}
              </p>
            </div>

            <LazyWorkstationScene copy={workstationCopy} />
          </div>
        </section>

        {/* Engineering Approach (6-Stage Visual System Pipeline) */}
        <section id="approach" className="border-y border-dark-outline-variant bg-dark-surface-low tech-grid">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 flex flex-col gap-12">
            <div data-scroll-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs tracking-[0.1em] text-moonflare-red-bright uppercase">
                  {ui.approachEyebrow}
                </span>
                <h2 className="font-display text-3xl md:text-[44px] md:leading-[48px] font-semibold tracking-[-0.025em] text-dark-on-surface">
                  {ui.approachTitle}
                </h2>
              </div>
              <p className="font-body text-[15px] leading-6 text-dark-on-surface-variant max-w-md text-pretty">
                {ui.approachIntro}
              </p>
            </div>

            <div data-stagger-group className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ui.approachItems.map((item, idx) => (
                <div
                  key={item.t}
                  data-stagger-item
                  className="p-6 rounded bg-dark-surface-card border border-dark-outline-variant hover:border-dark-outline transition-colors flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.08em] text-moonflare-red-bright">
                      {ui.stagePrefix} {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-moonflare-red" />
                  </div>
                  <h3 className="font-display text-xl font-medium tracking-[-0.015em] text-dark-on-surface">
                    {item.t}
                  </h3>
                  <p className="font-body text-[15px] leading-6 text-dark-on-surface-variant">{item.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About & Verified Background */}
        <section id="about" className="max-w-7xl mx-auto px-6 md:px-12 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div data-scroll-reveal className="lg:col-span-5 flex flex-col gap-6">
              <span className="font-mono text-xs tracking-[0.1em] text-moonflare-red-bright uppercase">
                {ui.aboutEyebrow}
              </span>
              <h2 className="font-display text-3xl md:text-[44px] md:leading-[48px] font-semibold tracking-[-0.025em] text-dark-on-surface">
                {ui.aboutTitle}
              </h2>
              <div className="rounded overflow-hidden border border-dark-outline-variant bg-dark-surface-card max-w-sm">
                <Image
                  src="/portrait.png"
                  alt="Victor Henrique — Moonflare Development"
                  width={640}
                  height={640}
                  className="w-full aspect-square object-cover block"
                />
              </div>
            </div>

            <div data-scroll-reveal className="lg:col-span-7 flex flex-col gap-8">
              <h3 className="font-display text-2xl font-medium tracking-[-0.015em] text-dark-on-surface">
                {ui.aboutIntro}
              </h3>
              <div className="flex flex-col gap-4 font-body text-base sm:text-lg leading-7 text-dark-on-surface-variant text-pretty">
                {ui.aboutParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              {/* Verified Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-dark-outline-variant">
                {ui.facts.map((fact) => (
                  <div key={fact.label} className="p-4 rounded bg-dark-surface-card border border-dark-outline-variant">
                    <span className="font-mono text-xs tracking-[0.08em] text-dark-on-surface-variant uppercase">
                      {fact.label}
                    </span>
                    <div className="font-body text-base font-medium text-dark-on-surface mt-1">{fact.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills by Domain (No percentage bars) */}
        <section id="skills" className="border-t border-dark-outline-variant bg-dark-surface-low">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 flex flex-col gap-12">
            <div data-scroll-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs tracking-[0.1em] text-moonflare-red-bright uppercase">
                  {ui.skillsEyebrow}
                </span>
                <h2 className="font-display text-3xl md:text-[44px] md:leading-[48px] font-semibold tracking-[-0.025em] text-dark-on-surface">
                  {ui.skillsTitle}
                </h2>
              </div>
              <p className="font-body text-[15px] leading-6 text-dark-on-surface-variant max-w-md text-pretty">
                {ui.skillsIntro}
              </p>
            </div>

            <div data-stagger-group className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillGroups.map((group) => (
                <div
                  key={group.title}
                  data-stagger-item
                  className="p-6 rounded bg-dark-surface-card border border-dark-outline-variant flex flex-col justify-between gap-5"
                >
                  <div className="flex flex-col gap-4">
                    <h3 className="font-display text-xl font-medium tracking-[-0.015em] text-dark-on-surface">
                      {group.title}
                    </h3>
                    <div className="flex flex-col gap-2">
                      <span className="font-mono text-xs tracking-[0.08em] text-moonflare-red-bright uppercase">
                        {ui.practical}
                      </span>
                      <ul className="font-body text-[15px] leading-6 text-dark-on-surface-variant flex flex-col gap-1.5">
                        {group.practical.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-dark-outline-variant flex flex-col gap-1">
                    <span className="font-mono text-xs tracking-[0.08em] text-dark-on-surface-variant uppercase">
                      {ui.developing}
                    </span>
                    <p className="font-body text-[15px] leading-6 text-dark-on-surface">{group.learning.join("; ")}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final Contact Section */}
        <section id="contact" className="relative border-t border-dark-outline-variant bg-dark-surface overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 100%, rgba(224, 90, 102, 0.14) 0%, rgba(9, 9, 11, 0) 65%)",
            }}
          />
          <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-28 flex flex-col gap-10">
            <div data-scroll-reveal className="flex flex-col gap-4 max-w-3xl">
              <span className="font-mono text-xs tracking-[0.1em] text-moonflare-red-bright uppercase">
                {ui.contactEyebrow}
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-[64px] md:leading-[70px] font-semibold tracking-[-0.03em] text-dark-on-surface text-balance">
                {ui.contactHeadline}
              </h2>
              <p className="font-body text-base sm:text-lg leading-7 text-dark-on-surface-variant text-pretty">
                {ui.contactSubheadline} {ui.contactIntro}
              </p>
            </div>

            <div data-stagger-group className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <a
                data-stagger-item
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded bg-dark-surface-card border border-dark-outline-variant hover:border-moonflare-red flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.08em] text-moonflare-red-bright uppercase">GITHUB</span>
                  <span className="text-dark-on-surface-variant group-hover:text-dark-on-surface transition-colors" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div>
                  <div className="font-display text-lg lg:text-2xl font-medium text-dark-on-surface">
                    github.com/Vituali
                  </div>
                  <p className="font-body text-[15px] leading-6 text-dark-on-surface-variant mt-1">
                    {ui.contactGithubDesc}
                  </p>
                </div>
              </a>

              <a
                data-stagger-item
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded bg-dark-surface-card border border-dark-outline-variant hover:border-moonflare-red flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.08em] text-moonflare-red-bright uppercase">LINKEDIN</span>
                  <span className="text-dark-on-surface-variant group-hover:text-dark-on-surface transition-colors" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div>
                  <div className="font-display text-lg lg:text-2xl font-medium text-dark-on-surface break-all sm:break-normal">
                    linkedin.com/in/victorhen
                  </div>
                  <p className="font-body text-[15px] leading-6 text-dark-on-surface-variant mt-1">
                    {ui.contactLinkedinDesc}
                  </p>
                </div>
              </a>

              <a
                data-stagger-item
                href={`mailto:${site.email}`}
                className="group p-6 rounded bg-dark-surface-card border border-dark-outline-variant hover:border-moonflare-red flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.08em] text-moonflare-red-bright uppercase">
                    {ui.contactEmailTitle}
                  </span>
                  <span className="text-dark-on-surface-variant group-hover:text-dark-on-surface transition-colors" aria-hidden="true">
                    ↗
                  </span>
                </div>
                <div>
                  <div className="font-display text-lg lg:text-2xl font-medium text-dark-on-surface break-all sm:break-normal">
                    {site.email}
                  </div>
                  <p className="font-body text-[15px] leading-6 text-dark-on-surface-variant mt-1">
                    {ui.contactEmailDesc}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooterI18n dict={dict} />
    </div>
  );
}
