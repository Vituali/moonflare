import type { Locale } from "./i18n";

export type ProjectStatus = "Professional" | "Academic" | "Open source" | "Private";

export type ProjectCaseStudy = {
  metrics: {
    eyebrow: string;
    title: string;
    items: { value: string; label: string; note: string }[];
  };
  comparison: {
    eyebrow: string;
    title: string;
    beforeLabel: string;
    beforeSubtitle: string;
    afterLabel: string;
    afterSubtitle: string;
    beforeTime: string;
    afterTime: string;
    timeUnit: string;
    beforeItems: string[];
    afterItems: string[];
  };
  flow: {
    eyebrow: string;
    title: string;
    steps: string[];
    note: string;
  };
  architecture: {
    eyebrow: string;
    title: string;
    source: { title: string; subtitle: string };
    bridge: { title: string; subtitle: string };
    target: { title: string; subtitle: string };
    layersLabel: string;
    layers: string[];
    caption: string;
  };
  timeline: {
    eyebrow: string;
    title: string;
    items: { date: string; label: string }[];
    footnote: string;
  };
  details: {
    eyebrow: string;
    title: string;
    intro: string;
    sections: {
      title: string;
      bullets?: string[];
      glossary?: { term: string; definition: string }[];
    }[];
    tooling: string;
  };
  closing: {
    statement: string;
    ctaTitle: string;
    ctaText: string;
    evidenceLabel: string;
    evidenceText: string;
  };
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  statusLabel: string;
  visibilityLabel: string;
  featured: boolean;
  domains: string[];
  stack: string[];
  summaryMetrics?: { value: string; label: string; note?: string }[];
  links?: { label: string; href: string }[];
  context: string;
  problem: string;
  constraints: string[];
  architecture: string[];
  decisions: string[];
  implementation: string[];
  challenges: string[];
  outcomes: string[];
  lessons: string[];
  milestones?: { date: string; text: string }[];
  impact?: {
    intro: string;
    steps: string[];
    exceptions: string[];
    closing: string;
  };
  glossary?: { term: string; definition: string }[];
  tooling?: string[];
  evidenceNote?: string;
  caseStudy?: ProjectCaseStudy;
};

export type Dictionary = {
  meta: {
    homeTitle: string;
    homeDescription: string;
    projectsTitleSuffix: string;
  };
  ui: {
    skipToContent: string;
    nav: { projects: string; approach: string; about: string; skills: string; contact: string; github: string };
    homeAria: string;
    heroEyebrow: string;
    heroLine1: string;
    heroLine2: string;
    heroIntro: string;
    scrollCue: string;
    ctaProjects: string;
    ctaAbout: string;
    focusTitle: string;
    focusItems: string[];
    role: string;
    focusNote: string;
    selectedWork: string;
    featuredTitle: string;
    featuredIntro: string;
    readCaseStudy: string;
    source: string;
    workstationEyebrow: string;
    workstationTitle: string;
    workstationIntro: string;
    workstationSceneLabel: string;
    workstationStatusSkinned: string;
    workstationStatusGlb: string;
    workstationMountHint: string;
    workstationCamWide: string;
    workstationCamShoulder: string;
    workstationCamKeys: string;
    workstationFallbackTitle: string;
    workstationFallbackDesc: string;
    workstationReducedMotion: string;
    stagePrefix: string;
    approachEyebrow: string;
    approachTitle: string;
    approachIntro: string;
    approachItems: { t: string; d: string }[];
    aboutEyebrow: string;
    aboutTitle: string;
    aboutIntro: string;
    aboutParagraphs: string[];
    verifiedBackground: string;
    facts: { label: string; value: string }[];
    skillsEyebrow: string;
    skillsTitle: string;
    skillsIntro: string;
    practical: string;
    developing: string;
    archiveEyebrow: string;
    archiveTitle: string;
    archiveSubtitle: string;
    archiveIntro: string;
    repository: string;
    contactEyebrow: string;
    contactTitle: string;
    contactHeadline: string;
    contactSubheadline: string;
    contactIntro: string;
    contactGithubDesc: string;
    contactLinkedinDesc: string;
    contactEmailTitle: string;
    contactEmailDesc: string;
    availableOnRequest: string;
    footerBuiltBy: string;
    footerTop: string;
    backToProjects: string;
    evidenceNote: string;
    context: string;
    problem: string;
    constraints: string;
    architecture: string;
    decisions: string;
    implementation: string;
    challenges: string;
    outcomes: string;
    lessons: string;
    timeline: string;
    impact: string;
    manualSteps: string;
    exceptions: string;
    glossary: string;
    supportingTools: string;
    nextProject: string;
    projectCtaTitle: string;
    projectCtaText: string;
    projectCtaContact: string;
    stack: string;
    notFoundCode: string;
    notFoundTitle: string;
    notFoundDesc: string;
    backHome: string;
    language: string;
  };
  projects: Project[];
  archive: { title: string; description: string; stack: string[]; href?: string; note?: string }[];
  skillGroups: { title: string; practical: string[]; learning: string[] }[];
};

const en: Dictionary = {
  meta: {
    homeTitle: "Moonflare — Projects and solutions in systems, automation, and integration",
    homeDescription:
      "An organized record of projects, case studies, and solutions built by Victor Henrique across systems, automation, integration, and business-oriented technology.",
    projectsTitleSuffix: "Moonflare Development",
  },
  ui: {
    skipToContent: "Skip to content",
    nav: { projects: "Projects", approach: "Approach", about: "About", skills: "Skills", contact: "Contact", github: "GitHub" },
    homeAria: "Moonflare Development home",
    heroEyebrow: "Moonflare Development",
    heroLine1: "Systems, automation,",
    heroLine2: "and integration in practice.",
    heroIntro:
      "An organized record of what I build to solve real operational and business problems. I’m Victor Henrique, an IT Solutions Analyst and Mechatronics Engineering student — here I document projects, case studies, architecture, and lessons learned.",
    scrollCue: "Scroll to explore projects",
    ctaProjects: "View projects",
    ctaAbout: "About",
    focusTitle: "Focus",
    focusItems: [
      "Projects and case studies for operations and business",
      "Systems engineering and software architecture",
      "Process automation and systems integration",
      "Applied AI in real operational workflows",
    ],
    role: "IT Solutions Analyst · Mechatronics Engineering student",
    focusNote: "Connecting engineering, operations, and business through documented solutions.",
    selectedWork: "Selected work",
    featuredTitle: "Featured projects",
    featuredIntro:
      "Engineering case studies based on verified work. Private projects are described at a high level without confidential details; metrics are included only when publicly evidenced.",
    readCaseStudy: "Read case study",
    source: "Source",
    workstationEyebrow: "Interactive 3D Environment · SkinnedMesh + GLB/GLTF Ready",
    workstationTitle: "Systems in motion",
    workstationIntro:
      "Real-time Three.js workstation featuring a skeletal SkinnedMesh developer rig with vertex deformation, synchronized mechanical keycap actuation, dynamic Moonflare lighting (#E05A66), and a GLTFLoader mount for external rigged GLB/GLTF assets.",
    workstationSceneLabel: "THREE.JS SKINNED WORKSTATION",
    workstationStatusSkinned: "STATUS: PROCEDURAL SKINNEDMESH RIG (ACTIVE)",
    workstationStatusGlb: "STATUS: EXTERNAL GLB RIG ACTIVE (AnimationMixer)",
    workstationMountHint: "MOUNT: /models/developer-workstation.glb · SkinnedMesh + AnimationMixer",
    workstationCamWide: "Wide Studio",
    workstationCamShoulder: "Over-Shoulder",
    workstationCamKeys: "Mechanical Keys",
    workstationFallbackTitle: "3D Workstation Unavailable",
    workstationFallbackDesc: "WebGL is disabled or unsupported in this browser. The portfolio remains fully accessible.",
    workstationReducedMotion: "Reduced motion active — static workstation frame rendered.",
    stagePrefix: "STAGE",
    approachEyebrow: "How I work",
    approachTitle: "Engineering approach",
    approachIntro:
      "I focus on understanding the real problem, designing for constraints, and building systems that can be operated and improved over time.",
    approachItems: [
      { t: "Problem discovery", d: "Start from the operational context: who uses the system, what breaks, what is manual, and what evidence defines success." },
      { t: "Process & system design", d: "Map workflows and boundaries before code. Prefer clear contracts, explicit state, and modules that match how the work actually happens." },
      { t: "Legacy integration", d: "Build alongside existing tools and interfaces instead of assuming clean-slate replacements. Automate incrementally and keep humans in control." },
      { t: "Automation with safeguards", d: "Automate repetitive steps, but validate context, surface state, and preserve review points for actions that matter." },
      { t: "Reliability & maintainability", d: "Favor understandable implementations, versioned interfaces, CI checks, and documentation so systems remain operable after delivery." },
      { t: "Measure and iterate", d: "Use feedback and observable signals to improve. When evidence is unavailable, be explicit rather than guessing." },
    ],
    aboutEyebrow: "Background",
    aboutTitle: "About",
    aboutIntro: "Applied engineering where systems, operations, and business meet.",
    aboutParagraphs: [
      "I’m a Mechatronics Engineering student working as an IT Solutions Analyst at ATI Internet in Teresópolis, Brazil. My background started in telecom technical support and network operations and grew into designing and building internal systems, integrations, and automation for real operational needs.",
      "That foundation shapes how I work: before writing code, I focus on understanding the process, environmental constraints, failure modes, and business impact. I’m continuously focused on building systems, business-oriented technology, and integrating AI into real operational routines.",
      "Moonflare serves as an organized record of that work — each project documents the problem, architectural decisions, verifiable outcomes, and lessons learned along the way.",
    ],
    verifiedBackground: "Verified background",
    facts: [
      { label: "Role", value: "IT Solutions Analyst, ATI Internet" },
      { label: "Education", value: "Mechatronics Engineering student" },
      { label: "Location", value: "Teresópolis, RJ, Brazil" },
      { label: "Focus areas", value: "Systems, automation, integration, applied AI in operations, networking, mechatronics" },
    ],
    skillsEyebrow: "Capabilities",
    skillsTitle: "Skills by domain",
    skillsIntro:
      "Grouped by area and separated into practical experience and topics I’m actively developing. I avoid rating skills numerically.",
    practical: "Practical experience",
    developing: "Currently developing",
    archiveEyebrow: "More work · Project archive",
    archiveTitle: "Project archive",
    archiveSubtitle: "Public & prototype repositories",
    archiveIntro:
      "Additional public and prototype work. Included for completeness; depth varies by repository maturity and available evidence.",
    repository: "Repository →",
    contactEyebrow: "Contact",
    contactTitle: "Contact",
    contactHeadline: "Technical conversations and contact",
    contactSubheadline: "Direct channels to follow my work or talk about systems, automation, and integration.",
    contactIntro: "If you want to discuss a project, architecture, or technical detail, feel free to reach out through the channels below.",
    contactGithubDesc: "Repositories, code, and public work.",
    contactLinkedinDesc: "Professional profile and network.",
    contactEmailTitle: "Email",
    contactEmailDesc: "Direct messages about projects and technical topics.",
    availableOnRequest: "contato@moonflare.com.br",
    footerBuiltBy: "Built by Victor Henrique.",
    footerTop: "TOP ↑",
    backToProjects: "← Back to projects",
    evidenceNote: "Evidence note:",
    context: "Context",
    problem: "Problem",
    constraints: "Constraints",
    architecture: "Architecture",
    decisions: "Key decisions",
    implementation: "Implementation",
    challenges: "Challenges",
    outcomes: "Outcomes (verified)",
    lessons: "Lessons learned",
    timeline: "Project timeline",
    impact: "Impact in context",
    manualSteps: "A manual migration involved",
    exceptions: "Real exceptions that needed human judgment",
    glossary: "Quick glossary",
    supportingTools: "Supporting tooling",
    nextProject: "Next project",
    projectCtaTitle: "Want to dig deeper into this project?",
    projectCtaText: "Feel free to get in touch to discuss the architecture, decisions, or lessons from this case study.",
    projectCtaContact: "Get in touch",
    stack: "Stack",
    notFoundCode: "404",
    notFoundTitle: "Page not found",
    notFoundDesc:
      "The page you’re looking for doesn’t exist or has moved. You can return to the homepage to explore projects and background.",
    backHome: "Back to home",
    language: "Language",
  },
  projects: [
    {
      slug: "nexus",
      title: "Nexus — Integrated Telecom Operations Platform",
      summary:
        "A private monorepo platform for telecom operations uniting a Next.js 16 CRM, a Python network-telemetry bot, a Chrome MV3 workflow extension, and versioned JSON contracts — deployed via self-hosted GitHub Actions.",
      statusLabel: "Professional",
      visibilityLabel: "Private",
      featured: true,
      domains: ["Software", "Systems Architecture", "Infrastructure", "Automation"],
      stack: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "PostgreSQL 16",
        "Drizzle ORM",
        "Python 3.11",
        "Chrome Extension (MV3)",
        "Zod",
        "Docker Compose",
        "Caddy",
        "GitHub Actions",
        "Sentry",
      ],
      context:
        "Active internal platform at ATI Internet designed to replace a fragmented AppSheet-based commercial workflow with a unified operations hub connecting lead management, network inventory (OLT/PON), neighborhood market-share analytics, and field-service workflows — while keeping customer PII strictly local.",
      problem:
        "Legacy operations depended on manual copy-paste between a commercial CRM and a provisioning system (SGP), with no audit trail, fragmented visibility into network quality, and slow, error-prone manual reporting across spreadsheets and isolated tools.",
      constraints: [
        "LGPD privacy boundary: only aggregated neighborhood counts and optical metrics may cross service boundaries; zero customer PII in inter-service payloads.",
        "Single-node production VPS without Kubernetes or managed databases: all stateful services are co-located, requiring explicit in-memory limits and documented scaling trade-offs.",
        "Legacy provisioning and admin systems cannot be modified directly — integrations must rely on read-only collection or controlled write interfaces.",
        "The telemetry bot must remain operationally stable while the web CRM iterates rapidly, requiring strict contract-first discipline for cross-service changes.",
      ],
      architecture: [
        "Six-part monorepo separating web CRM, Python telemetry bot and collectors, Chrome MV3 extension, versioned JSON contracts, Docker/Caddy infrastructure, and living documentation.",
        "Single-node production deployment using Docker Compose behind a Caddy reverse proxy with network allowlisting and TLS.",
        "Versioned JSON contract samples validated by both producer (bot) and consumer (CRM), with breaking changes gated behind versioned endpoints and migrations.",
        "Python collector service gathers network/optical telemetry via authenticated HTTP, computes neighborhood aggregates and OLT/PON metrics, and pushes sanitized payloads to token-protected CRM ingest endpoints.",
        "Purely client-side Chrome MV3 extension fetches structured lead records via revocable per-user Bearer tokens and assists SGP form entry inside a Shadow DOM overlay with operator review.",
        "Dual-layer RBAC combining Edge middleware redirects for UX with server-side Node authorization guards backed by database permissions and per-user visibility scoping.",
      ],
      decisions: [
        "Enforced contract-first development: every cross-service payload change starts in shared contract samples and consumer tests before producer deployment to prevent integration drift.",
        "Adopted a hybrid Next.js architecture (static shell with dynamic server/client data fetching) to preserve httpOnly cookie sessions and middleware-backed RBAC.",
        "Used atomic file replacement for critical bot state and Drizzle ORM with idempotent bootstrap migrations suited to single-node operations.",
        "Replaced fragile DOM scraping of the CRM with revocable per-user API tokens for the browser extension, avoiding CORS issues and surviving UI changes.",
        "Automated delivery through a self-hosted GitHub Actions runner on the production host (push to main → build → health checks) instead of manual SSH deployments.",
      ],
      implementation: [
        "CRM modules covering Commercial leads (deduplication and audit timeline), Metrics (funnel and neighborhood market share), CS/NOC (OLT/PON mirror and optical RX telemetry), daily OS Audit queue with anti-replay safeguards, Kanban Tasks, and a headless Wiki with rich-text editing and rollback.",
        "Python operations bot with Discord slash commands, scheduled periodic collectors, and pure-Python calculation modules decoupled from Discord dependencies for deterministic testing.",
        "Chrome MV3 extension built with React 19, Vite/CRXJS, Shadow DOM UI, config-driven field mapping with runtime dependency resolution, address/CEP parsing, and PPPoE login candidate generation.",
        "Observability with PII-scrubbed Sentry error reporting across server and extension, plus a health endpoint monitoring database connectivity, container status, and disk thresholds.",
        "Documentation-as-code workflow syncing repository Markdown into the internal Wiki and enforcing documentation updates via CI pull-request gates.",
      ],
      challenges: [
        "Designing LGPD-compliant inter-service aggregates (neighborhood counts and OLT/PON optical metrics) that deliver operational insight with zero customer PII.",
        "Operating reliably under single-node constraints (in-memory rate limiting, fixed-window JWT sessions, no horizontal scaling) while documenting a clean migration path as load grows.",
        "Integrating against legacy HTML-only interfaces without official APIs, mitigated through config-driven selectors, robust UI event simulation, and fixture-based tests.",
      ],
      outcomes: [
        "Unified internal platform replacing manual AppSheet-to-SGP workflows with auditable lead management, operator-reviewed extension sync, and automated telemetry dashboards.",
        "Zero PII leakage across service boundaries verified by contract tests and LGPD fixture gates in CI.",
        "Automated main-branch deployment pipeline with post-deploy health validation and documented rollback procedures.",
        "Specific operational and business metrics (market share percentages, box counts, optical quality figures) are not publicly disclosed.",
      ],
      lessons: [
        "Contract-first development with shared samples executed as tests is the most reliable safeguard against cross-service drift.",
        "Single-node production is practical and maintainable for internal tools when designed explicitly (idempotent migrations, atomic writes, documented limits).",
        "Using a browser extension as a user-mediated integration layer eliminates CORS and data-residency friction while keeping human operators in control.",
        "Treating documentation as code — synced to an internal wiki and checked in CI — preserves architectural decisions over time.",
      ],
      evidenceNote:
        "High-level engineering summary only; confidential operational details, source code, internal infrastructure identifiers, and quantitative business metrics are omitted.",
    },
    {
      slug: "ati-v2",
      title: "ATI V2 — Support Operations Ecosystem",
      summary:
        "A monorepo ecosystem combining a Chrome extension and an administrative web panel to streamline telecom support workflows.",
      statusLabel: "Professional",
      visibilityLabel: "Public",
      featured: true,
      domains: ["Software", "Automation", "Systems Integration"],
      stack: ["TypeScript", "React", "Vite", "Chrome Extension (MV3)", "Firebase (Auth, Realtime Database, Firestore)"],
      links: [{ label: "GitHub repository", href: "https://github.com/Vituali/ati" }],
      context:
        "Public repository developed for real-world support operations context at ATI Internet, integrating with existing tools such as ChatMix and SGP.",
      problem:
        "Support agents needed to perform repetitive actions across multiple systems, manage responses, and access operational utilities quickly without constant context switching.",
      constraints: [
        "Runs as a browser extension in a Manifest V3 environment with service worker constraints.",
        "Must interact with existing third-party/internal web interfaces rather than replacing them.",
        "Needs responsive, in-context UX that does not disrupt the operator’s primary workflow.",
      ],
      architecture: [
        "Monorepo with two main applications: a Chrome extension (MV3) and a React-based administrative panel.",
        "Extension components include background/service worker logic, content scripts, and UI surfaces (popup/side integrations).",
        "Firebase used as backend services: Authentication, Realtime Database for live presence/chat/notifications, and Firestore for structured data.",
        "Message bridge and SSO/session synchronization patterns between extension and embedded web panel.",
      ],
      decisions: [
        "Chose Manifest V3 architecture and explicit background/content separation to align with modern browser extension constraints.",
        "Split volatile real-time concerns (presence, chat) from structured records to fit Firebase service strengths.",
        "Embedded the web panel in extension contexts where compact, focused interaction was needed.",
        "Documented co-located AI/engineering guidelines in-repo to keep implementation conventions consistent.",
      ],
      implementation: [
        "Injected quick-action UI into support interfaces for tasks like copying client/contact data and launching workflows.",
        "Implemented automation helpers for order-of-service flows and reusable response management.",
        "Built administrative features including departmental chat, response libraries, and utilities in the web panel.",
        "Added background notification handling and session-sharing between components.",
      ],
      challenges: [
        "Handling browser extension lifecycle limitations (e.g., service worker behavior) while keeping features reliable.",
        "Integrating with existing systems and UI surfaces that can change or impose security constraints (such as iframe/cookie behavior).",
        "Maintaining performance and usability in a tool used during live support work.",
      ],
      outcomes: [
        "A publicly documented, feature-rich ecosystem demonstrating end-to-end integration between extension and web app.",
        "Repository includes architecture diagrams, module breakdowns, and changelog history evidencing iterative development.",
        "Quantitative productivity impact is not publicly documented.",
      ],
      lessons: [
        "In operational tooling, reliability and low-friction interaction matter as much as feature count.",
        "Clear boundaries between background logic, UI, and external integrations simplify maintenance of extensions.",
        "Designing for existing workflows enables incremental automation without risky big-bang replacements.",
      ],
    },
    {
      slug: "sgp-migration-automator",
      title: "SGP Migration Automator",
      summary:
        "Migration of about 12k clients from the old SGP (.35) to the new SGP (.53), driven by a CNPJ change, new technologies and a new system format. I built and operated a Chrome extension that automated the flow during the migration while keeping critical validations and decisions with the human operator, in alignment with Finance. With the whole client base migrated, the project was retired because the work was done.",
      statusLabel: "Completed · Retired after migration",
      visibilityLabel: "Public",
      featured: true,
      domains: ["Automation", "Browser Tooling", "Integration"],
      stack: ["React 19", "TypeScript", "Vite", "Chrome Extension (MV3)", "CRXJS", "Zod"],
      summaryMetrics: [
        { value: "~12k", label: "clients migrated" },
        {
          value: "−60%",
          label: "time per migration (operational estimate)",
          note: "Based on 6–10 min → 2–4 min per client, using the midpoints of each range.",
        },
        { value: "200–250/day", label: "average migration pace" },
        {
          value: "5 at once",
          label: "parallel migrations",
          note: "Limited by SGP capacity to avoid overloading the system.",
        },
        {
          value: "4 → 2 people",
          label: "planned team → team running it",
          note: "Dev/migrator + non-dedicated Finance support.",
        },
        {
          value: "~1%",
          label: "errors/rework with the extension",
          note: "Operational estimate, not audited.",
        },
      ],
      tooling: ["Biome", "Knip", "Lucide"],
      links: [{ label: "GitHub repository", href: "https://github.com/Vituali/extensao-migracao" }],
      milestones: [
        { date: "14 Apr 2026", text: "First commit — 2 lines. The goal was to stop migrating clients one by one by hand." },
        { date: "30 Apr 2026", text: "“Funcional 1.0” milestone — the extension could execute the migration flow end to end." },
        { date: "Jun 2026", text: "Modular refactor: migration, comodato and services modules, a global queue, terminal monitoring and a work-pace dashboard." },
        { date: "26 Sep 2026", text: "Last code commit after months of hardening, stronger message typing and edge-case handling." },
        { date: "05 Oct 2026", text: "Project closed after the whole client base was migrated. Completion took longer due to legal and administrative reasons; the tool was retired because the migration ended." },
      ],
      context:
        "SGP .35 was the old system and SGP .53 is the new one. The migration happened because of a CNPJ change, new technologies and a new system format. It was not just copying records: each client needed contractual, technical and financial integrity preserved so billing would remain correct in the new system. Built in production at ATI Internet, the extension automated most of the flow while keeping critical validations and decisions with the human operator, in alignment with Finance. The tool was built in parallel with the live migration and other IT demands, evolving alongside the operation.",
      problem:
        "The operation needed to move the entire client base to the new system while keeping contracts, technical configuration and billing consistent — without relying on a long, repetitive, error-prone manual workflow. Manual errors and rework were not reliably measured, and any divergence in plan, contract or configuration could affect billing.",
      impact: {
        intro:
          "Migrating a client was not just copying a record. A manual migration took 6 to 10 minutes and involved around 16 sequential steps across multiple screens, two open tabs and data copied between them — with plenty of room for error and rework. There were validations across both systems and the OLT, plus real exceptions that required human judgment.",
        steps: [
          "Select the client in the old SGP.",
          "Check whether the plan was eligible for migration.",
          "Check whether the client was online and avoid forcing offline clients to migrate.",
          "Collect service and contract data.",
          "Verify plan and SVAs, fixing divergences before completing.",
          "Cancel the contract in the old system.",
          "Change the client login.",
          "Collect and edit ONU data when applicable.",
          "Deauthenticate (deauth) the ONU on the source OLT.",
          "Locate the client in the new system.",
          "Activate the client at the destination.",
          "Configure a static IP when applicable.",
          "Provision (authorize) the ONU at the destination.",
          "Run the model-specific command or reset when applicable.",
          "Verify that the client came back online.",
          "Record completion in the operational control for Finance review and billing.",
        ],
        exceptions: [
          "Business client on a plan that required validation.",
          "Offline client.",
          "Ownership transfer not replicated.",
          "Client missing from the new system.",
          "Plan or SVA divergence.",
          "Invoice already issued by another team.",
          "Slowness or timeout on timing-sensitive OLTs.",
        ],
        closing:
          "With the extension, most steps ran automatically while validations and critical decisions stayed with the operator, in alignment with Finance. Time per client varied with SGP responsiveness — not an extension limitation — and the operator stopped switching tabs and copying fields: they just started the flow and watched it run. The operation ran with 2 people: the developer responsible for the tool and the migration, plus a non-dedicated Finance person for validations and invoices. The gain was not only speed: it was a standardized flow, defensive validation, less potential rework and a sustainable operating pace.",
      },
      constraints: [
        "Operate inside legacy SGP and OLT web interfaces, respecting each system’s timing, without modifying them.",
        "CSP restrictions prevented naive injection into the main world — the bridge had to be authenticated and controlled.",
        "Prevent actions on the wrong client or tab with cross-checks of login and CPF.",
        "Fiberhome OLTs are sensitive to request timing, requiring deliberate delays before writes.",
        "The operator remains responsible for reviewing and confirming critical steps; simulation mode must block every write.",
        "Align the automation pace with Finance’s review and billing workflow.",
      ],
      architecture: [
        "Chrome Manifest V3 extension with a React 19/TypeScript sidebar rendered inside Shadow DOM and automation driven by content scripts.",
        "Service worker handles tabs, request proxying and a global queue that keeps status synchronized across tabs.",
        "An injected script in the main world bridges the extension through token-authenticated custom events to bypass CSP safely.",
        "Strict layering: pure TypeScript libraries (automation, selectors, storage, Zod schemas) never import React; hooks orchestrate state; components only render.",
        "Domain modules for migration, comodato and services, each with its own hooks, components, automation and utilities.",
        "Extension storage scoped by tab, auto-cleaned when the tab closes, with a per-client backup on every data update.",
        "Build-time icon extraction generates inline SVGs and keeps the bundle lightweight.",
      ],
      decisions: [
        "Dark-mode sidebar with an RGB animation in auto mode to keep controls next to the operator’s workflow.",
        "Cross-check client identity before acting and provide an explicit simulation mode that blocks all writes.",
        "Add a 400 ms delay before every Fiberhome OLT write, based on observed field behavior.",
        "Use token-authenticated custom events instead of unsafe script injection into the main world.",
        "Resilient Zod schemas with per-field fallbacks and an automatic per-client backup before changes.",
      ],
      implementation: [
        "Multi-point data collection across service, contract, IP address and Wi-Fi credential views.",
        "ONU deauth on the source OLT and provisioning on the destination, with online status watch and a visual alert once the client returns.",
        "Global queue in the service worker so multiple tabs work together with automatic status updates.",
        "Work-pace dashboard in the sidebar, keyboard shortcuts to move between steps and URL-based automatic client search.",
      ],
      challenges: [
        "DOM-driven automation on legacy interfaces is fragile: selectors and timing must tolerate changes and variations.",
        "Designing for partial failures — offline clients, timeouts or divergences needed to stop the flow safely without leaving the client inconsistent between systems.",
        "Keeping a sustainable operating pace while legal and administrative deadlines defined the real migration window.",
        "Accelerating work without removing human review from critical steps.",
      ],
      outcomes: [
        "The entire client base moved to SGP .53 with contractual, technical and financial integrity preserved.",
        "A standardized, validated flow sustained the operation’s daily billing and review routine.",
        "41 commits across 25 active days over roughly 6 months — from a 2-line first commit to a production tool.",
      ],
      lessons: [
        "Defensive checks and explicit state are essential when automating systems you don’t control.",
        "Good operator tooling augments human judgment instead of attempting full unattended control.",
        "Real-world delivery pace depends on legal and administrative constraints as much as code — tooling should keep operators fast through the wait.",
      ],
      glossary: [
        { term: "OLT", definition: "Operator equipment that connects and manages fiber clients." },
        { term: "ONU", definition: "Equipment installed at the client’s site that receives the fiber signal from the OLT." },
        { term: "Deauth / provisioning", definition: "Removing the ONU from the source OLT (deauth) and authorizing it on the destination OLT (provisioning)." },
        { term: "SVA", definition: "Value-added service, such as extra packages or features attached to the client’s plan." },
        { term: "CSP", definition: "Browser security policy that restricts which scripts may run on a page." },
        { term: "Main world", definition: "The page’s own JavaScript context, which an extension can only reach through an authorized bridge." },
        { term: "Shadow DOM", definition: "An isolated HTML/CSS layer where the extension UI renders without conflicting with the SGP page." },
      ],
      evidenceNote:
        "Timeline, commit counts and operational averages verified from the public repository history and project documentation; client data and internal operational details omitted.",
      caseStudy: {
        metrics: {
          eyebrow: "Impact in numbers",
          title: "What changed in the operation",
          items: [
            { value: "~12k", label: "clients migrated", note: "the whole client base to SGP .53" },
            {
              value: "−60%",
              label: "time per migration",
              note: "operational estimate · 6–10 min → 2–4 min",
            },
            {
              value: "200–250/day",
              label: "average migration pace",
              note: "sustainable operating pace",
            },
            {
              value: "4 → 2 people",
              label: "planned team → actual operation",
              note: "dev/migrator + Finance support",
            },
          ],
        },
        comparison: {
          eyebrow: "Before → After",
          title: "From manual operation to the extension",
          beforeLabel: "Before",
          beforeSubtitle: "Manual flow",
          afterLabel: "After",
          afterSubtitle: "With the extension",
          beforeTime: "6–10 min",
          afterTime: "2–4 min",
          timeUnit: "per client",
          beforeItems: [
            "Two open tabs, copying data between systems.",
            "Around 16 sequential steps across multiple screens and validations.",
            "High risk of error and rework.",
            "Estimated team of 4 people.",
          ],
          afterItems: [
            "Operator starts and follows the flow.",
            "Defensive validations and human intervention on critical cases.",
            "Up to 5 simultaneous migrations, limited by SGP capacity.",
            "~1% errors/rework — operational estimate, not audited.",
            "Operation with 2 people: dev/migrator + Finance support.",
          ],
        },
        flow: {
          eyebrow: "Flow",
          title: "Seven stages, end to end",
          steps: [
            "Collect",
            "Validate",
            "Deactivate at source",
            "Activate at destination",
            "Provision ONU",
            "Verify online",
            "Finance",
          ],
          note: "Exceptions — offline client, plan or SVA divergence, client missing at destination, invoice already issued — stop the flow for a human decision.",
        },
        architecture: {
          eyebrow: "Architecture",
          title: "A bridge between the two SGPs",
          source: { title: "Old SGP", subtitle: ".35 · source" },
          bridge: { title: "Chrome extension", subtitle: "MV3 · operator-assisted" },
          target: { title: "New SGP", subtitle: ".53 · destination" },
          layersLabel: "Extension layers",
          layers: [
            "Operator sidebar",
            "Service worker / global queue",
            "Authenticated bridge",
            "Defensive validations",
            "Per-tab state",
          ],
          caption:
            "The extension operates on the legacy SGP and OLT interfaces without modifying them; the global queue syncs tabs and keeps state under control. Built in production during the migration itself, alongside other IT demands.",
        },
        timeline: {
          eyebrow: "Timeline",
          title: "From first line to retirement",
          items: [
            { date: "14 Apr 2026", label: "Start — first commit" },
            { date: "30 Apr 2026", label: "Functional 1.0, end to end" },
            { date: "Jun 2026", label: "Modular refactor" },
            { date: "26 Sep 2026", label: "Last code commit" },
            { date: "05 Oct 2026", label: "Migration completed and project retired" },
          ],
          footnote:
            "41 commits across 25 active days over ~6 months. Closure took longer for legal and administrative reasons.",
        },
        details: {
          eyebrow: "Technical details",
          title: "For anyone who wants to go deeper",
          intro: "The essentials are above; here are the engineering decisions, exceptions and lessons.",
          sections: [
            {
              title: "Key decisions",
              bullets: [
                "Dark-mode sidebar beside the operator’s workflow, with a visual highlight in auto mode.",
                "Strict layering: pure TypeScript logic, hooks for state, components only render.",
                "Global queue in the service worker to coordinate multiple tabs with synced status.",
                "Authenticated bridge over custom events to work around CSP without unsafe injection.",
                "Resilient Zod schemas with per-field fallbacks and an automatic per-client backup.",
                "Domain modules for migration, comodato and services.",
              ],
            },
            {
              title: "Challenges and exceptions",
              bullets: [
                "Legacy DOM is fragile: selectors and timing must tolerate interface variations.",
                "Partial failures — offline client, timeout or divergence — stop the flow without leaving records inconsistent between systems.",
                "Real exceptions: business client, ownership transfer, client missing at destination, plan/SVA divergence and invoice already issued.",
                "Fiberhome OLTs are timing-sensitive; writes need a deliberate delay.",
                "The tool evolved in production while the migration was running and other IT demands competed for time.",
              ],
            },
            {
              title: "Operational safeguards",
              bullets: [
                "Cross-check of login and CPF before acting to avoid the wrong client or tab.",
                "Simulation mode blocks every write.",
                "400 ms delay before each Fiberhome OLT write, based on field behavior.",
                "Automatic per-client backup before every change; per-tab state cleared when the tab closes.",
                "Safe reprocessing: idempotent operations avoid duplicating effects when a step is retried.",
                "Operator reviews and confirms critical steps, in alignment with Finance.",
              ],
            },
            {
              title: "Glossary",
              glossary: [
                { term: "OLT", definition: "Operator equipment that connects and manages fiber clients." },
                { term: "ONU", definition: "Equipment at the client’s site that receives the fiber signal from the OLT." },
                { term: "Deauth / provisioning", definition: "Removing the ONU from the source OLT and authorizing it on the destination OLT." },
                { term: "SVA", definition: "Value-added service, such as extra packages attached to the client’s plan." },
                { term: "CSP", definition: "Browser security policy that restricts which scripts may run on a page." },
                { term: "Main world", definition: "The page’s own JavaScript context, reached through an authorized bridge." },
                { term: "Shadow DOM", definition: "Isolated HTML/CSS layer where the extension UI renders without conflicting with the SGP page." },
              ],
            },
            {
              title: "Lessons learned",
              bullets: [
                "Defensive checks and explicit state are essential when automating systems you don’t control.",
                "Good operator tooling augments human judgment instead of chasing fully unattended control.",
                "Real-world pace depends as much on legal and administrative constraints as on code.",
              ],
            },
          ],
          tooling: "Supporting tools: Biome · Knip · Lucide",
        },
        closing: {
          statement:
            "Automation with human judgment: the extension took over the repetitive work and kept critical decisions with the people who know the operation.",
          ctaTitle: "Want to discuss this case study?",
          ctaText: "If you’d like to talk through the architecture, engineering decisions, or lessons from the migration, get in touch.",
          evidenceLabel: "Evidence and estimates",
          evidenceText:
            "Timeline, commits and averages verified from the public repository and project documentation. −60% is an operational estimate based on the midpoints of 6–10 → 2–4 min; ~1% is an operational estimate, not audited. Client data and internal operational details omitted.",
        },
      },
    },
    {
      slug: "production-line-supervisor",
      title: "Intelligent Production Line Supervisor",
      summary:
        "An academic mechatronics project simulating an automated production line with real-time supervision and industrial performance indicators.",
      statusLabel: "Academic",
      visibilityLabel: "Private",
      featured: true,
      domains: ["Mechatronics", "Industrial Automation", "Software"],
      stack: ["React", "TypeScript", "Vite", "Zustand", "Tailwind CSS", "Chart.js", "Firebase"],
      context:
        "Academic project from Mechatronics Engineering studies. The repository is private; this case study reflects the verified high-level description from the public profile.",
      problem:
        "Understanding and demonstrating industrial line behavior requires visibility into station states, faults, and performance indicators in real time.",
      constraints: [
        "Simulation context (not a deployed factory system).",
        "Needed to model multiple stations, failure scenarios, and KPI calculations coherently.",
      ],
      architecture: [
        "Web-based supervisory interface for a simulated multi-station production line.",
        "State management to represent machine states, events, and configurable scenarios.",
        "Visualization of line status and historical/real-time indicators.",
      ],
      decisions: [
        "Focused on live indicators such as availability, performance, quality, and OEE to connect software visualization with industrial engineering concepts.",
        "Included fault injection and configurable parameters to explore behavior under different scenarios.",
      ],
      implementation: [
        "Built a 2D line visualization with machine states, alerts, and metrics displays.",
        "Implemented configurable production speed and scenario controls for experimentation.",
      ],
      challenges: [
        "Keeping the simulation model understandable while representing multiple interacting stations and KPIs.",
      ],
      outcomes: [
        "A complete supervisory simulation demonstrating integration of software, visualization, and industrial metrics concepts.",
        "No public deployment or production measurements are claimed.",
      ],
      lessons: [
        "Good supervisory interfaces make system state and performance legible, which is foundational to automation and improvement.",
      ],
      evidenceNote:
        "High-level summary based on verified profile description; source is not publicly available.",
    },
  ],
  archive: [
    {
      title: "CRM–SGP (Commercial Project)",
      description:
        "Browser extension to transfer and assist structured data entry between CRM and SGP workflows, with operator review before submission.",
      stack: ["TypeScript", "React", "Vite", "Chrome Extension"],
      note: "Private",
    },
    {
      title: "SGP Audit & SVA Prototype",
      description:
        "Prototype extension exploring migration eligibility checks and SVA auditing flows across SGP environments.",
      stack: ["React", "TypeScript", "Vite", "Chrome Extension"],
      note: "Private",
    },
    {
      title: "AIClip",
      description:
        "Open-source Electron utility to combine project text files into structured output for review and AI-assisted debugging.",
      stack: ["Electron", "JavaScript", "Node.js"],
      href: "https://github.com/Vituali/AIClip",
    },
  ],
  skillGroups: [
    {
      title: "Software Engineering",
      practical: [
        "TypeScript and JavaScript for web applications and tooling",
        "React and Next.js (App Router) for product interfaces",
        "Python for automation and service-side scripting",
        "REST APIs, data validation, and integration-oriented design",
      ],
      learning: ["Deeper backend architecture and distributed systems patterns"],
    },
    {
      title: "Systems & Integration",
      practical: [
        "Browser extensions (Chrome MV3) for workflow automation",
        "Integrating with existing web systems and operational tools",
        "Versioned contracts and schema-driven data exchange",
        "Role-based access and operational documentation practices",
      ],
      learning: ["Formal API governance and larger-scale integration topologies"],
    },
    {
      title: "Infrastructure & Data",
      practical: [
        "PostgreSQL and relational data modeling in project contexts",
        "Docker-based environments and CI/CD workflows (e.g., GitHub Actions)",
        "Firebase services (Auth, Realtime Database, Firestore) in application projects",
        "Linux and Windows operational environments",
      ],
      learning: ["Advanced observability, security hardening, and network automation"],
    },
    {
      title: "Networking & Operations",
      practical: [
        "Telecom/network fundamentals from operations work (FTTH, PPPoE, IPv4/IPv6, diagnostics)",
        "Translating operational needs into tooling and process improvements",
      ],
      learning: ["Deeper network automation and monitoring systems"],
    },
    {
      title: "Automation & Mechatronics",
      practical: [
        "Process analysis and automation of repetitive workflows",
        "Industrial supervision concepts and KPIs (e.g., OEE) in academic projects",
      ],
      learning: ["Embedded systems, robotics, and tighter software–hardware integration"],
    },
  ],
};

const pt: Dictionary = {
  meta: {
    homeTitle: "Moonflare — Projetos e soluções em sistemas, automação e integração",
    homeDescription:
      "Um registro organizado dos projetos, estudos de caso e soluções que Victor Henrique constrói em sistemas, automação, integração e tecnologia aplicada a negócio.",
    projectsTitleSuffix: "Moonflare Development",
  },
  ui: {
    skipToContent: "Ir para o conteúdo",
    nav: { projects: "Projetos", approach: "Abordagem", about: "Sobre", skills: "Competências", contact: "Contato", github: "GitHub" },
    homeAria: "Página inicial da Moonflare Development",
    heroEyebrow: "Moonflare Development",
    heroLine1: "Sistemas, automação",
    heroLine2: "e integração na prática.",
    heroIntro:
      "Um registro organizado do que eu construo para resolver problemas reais de operação e negócio. Sou Victor Henrique, Analista de Soluções de TI e estudante de Engenharia Mecatrônica — aqui reúno projetos, estudos de caso, arquitetura e aprendizados.",
    scrollCue: "Role para explorar os projetos",
    ctaProjects: "Ver projetos",
    ctaAbout: "Sobre",
    focusTitle: "Foco",
    focusItems: [
      "Projetos e estudos de caso em operação e negócio",
      "Engenharia de sistemas e arquitetura de software",
      "Automação de processos e integração entre sistemas",
      "IA aplicada a fluxos operacionais reais",
    ],
    role: "Analista de Soluções de TI · Estudante de Engenharia Mecatrônica",
    focusNote: "Conectando engenharia, operação e negócio em soluções documentadas.",
    selectedWork: "Trabalhos selecionados",
    featuredTitle: "Projetos em destaque",
    featuredIntro:
      "Estudos de caso de engenharia baseados em trabalhos verificados. Projetos privados são descritos em alto nível, sem detalhes confidenciais; métricas aparecem apenas quando há evidência pública.",
    readCaseStudy: "Ler estudo de caso",
    source: "Código-fonte",
    workstationEyebrow: "Ambiente 3D Interativo · SkinnedMesh + Pronto para GLB/GLTF",
    workstationTitle: "Sistemas em movimento",
    workstationIntro:
      "Estação de trabalho Three.js em tempo real com personagem SkinnedMesh articulado por ossos e pesos de vértice, teclas mecânicas sincronizadas, iluminação Moonflare (#E05A66) e suporte via GLTFLoader para modelos GLB/GLTF externos.",
    workstationSceneLabel: "ESTAÇÃO 3D SKINNEDMESH",
    workstationStatusSkinned: "STATUS: RIG SKINNEDMESH PROCEDURAL (ATIVO)",
    workstationStatusGlb: "STATUS: RIG GLB EXTERNO ATIVO (AnimationMixer)",
    workstationMountHint: "MOUNT: /models/developer-workstation.glb · SkinnedMesh + AnimationMixer",
    workstationCamWide: "Estúdio Amplo",
    workstationCamShoulder: "Sobre o Ombro",
    workstationCamKeys: "Teclado Mecânico",
    workstationFallbackTitle: "Estação 3D Indisponível",
    workstationFallbackDesc: "WebGL está desativado ou não é suportado neste navegador. O portfólio continua totalmente acessível.",
    workstationReducedMotion: "Movimento reduzido ativo — quadro estático da estação renderizado.",
    stagePrefix: "ETAPA",
    approachEyebrow: "Como trabalho",
    approachTitle: "Abordagem de engenharia",
    approachIntro:
      "Foco em entender o problema real, projetar para as restrições e construir sistemas que possam ser operados e evoluídos ao longo do tempo.",
    approachItems: [
      { t: "Descoberta do problema", d: "Partir do contexto operacional: quem usa o sistema, o que falha, o que é manual e quais evidências definem sucesso." },
      { t: "Desenho de processos e sistemas", d: "Mapear fluxos e fronteiras antes do código. Priorizar contratos claros, estado explícito e módulos alinhados ao trabalho real." },
      { t: "Integração com legado", d: "Construir junto a ferramentas e interfaces existentes, em vez de supor substituições completas. Automatizar de forma incremental e manter pessoas no controle." },
      { t: "Automação com salvaguardas", d: "Automatizar etapas repetitivas, mas validar contexto, expor estado e preservar pontos de revisão para ações que importam." },
      { t: "Confiabilidade e manutenibilidade", d: "Preferir implementações compreensíveis, interfaces versionadas, verificações em CI e documentação para que os sistemas permaneçam operáveis." },
      { t: "Medir e iterar", d: "Usar feedback e sinais observáveis para melhorar. Quando não há evidência, ser explícito em vez de presumir." },
    ],
    aboutEyebrow: "Trajetória",
    aboutTitle: "Sobre",
    aboutIntro: "Engenharia aplicada onde sistemas, operação e negócio se encontram.",
    aboutParagraphs: [
      "Sou estudante de Engenharia Mecatrônica e atuo como Analista de Soluções de TI na ATI Internet, em Teresópolis (RJ). Minha trajetória começou no suporte técnico e em operações de rede em telecom e evoluiu para o desenho e a construção de sistemas internos, integrações e automações voltados para problemas operacionais reais.",
      "Essa base orienta como eu trabalho: antes de escrever código, busco entender o processo, as restrições do ambiente, os pontos de falha e o impacto no negócio. Tenho interesse contínuo em criação de sistemas, tecnologia aplicada a negócios e integração prática de IA a rotinas operacionais.",
      "O Moonflare existe como um registro organizado desse trabalho — cada projeto documenta o problema enfrentado, as decisões de arquitetura, os resultados verificáveis e as lições aprendidas ao longo da construção.",
    ],
    verifiedBackground: "Formação e atuação verificadas",
    facts: [
      { label: "Atuação", value: "Analista de Soluções de TI, ATI Internet" },
      { label: "Formação", value: "Estudante de Engenharia Mecatrônica" },
      { label: "Localização", value: "Teresópolis, RJ, Brasil" },
      { label: "Frentes", value: "Sistemas, automação, integração, IA aplicada à operação, redes e mecatrônica" },
    ],
    skillsEyebrow: "Capacidades",
    skillsTitle: "Competências por domínio",
    skillsIntro:
      "Agrupadas por área e separadas entre experiência prática e temas em desenvolvimento. Evito classificar competências com notas numéricas.",
    practical: "Experiência prática",
    developing: "Em desenvolvimento",
    archiveEyebrow: "Mais trabalhos · Arquivo de projetos",
    archiveTitle: "Arquivo de projetos",
    archiveSubtitle: "Repositórios públicos e protótipos",
    archiveIntro:
      "Trabalhos públicos e protótipos adicionais. Incluídos para completude; o nível de detalhe varia conforme a maturidade do repositório e as evidências disponíveis.",
    repository: "Repositório →",
    contactEyebrow: "Contato",
    contactTitle: "Contato",
    contactHeadline: "Conversas técnicas e contato",
    contactSubheadline: "Canais diretos para acompanhar meu trabalho ou conversar sobre sistemas, automação e integração.",
    contactIntro: "Se quiser trocar ideia sobre algum projeto, decisão técnica ou arquitetura, os canais abaixo estão disponíveis.",
    contactGithubDesc: "Repositórios, código e trabalhos públicos.",
    contactLinkedinDesc: "Perfil profissional e conexões.",
    contactEmailTitle: "E-mail",
    contactEmailDesc: "Mensagens diretas sobre projetos e temas técnicos.",
    availableOnRequest: "contato@moonflare.com.br",
    footerBuiltBy: "Desenvolvido por Victor Henrique.",
    footerTop: "TOPO ↑",
    backToProjects: "← Voltar aos projetos",
    evidenceNote: "Nota sobre evidências:",
    context: "Contexto",
    problem: "Problema",
    constraints: "Restrições",
    architecture: "Arquitetura",
    decisions: "Decisões principais",
    implementation: "Implementação",
    challenges: "Desafios",
    outcomes: "Resultados (verificados)",
    lessons: "Lições aprendidas",
    timeline: "Linha do tempo do projeto",
    impact: "Impacto em contexto",
    manualSteps: "Uma migração manual envolvia",
    exceptions: "Exceções reais que exigiam julgamento humano",
    glossary: "Glossário rápido",
    supportingTools: "Ferramentas de apoio",
    nextProject: "Próximo projeto",
    projectCtaTitle: "Quer saber mais sobre este projeto?",
    projectCtaText: "Fique à vontade para entrar em contato e conversar sobre a arquitetura, decisões ou aprendizados deste estudo de caso.",
    projectCtaContact: "Entrar em contato",
    stack: "Tecnologias",
    notFoundCode: "404",
    notFoundTitle: "Página não encontrada",
    notFoundDesc:
      "A página que você procura não existe ou foi movida. Você pode voltar à página inicial para explorar projetos e trajetória.",
    backHome: "Voltar ao início",
    language: "Idioma",
  },
  projects: [
    {
      slug: "nexus",
      title: "Nexus — Plataforma Integrada de Operações de Telecom",
      summary:
        "Monorepo privado para operações de telecom integrando CRM em Next.js 16, bot Python de telemetria de rede, extensão Chrome MV3 para automação de fluxos e contratos JSON versionados — com deploy automatizado via GitHub Actions self-hosted.",
      statusLabel: "Profissional",
      visibilityLabel: "Privado",
      featured: true,
      domains: ["Software", "Arquitetura de Sistemas", "Infraestrutura", "Automação"],
      stack: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "PostgreSQL 16",
        "Drizzle ORM",
        "Python 3.11",
        "Extensão Chrome (MV3)",
        "Zod",
        "Docker Compose",
        "Caddy",
        "GitHub Actions",
        "Sentry",
      ],
      context:
        "Plataforma interna ativa na ATI Internet criada para substituir um fluxo comercial legado baseado em AppSheet por um hub operacional unificado que conecta gestão de leads, inventário de rede (OLT/PON), analytics de market share por bairro e rotinas de campo — mantendo dados pessoais de clientes estritamente locais.",
      problem:
        "A operação legada dependia de cópia manual entre CRM comercial e sistema de provisionamento (SGP), sem trilha de auditoria, com visibilidade fragmentada da qualidade de rede e relatórios manuais lentos e propensos a erro em planilhas isoladas.",
      constraints: [
        "Conformidade LGPD: apenas contagens agregadas por bairro e métricas ópticas podem cruzar fronteiras entre serviços; zero PII de clientes em payloads inter-serviços.",
        "VPS de produção single-node sem Kubernetes nem banco gerenciado: serviços stateful co-localizados exigindo limites em memória e trade-offs de escala documentados.",
        "Sistemas legados de provisionamento e administração não podem ser modificados diretamente — integrações precisam ser somente leitura ou via interfaces controladas.",
        "O bot de telemetria precisa permanecer estável enquanto o CRM web evolui rapidamente, exigindo disciplina contract-first para mudanças entre serviços.",
      ],
      architecture: [
        "Monorepo em 6 frentes: CRM web, bot Python e coletores, extensão Chrome MV3, contratos JSON versionados, infraestrutura Docker/Caddy e documentação viva.",
        "Implantação em VPS single-node com Docker Compose atrás de proxy reverso Caddy com allowlist de rede e TLS.",
        "Amostras de contratos JSON versionados validadas tanto pelo produtor (bot) quanto pelo consumidor (CRM), com mudanças incompatíveis isoladas em rotas versionadas.",
        "Serviço coletor em Python coleta telemetria de rede/óptica via HTTP autenticado, calcula agregados por bairro e métricas OLT/PON e envia payloads sanitizados para endpoints de ingestão protegidos por token.",
        "Extensão Chrome MV3 puramente client-side consulta registros estruturados via tokens Bearer revogáveis por usuário e auxilia o preenchimento no SGP em overlay Shadow DOM com revisão do operador.",
        "RBAC em dupla camada combinando redirecionamentos no middleware Edge para UX com autorização real no servidor Node baseada em permissões no banco e escopo por usuário.",
      ],
      decisions: [
        "Disciplina contract-first: toda alteração de payload entre serviços começa nos contratos compartilhados e nos testes do consumidor antes do deploy do produtor.",
        "Arquitetura híbrida em Next.js (shell estático com busca dinâmica de dados) para preservar sessões via cookie httpOnly e RBAC com middleware.",
        "Escrita atômica para estado crítico do bot e Drizzle ORM combinado com migrações de bootstrap idempotentes adequadas a produção single-node.",
        "Substituição de scraping frágil no DOM do CRM por tokens de API revogáveis por usuário na extensão, eliminando problemas de CORS e sobrevivendo a mudanças de interface.",
        "Pipeline automatizado via runner self-hosted do GitHub Actions no servidor de produção (push em main → build → health checks), eliminando deploys manuais por SSH.",
      ],
      implementation: [
        "Módulos do CRM cobrindo Comercial (leads, deduplicação e linha do tempo de auditoria), Métricas (funil e market share por bairro), CS/NOC (espelho OLT/PON e potência óptica RX), fila diária de Auditoria OS com proteção anti-replay, Tarefas em Kanban e Wiki headless com editor rico e rollback.",
        "Bot operacional em Python com comandos slash no Discord, coletores agendados e módulos puros de cálculo desacoplados do Discord para facilitar testes determinísticos.",
        "Extensão Chrome MV3 com React 19, Vite/CRXJS, UI em Shadow DOM, mapeamento de campos orientado por configuração com resolução dinâmica de dependências, parser de endereço/CEP e gerador de candidatos de login PPPoE.",
        "Observabilidade com Sentry com remoção de PII no servidor e na extensão, além de endpoint de health check monitorando banco de dados, containers e uso de disco.",
        "Documentação como código sincronizando arquivos Markdown do repositório para a Wiki interna e exigindo atualização de docs em pull requests via CI.",
      ],
      challenges: [
        "Projetar agregados inter-serviços aderentes à LGPD (contagens por bairro e métricas ópticas OLT/PON) que gerem valor operacional sem trafegar nenhum dado pessoal.",
        "Operar com confiabilidade em restrições single-node (rate-limiting em memória, sessões JWT com janela fixa, sem escala horizontal), mantendo um plano de evolução documentado.",
        "Integrar com interfaces legadas baseadas apenas em HTML sem APIs oficiais, mitigado por seletores orientados a configuração, simulação robusta de eventos de UI e testes com fixtures.",
      ],
      outcomes: [
        "Plataforma interna unificada substituindo fluxos manuais AppSheet→SGP por gestão auditável de leads, sincronização assistida via extensão e painéis automatizados de telemetria.",
        "Zero vazamento de PII entre fronteiras de serviço verificado por testes de contrato e gates de fixtures LGPD no CI.",
        "Pipeline de deploy automatizado na branch principal com validação de saúde pós-implantação e procedimento de rollback documentado.",
        "Métricas operacionais e de negócio específicas (percentuais de market share, contagens de caixas e indicadores ópticos) não são divulgadas publicamente.",
      ],
      lessons: [
        "Desenvolvimento contract-first com amostras compartilhadas executadas como testes é a proteção mais eficaz contra drift entre serviços.",
        "Produção single-node é viável e sustentável para sistemas internos quando projetada explicitamente (migrações idempotentes, escritas atômicas e limites documentados).",
        "Usar extensão de navegador como camada de integração mediada pelo operador elimina atritos de CORS e residência de dados mantendo o controle humano.",
        "Tratar documentação como código — sincronizada na wiki interna e validada em CI — preserva decisões arquiteturais ao longo do tempo.",
      ],
      evidenceNote:
        "Resumo técnico de alto nível apenas; detalhes operacionais confidenciais, código-fonte, identificadores internos de infraestrutura e métricas quantitativas de negócio foram omitidos.",
    },
    {
      slug: "ati-v2",
      title: "ATI V2 — Ecossistema de Operações de Suporte",
      summary:
        "Ecossistema em monorepo que combina uma extensão para Chrome e um painel administrativo web para agilizar fluxos de suporte em telecom.",
      statusLabel: "Profissional",
      visibilityLabel: "Público",
      featured: true,
      domains: ["Software", "Automação", "Integração de Sistemas"],
      stack: ["TypeScript", "React", "Vite", "Extensão Chrome (MV3)", "Firebase (Auth, Realtime Database, Firestore)"],
      links: [{ label: "Repositório no GitHub", href: "https://github.com/Vituali/ati" }],
      context:
        "Repositório público desenvolvido para o contexto real de operações de suporte na ATI Internet, integrando-se a ferramentas existentes como ChatMix e SGP.",
      problem:
        "Agentes de suporte precisavam executar ações repetitivas em múltiplos sistemas, gerenciar respostas e acessar utilitários operacionais rapidamente, sem trocas constantes de contexto.",
      constraints: [
        "Execução como extensão de navegador em ambiente Manifest V3, com as restrições de service worker.",
        "Necessidade de interagir com interfaces web existentes (de terceiros/internas), em vez de substituí-las.",
        "Experiência responsiva e contextual que não interrompa o fluxo principal do operador.",
      ],
      architecture: [
        "Monorepo com duas aplicações principais: uma extensão para Chrome (MV3) e um painel administrativo em React.",
        "Componentes da extensão incluem lógica de background/service worker, content scripts e superfícies de UI (popup/integrações laterais).",
        "Firebase como backend: Authentication, Realtime Database para presença/chat/notificações em tempo real e Firestore para dados estruturados.",
        "Padrões de ponte de mensagens e sincronização de sessão/SSO entre extensão e painel web embarcado.",
      ],
      decisions: [
        "Adoção da arquitetura Manifest V3 com separação explícita entre background e conteúdo, alinhada às restrições modernas de extensões.",
        "Separação entre preocupações voláteis em tempo real (presença, chat) e registros estruturados, conforme os pontos fortes dos serviços Firebase.",
        "Incorporação do painel web em contextos da extensão onde uma interação compacta e focada era necessária.",
        "Documentação de diretrizes de engenharia/IA no repositório para manter consistência de implementação.",
      ],
      implementation: [
        "Injeção de ações rápidas nas interfaces de suporte para tarefas como copiar dados de cliente/contato e iniciar fluxos.",
        "Implementação de auxiliares de automação para fluxos de ordens de serviço e gestão de respostas reutilizáveis.",
        "Construção de recursos administrativos, incluindo chat departamental, bibliotecas de respostas e utilitários no painel web.",
        "Adição de tratamento de notificações em segundo plano e compartilhamento de sessão entre componentes.",
      ],
      challenges: [
        "Lidar com limitações do ciclo de vida de extensões (por exemplo, comportamento do service worker) mantendo a confiabilidade.",
        "Integrar-se a sistemas e superfícies de UI existentes que podem mudar ou impor restrições de segurança (como comportamento de iframes/cookies).",
        "Manter desempenho e usabilidade em uma ferramenta usada durante atendimentos em tempo real.",
      ],
      outcomes: [
        "Ecossistema público e bem documentado que demonstra integração ponta a ponta entre extensão e aplicação web.",
        "Repositório com diagramas de arquitetura, detalhamento de módulos e histórico de mudanças que evidenciam evolução iterativa.",
        "Impacto quantitativo de produtividade não está documentado publicamente.",
      ],
      lessons: [
        "Em ferramentas operacionais, confiabilidade e interação sem atrito importam tanto quanto a quantidade de funcionalidades.",
        "Fronteiras claras entre lógica de background, UI e integrações externas simplificam a manutenção de extensões.",
        "Projetar para fluxos existentes permite automação incremental sem substituições arriscadas de uma só vez.",
      ],
    },
    {
      slug: "sgp-migration-automator",
      title: "SGP Migration Automator",
      summary:
        "Migração de cerca de 12 mil clientes do SGP antigo (.35) para o novo SGP (.53), motivada por troca de CNPJ, novas tecnologias e um novo formato de sistema. Criei e operei uma extensão Chrome que automatizou o fluxo durante a migração, mantendo validações e decisões críticas com o operador humano, em alinhamento com o Financeiro. Com toda a base migrada, o projeto foi encerrado porque o trabalho terminou.",
      statusLabel: "Concluído · Descontinuado após a migração",
      visibilityLabel: "Público",
      featured: true,
      domains: ["Automação", "Ferramentas de Navegador", "Integração"],
      stack: ["React 19", "TypeScript", "Vite", "Extensão Chrome (MV3)", "CRXJS", "Zod"],
      summaryMetrics: [
        { value: "~12 mil", label: "clientes migrados" },
        {
          value: "−60%",
          label: "tempo por migração (estimativa operacional)",
          note: "Base: 6–10 min → 2–4 min por cliente, pelos pontos médios das faixas.",
        },
        { value: "200–250/dia", label: "ritmo médio de migrações" },
        {
          value: "5 simultâneas",
          label: "migrações em paralelo",
          note: "Limitadas pela capacidade do SGP para evitar sobrecarga.",
        },
        {
          value: "4 → 2 pessoas",
          label: "equipe planejada → equipe na operação",
          note: "Dev/migrador + apoio do Financeiro, não fixo.",
        },
        {
          value: "~1%",
          label: "erros/retrabalho com a extensão",
          note: "Estimativa operacional, não auditada.",
        },
      ],
      tooling: ["Biome", "Knip", "Lucide"],
      links: [{ label: "Repositório no GitHub", href: "https://github.com/Vituali/extensao-migracao" }],
      milestones: [
        { date: "14/04/2026", text: "Primeiro commit: 2 linhas. A ideia era parar de migrar cliente por cliente na mão." },
        { date: "30/04/2026", text: "Marco “Funcional 1.0”: a extensão já executava o fluxo de migração de ponta a ponta." },
        { date: "Jun/2026", text: "Refatoração modular: módulos de migração, comodato e serviços, fila global, monitoramento de terminal e dashboard de ritmo." },
        { date: "26/09/2026", text: "Último commit de código após meses de polimento, tipagem forte nas mensagens e tratamento de casos de borda." },
        { date: "05/10/2026", text: "Projeto encerrado após toda a base de clientes ser migrada. A conclusão demorou mais por motivos jurídicos e administrativos; a ferramenta foi aposentada porque a migração terminou." },
      ],
      context:
        "O SGP .35 era o sistema antigo; o SGP .53 é o sistema novo. A migração aconteceu por troca de CNPJ, novas tecnologias e mudança no formato do sistema. Não era só copiar cadastro: cada cliente precisava manter a integridade contratual, técnica e financeira para que o faturamento continuasse correto no sistema novo. Desenvolvida em produção na ATI Internet, a extensão automatizava a maior parte do fluxo, mas validações e decisões críticas permaneciam com o operador humano, em alinhamento com o Financeiro. A construção da ferramenta aconteceu em paralelo à própria migração e a outras demandas de TI, evoluindo junto com a operação.",
      problem:
        "A operação precisava levar toda a base de clientes para o sistema novo mantendo contratos, configuração técnica e faturamento íntegros — sem depender de um fluxo manual longo, repetitivo e sujeito a erro. Erros e retrabalho no processo manual não eram medidos de forma confiável, e qualquer divergência de plano, contrato ou configuração podia afetar a cobrança.",
      impact: {
        intro:
          "Migrar um cliente não era só copiar cadastro. No fluxo manual, uma única migração levava de 6 a 10 minutos e envolvia cerca de 16 etapas sequenciais em múltiplas telas, duas abas abertas e cópia de dados entre elas — com muitas chances de erro e retrabalho. Também havia validações nos dois sistemas e na OLT, além de exceções reais que exigiam julgamento humano.",
        steps: [
          "Selecionar o cliente no SGP antigo.",
          "Verificar se o plano era elegível para migração.",
          "Verificar se o cliente estava online e evitar forçar a migração de clientes offline.",
          "Coletar os dados do serviço e do contrato.",
          "Conferir plano e SVAs, corrigindo divergências antes de concluir.",
          "Cancelar o contrato no sistema antigo.",
          "Alterar o login do cliente.",
          "Coletar e editar os dados da ONU quando aplicável.",
          "Descadastrar (deauth) a ONU na OLT de origem.",
          "Localizar o cliente no sistema novo.",
          "Ativar o cliente no destino.",
          "Configurar IP fixo quando aplicável.",
          "Provisionar (autorizar) a ONU no destino.",
          "Executar o comando ou reset específico conforme o modelo da ONU, quando aplicável.",
          "Verificar se o cliente voltou a ficar online.",
          "Registrar a conclusão no controle operacional para conferência e faturamento pelo Financeiro.",
        ],
        exceptions: [
          "Cliente comercial em plano que exigia validação.",
          "Cliente offline.",
          "Troca de titularidade não replicada.",
          "Cliente inexistente no sistema novo.",
          "Divergência de plano ou SVA.",
          "Boleto já emitido por outro setor.",
          "Lentidão ou timeout em OLTs sensíveis ao timing.",
        ],
        closing:
          "Com a extensão, a maior parte das etapas passou a rodar automaticamente, enquanto validações e decisões críticas continuaram com o operador humano, em alinhamento com o Financeiro. O tempo por cliente passou a variar conforme a leveza do SGP — não por limitação da extensão — e o operador deixou de alternar entre abas e copiar campos: passou a iniciar o fluxo e acompanhar a execução. A operação rodou com 2 pessoas: o desenvolvedor responsável pela ferramenta e pela migração, e uma pessoa do Financeiro, não fixa, para validações e boletos. O ganho não foi só velocidade: foi padronização do fluxo, validação defensiva, redução de retrabalho potencial e um ritmo operacional sustentável.",
      },
      constraints: [
        "Operar dentro das interfaces web legadas do SGP e da OLT, respeitando o timing de cada sistema, sem modificá-las.",
        "Restrições de CSP impediam injeção direta no main world — a comunicação precisava passar por uma ponte autenticada.",
        "Evitar ações no cliente ou na aba incorretos com validação cruzada de login e CPF.",
        "OLTs Fiberhome são sensíveis ao timing das requisições, exigindo atraso deliberado antes de escritas.",
        "O operador permanece responsável por revisar e confirmar etapas críticas; o modo simulação precisa bloquear qualquer escrita.",
        "Alinhar o ritmo da automação ao fluxo de conferência e faturamento do Financeiro.",
      ],
      architecture: [
        "Extensão Chrome Manifest V3 com sidebar em React 19/TypeScript renderizada em Shadow DOM e automação conduzida pelos content scripts.",
        "Service worker responsável por gerenciamento de abas, proxy de requisições e uma fila global que sincroniza o status entre abas.",
        "Script injetado no main world faz a ponte com a extensão via eventos customizados autenticados por token para contornar CSP com segurança.",
        "Camadas bem separadas: bibliotecas em TypeScript puro (automação, seletores, storage e schemas Zod) não importam React; hooks orquestram o estado; componentes apenas renderizam.",
        "Módulos de domínio para migração, comodato e serviços, cada um com seus próprios hooks, componentes, automação e utilitários.",
        "Estado no storage da extensão com escopo por aba, limpeza automática ao fechar a aba e backup por cliente a cada atualização.",
        "Extração de ícones em build-time gera SVGs inline e mantém o bundle leve.",
      ],
      decisions: [
        "Sidebar em Dark Mode com animação RGB no modo automático para manter os controles ao lado do fluxo do operador.",
        "Validação cruzada de identidade antes de agir e modo simulação explícito que bloqueia todas as escritas.",
        "Atraso de 400 ms antes de cada escrita em OLT Fiberhome, definido a partir do comportamento observado em campo.",
        "Eventos customizados autenticados por token em vez de injeção insegura de script no main world.",
        "Schemas Zod resilientes com fallback por campo e backup automático por cliente antes de qualquer alteração.",
      ],
      implementation: [
        "Coleta multi-ponto em telas de serviço, contrato, endereço IP e credenciais Wi-Fi.",
        "Descadastro (deauth) da ONU na OLT de origem e provisionamento no destino, com Vigia Online e alerta visual quando o cliente volta a ficar online.",
        "Fila global no service worker para várias abas trabalharem juntas, com atualização automática de status.",
        "Dashboard de ritmo de trabalho na sidebar, atalhos de teclado para navegar entre etapas e busca automática do cliente via parâmetro de URL.",
      ],
      challenges: [
        "Automação baseada em DOM em interfaces legadas é frágil: seletores e tempos precisam tolerar mudanças e variações.",
        "Projetar para falhas parciais — cliente offline, timeout ou divergência precisavam interromper o fluxo com segurança, sem deixar o cliente inconsistente entre os sistemas.",
        "Manter um ritmo operacional sustentável enquanto prazos jurídicos e administrativos definiam a janela real da migração.",
        "Acelerar o trabalho sem remover a revisão humana das etapas críticas.",
      ],
      outcomes: [
        "Toda a base de clientes foi migrada para o SGP .53 com integridade contratual, técnica e financeira preservada.",
        "O fluxo padronizado e validado sustentou a rotina diária de conferência e faturamento da operação.",
        "41 commits em 25 dias ativos ao longo de aproximadamente 6 meses — de um primeiro commit com 2 linhas a uma ferramenta usada em produção.",
      ],
      lessons: [
        "Verificações defensivas e estado explícito são essenciais ao automatizar sistemas que não controlamos.",
        "Boas ferramentas para operadores ampliam o julgamento humano em vez de tentar controle totalmente autônomo.",
        "O ritmo de entrega no mundo real depende tanto de restrições jurídicas e administrativas quanto de código — ferramentas devem manter os operadores rápidos durante a espera.",
      ],
      glossary: [
        { term: "OLT", definition: "Equipamento da operadora que conecta e gerencia os clientes de fibra." },
        { term: "ONU", definition: "Equipamento instalado no cliente que recebe o sinal de fibra da OLT." },
        { term: "Deauth / provisionamento", definition: "Descadastrar a ONU da OLT de origem (deauth) e autorizá-la na OLT de destino (provisionamento)." },
        { term: "SVA", definition: "Serviço de valor agregado, como pacotes e recursos adicionais vinculados ao plano do cliente." },
        { term: "CSP", definition: "Política de segurança do navegador que restringe quais scripts podem rodar na página." },
        { term: "Main world", definition: "Contexto JavaScript da própria página, onde a extensão só entra por meio de uma ponte autorizada." },
        { term: "Shadow DOM", definition: "Camada isolada de HTML/CSS onde a interface da extensão é renderizada para não conflitar com a página do SGP." },
      ],
      evidenceNote:
        "Linha do tempo, contagem de commits e médias operacionais verificadas a partir do histórico público do repositório e da documentação do projeto; dados de clientes e detalhes operacionais internos omitidos.",
      caseStudy: {
        metrics: {
          eyebrow: "Impacto em números",
          title: "O que mudou na operação",
          items: [
            { value: "~12 mil", label: "clientes migrados", note: "toda a base para o SGP .53" },
            {
              value: "−60%",
              label: "tempo por migração",
              note: "estimativa operacional · 6–10 min → 2–4 min",
            },
            {
              value: "200–250/dia",
              label: "ritmo médio de migrações",
              note: "ritmo operacional sustentável",
            },
            {
              value: "4 → 2 pessoas",
              label: "equipe planejada → operação real",
              note: "dev/migrador + apoio do Financeiro",
            },
          ],
        },
        comparison: {
          eyebrow: "Antes → Depois",
          title: "Da operação manual à extensão",
          beforeLabel: "Antes",
          beforeSubtitle: "Fluxo manual",
          afterLabel: "Depois",
          afterSubtitle: "Com a extensão",
          beforeTime: "6–10 min",
          afterTime: "2–4 min",
          timeUnit: "por cliente",
          beforeItems: [
            "Duas abas abertas, copiando dados entre sistemas.",
            "Cerca de 16 etapas sequenciais em múltiplas telas e validações.",
            "Alto risco de erro e retrabalho.",
            "Equipe estimada de 4 pessoas.",
          ],
          afterItems: [
            "Operador aciona e acompanha o fluxo.",
            "Validações defensivas e intervenção humana nos casos críticos.",
            "Até 5 migrações simultâneas, limitadas pela capacidade do SGP.",
            "~1% de erros/retrabalho — estimativa operacional não auditada.",
            "Operação com 2 pessoas: dev/migrador + apoio do Financeiro.",
          ],
        },
        flow: {
          eyebrow: "Fluxo",
          title: "Sete etapas, de ponta a ponta",
          steps: [
            "Coletar",
            "Validar",
            "Desativar na origem",
            "Ativar no destino",
            "Provisionar ONU",
            "Conferir online",
            "Financeiro",
          ],
          note: "Exceções — cliente offline, divergência de plano ou SVA, cliente ausente no destino, boleto já emitido — interrompem o fluxo para decisão humana.",
        },
        architecture: {
          eyebrow: "Arquitetura",
          title: "Uma ponte entre os dois SGP",
          source: { title: "SGP antigo", subtitle: ".35 · origem" },
          bridge: { title: "Extensão Chrome", subtitle: "MV3 · operação assistida" },
          target: { title: "SGP novo", subtitle: ".53 · destino" },
          layersLabel: "Camadas da extensão",
          layers: [
            "Sidebar do operador",
            "Service worker / fila global",
            "Ponte autenticada",
            "Validações defensivas",
            "Estado por aba",
          ],
          caption:
            "A extensão opera sobre as interfaces legadas do SGP e da OLT sem modificá-las; a fila global sincroniza as abas e mantém o estado sob controle. Construída em produção durante a própria migração, em paralelo a outras demandas de TI.",
        },
        timeline: {
          eyebrow: "Linha do tempo",
          title: "Da primeira linha ao encerramento",
          items: [
            { date: "14/04/2026", label: "Início — primeiro commit" },
            { date: "30/04/2026", label: "Funcional 1.0 de ponta a ponta" },
            { date: "Jun/2026", label: "Refatoração modular" },
            { date: "26/09/2026", label: "Último commit de código" },
            { date: "05/10/2026", label: "Migração concluída e projeto encerrado" },
          ],
          footnote:
            "41 commits em 25 dias ativos ao longo de ~6 meses. O encerramento demorou mais por motivos jurídicos e administrativos.",
        },
        details: {
          eyebrow: "Detalhes técnicos",
          title: "Para quem quiser ir mais fundo",
          intro: "O essencial está acima; aqui ficam as decisões, exceções e aprendizados de engenharia.",
          sections: [
            {
              title: "Decisões principais",
              bullets: [
                "Sidebar em dark mode ao lado do fluxo do operador, com destaque visual no modo automático.",
                "Camadas separadas: lógica pura em TypeScript, hooks para estado e componentes só para renderizar.",
                "Fila global no service worker para coordenar várias abas com status sincronizado.",
                "Ponte autenticada por eventos customizados para contornar CSP sem injeção insegura.",
                "Schemas Zod resilientes, com fallback por campo e backup automático por cliente.",
                "Módulos de domínio para migração, comodato e serviços.",
              ],
            },
            {
              title: "Desafios e exceções",
              bullets: [
                "DOM legado é frágil: seletores e tempos precisam tolerar variações de interface.",
                "Falhas parciais — cliente offline, timeout ou divergência — param o fluxo sem deixar cadastros inconsistentes entre os sistemas.",
                "Exceções reais: cliente comercial, troca de titularidade, cliente ausente no destino, divergência de plano/SVA e boleto já emitido.",
                "OLTs Fiberhome são sensíveis a timing; escritas exigem atraso deliberado.",
                "A ferramenta evoluiu em produção, enquanto a migração rodava e outras demandas de TI competiam pelo tempo.",
              ],
            },
            {
              title: "Salvaguardas operacionais",
              bullets: [
                "Validação cruzada de login e CPF antes de agir, evitando cliente ou aba incorretos.",
                "Modo simulação bloqueia todas as escritas.",
                "Atraso de 400 ms antes de cada escrita em OLT Fiberhome, definido a partir do comportamento em campo.",
                "Backup automático por cliente antes de cada alteração; estado por aba limpo ao fechar a aba.",
                "Reprocessamento seguro: operações idempotentes evitam duplicar efeitos ao repetir uma etapa.",
                "Operador revisa e confirma etapas críticas, em alinhamento com o Financeiro.",
              ],
            },
            {
              title: "Glossário",
              glossary: [
                { term: "OLT", definition: "Equipamento da operadora que conecta e gerencia clientes de fibra." },
                { term: "ONU", definition: "Equipamento no cliente que recebe o sinal de fibra da OLT." },
                { term: "Deauth / provisionamento", definition: "Descadastrar a ONU da OLT de origem e autorizá-la na OLT de destino." },
                { term: "SVA", definition: "Serviço de valor agregado, como pacotes extras vinculados ao plano do cliente." },
                { term: "CSP", definition: "Política de segurança do navegador que restringe quais scripts rodam na página." },
                { term: "Main world", definition: "Contexto JavaScript da própria página, acessado por uma ponte autorizada." },
                { term: "Shadow DOM", definition: "Camada isolada de HTML/CSS onde a interface da extensão renderiza sem conflitar com a página do SGP." },
              ],
            },
            {
              title: "Lições aprendidas",
              bullets: [
                "Verificações defensivas e estado explícito são essenciais ao automatizar sistemas que não controlamos.",
                "Boas ferramentas para operadores ampliam o julgamento humano em vez de buscar controle totalmente autônomo.",
                "O ritmo real depende tanto de restrições jurídicas e administrativas quanto de código.",
              ],
            },
          ],
          tooling: "Ferramentas de apoio: Biome · Knip · Lucide",
        },
        closing: {
          statement:
            "Automação com julgamento humano: a extensão acelerou o repetitivo e manteve as decisões críticas com quem conhece a operação.",
          ctaTitle: "Quer trocar ideia sobre este estudo de caso?",
          ctaText: "Se quiser conversar sobre a arquitetura, as decisões de engenharia ou os aprendizados da migração, entre em contato.",
          evidenceLabel: "Evidências e estimativas",
          evidenceText:
            "Linha do tempo, commits e médias verificados no repositório público e na documentação do projeto. −60% é estimativa operacional pelos pontos médios de 6–10 → 2–4 min; ~1% é estimativa operacional não auditada. Dados de clientes e detalhes operacionais internos omitidos.",
        },
      },
    },
    {
      slug: "production-line-supervisor",
      title: "Supervisor Inteligente de Linha de Produção",
      summary:
        "Projeto acadêmico de mecatrônica que simula uma linha de produção automatizada com supervisão em tempo real e indicadores de desempenho industrial.",
      statusLabel: "Acadêmico",
      visibilityLabel: "Privado",
      featured: true,
      domains: ["Mecatrônica", "Automação Industrial", "Software"],
      stack: ["React", "TypeScript", "Vite", "Zustand", "Tailwind CSS", "Chart.js", "Firebase"],
      context:
        "Projeto acadêmico do curso de Engenharia Mecatrônica. O repositório é privado; este estudo de caso reflete a descrição de alto nível verificada no perfil público.",
      problem:
        "Compreender e demonstrar o comportamento de uma linha industrial exige visibilidade, em tempo real, dos estados das estações, falhas e indicadores de desempenho.",
      constraints: [
        "Contexto de simulação (não se trata de um sistema implantado em fábrica).",
        "Necessidade de modelar múltiplas estações, cenários de falha e cálculos de indicadores de forma coerente.",
      ],
      architecture: [
        "Interface supervisória web para uma linha de produção simulada com múltiplas estações.",
        "Gerenciamento de estado para representar estados das máquinas, eventos e cenários configuráveis.",
        "Visualização do status da linha e de indicadores históricos/em tempo real.",
      ],
      decisions: [
        "Foco em indicadores em tempo real, como disponibilidade, desempenho, qualidade e OEE, conectando visualização de software a conceitos de engenharia industrial.",
        "Inclusão de injeção de falhas e parâmetros configuráveis para explorar o comportamento em diferentes cenários.",
      ],
      implementation: [
        "Construção de uma visualização 2D da linha com estados das máquinas, alertas e exibição de métricas.",
        "Implementação de velocidade de produção configurável e controles de cenário para experimentação.",
      ],
      challenges: [
        "Manter o modelo de simulação compreensível ao representar múltiplas estações e indicadores interdependentes.",
      ],
      outcomes: [
        "Simulação supervisória completa que demonstra a integração entre software, visualização e conceitos de métricas industriais.",
        "Nenhuma implantação pública ou medição em produção é reivindicada.",
      ],
      lessons: [
        "Boas interfaces de supervisão tornam o estado e o desempenho do sistema legíveis, o que é fundamental para automação e melhoria contínua.",
      ],
      evidenceNote:
        "Resumo de alto nível baseado na descrição verificada do perfil público; o código-fonte não está disponível publicamente.",
    },
  ],
  archive: [
    {
      title: "CRM–SGP (Projeto Comercial)",
      description:
        "Extensão de navegador para transferir e auxiliar o preenchimento estruturado de dados entre fluxos de CRM e SGP, com revisão do operador antes do envio.",
      stack: ["TypeScript", "React", "Vite", "Extensão Chrome"],
      note: "Privado",
    },
    {
      title: "Protótipo de Auditoria SGP & SVA",
      description:
        "Extensão protótipo que explora verificações de elegibilidade para migração e fluxos de auditoria de SVA em ambientes SGP.",
      stack: ["React", "TypeScript", "Vite", "Extensão Chrome"],
      note: "Privado",
    },
    {
      title: "AIClip",
      description:
        "Utilitário desktop open source em Electron para combinar arquivos de texto de projetos em uma saída estruturada para revisão e depuração assistida por IA.",
      stack: ["Electron", "JavaScript", "Node.js"],
      href: "https://github.com/Vituali/AIClip",
    },
  ],
  skillGroups: [
    {
      title: "Engenharia de Software",
      practical: [
        "TypeScript e JavaScript para aplicações web e ferramentas",
        "React e Next.js (App Router) para interfaces de produto",
        "Python para automação e scripts no lado de serviços",
        "APIs REST, validação de dados e design orientado à integração",
      ],
      learning: ["Arquitetura backend e padrões de sistemas distribuídos em maior profundidade"],
    },
    {
      title: "Sistemas e Integração",
      practical: [
        "Extensões de navegador (Chrome MV3) para automação de fluxos",
        "Integração com sistemas web e ferramentas operacionais existentes",
        "Contratos versionados e troca de dados orientada a esquemas",
        "Controle de acesso por papéis e práticas de documentação operacional",
      ],
      learning: ["Governança formal de APIs e topologias de integração em maior escala"],
    },
    {
      title: "Infraestrutura e Dados",
      practical: [
        "PostgreSQL e modelagem relacional em contextos de projeto",
        "Ambientes baseados em Docker e fluxos de CI/CD (ex.: GitHub Actions)",
        "Serviços Firebase (Auth, Realtime Database, Firestore) em projetos de aplicação",
        "Ambientes operacionais Linux e Windows",
      ],
      learning: ["Observabilidade avançada, endurecimento de segurança e automação de redes"],
    },
    {
      title: "Redes e Operações",
      practical: [
        "Fundamentos de redes/telecom no trabalho operacional (FTTH, PPPoE, IPv4/IPv6, diagnóstico)",
        "Tradução de necessidades operacionais em ferramentas e melhorias de processo",
      ],
      learning: ["Automação e sistemas de monitoramento de redes em maior profundidade"],
    },
    {
      title: "Automação e Mecatrônica",
      practical: [
        "Análise de processos e automação de fluxos repetitivos",
        "Conceitos de supervisão industrial e indicadores (ex.: OEE) em projetos acadêmicos",
      ],
      learning: ["Sistemas embarcados, robótica e integração mais estreita entre software e hardware"],
    },
  ],
};

export const dictionaries: Record<Locale, Dictionary> = { en, pt };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
