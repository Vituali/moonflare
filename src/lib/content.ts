export type ProjectStatus = "Professional" | "Academic" | "Open source" | "Private";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  status: ProjectStatus;
  visibility: "Public" | "Private";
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
};

export const site = {
  name: "Moonflare Development",
  domain: "https://moonflare.com.br",
  tagline: "Projetos e soluções em sistemas, automação e integração.",
  description:
    "Um registro organizado dos projetos, estudos de caso e soluções que Victor Henrique constrói em sistemas, automação, integração e tecnologia aplicada a negócio.",
  author: "Victor Henrique",
  role: "Analista de Soluções de TI · Estudante de Engenharia Mecatrônica",
  location: "Teresópolis, RJ, Brasil",
  github: "https://github.com/Vituali",
  linkedin: "https://linkedin.com/in/victorhen",
  email: "contato@moonflare.com.br",
};

export const projects: Project[] = [
  {
    slug: "nexus",
    title: "Nexus — Integrated Telecom Operations Platform",
    summary:
      "A private, multi-service platform for telecom operations combining CRM workflows, knowledge management, network visibility, and operational automation.",
    status: "Professional",
    visibility: "Private",
    featured: true,
    domains: ["Software", "Systems Architecture", "Infrastructure", "Automation"],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Python",
      "PostgreSQL",
      "Drizzle ORM",
      "Docker",
      "GitHub Actions",
      "Zod",
    ],
    context:
      "Active internal work at ATI Internet. Nexus is described here at a high level based on verified profile and repository documentation; source code and operational details are private.",
    problem:
      "Telecom operations involved fragmented workflows across customer service, commercial management, network data, and internal documentation, creating manual effort and inconsistent operational visibility.",
    constraints: [
      "Must integrate with existing operational systems and processes rather than replace them all at once.",
      "Operational data handling requires care: workflows should avoid exposing personal or sensitive customer information.",
      "Deployment and changes need to be reliable in a real production environment.",
    ],
    architecture: [
      "Web CRM built with Next.js and React for operational, commercial, and metrics workflows.",
      "Python services (including the Fibrinha bot) for automation, data collection, and integrations.",
      "PostgreSQL as the primary data store with schema-driven data access.",
      "Versioned inter-service contracts (JSON schemas/samples) to formalize communication boundaries.",
      "Docker-based deployment with CI/CD automation and self-hosted runners for production delivery.",
      "Chrome extension components to connect browser workflows with internal systems where appropriate.",
    ],
    decisions: [
      "Adopted a contract-first approach for inter-service communication to reduce integration drift.",
      "Separated concerns across web, bot, extension, and infrastructure modules within a monorepo.",
      "Used role-based access control and documentation gates to support governance and maintainability.",
      "Prioritized aggregated operational telemetry over personal data in integrations.",
    ],
    implementation: [
      "Implemented modules for commercial workflows, metrics/market views, CS/NOC inventory visibility, task tracking, and an integrated knowledge base.",
      "Built automation and ingestion flows that push structured, aggregated data into the platform.",
      "Established CI checks, deployment workflows, and operational documentation practices.",
    ],
    challenges: [
      "Evolving architecture while the platform is actively used in operations.",
      "Bridging legacy and modern systems without disrupting day-to-day work.",
      "Balancing delivery speed with reliability, access control, and maintainability.",
    ],
    outcomes: [
      "A unified internal platform direction that brings multiple operational domains into one system.",
      "Documented engineering practices (contracts, CI/CD, modular structure) supporting ongoing development.",
      "Specific business metrics are not publicly disclosed.",
    ],
    lessons: [
      "Clear contracts and boundaries make distributed operational systems easier to evolve.",
      "Automation delivers the most value when it fits existing human workflows instead of fighting them.",
      "Documentation and governance are part of the system, not an afterthought.",
    ],
    evidenceNote:
      "High-level summary only. Verified via public profile description and repository documentation; confidential operational details omitted.",
  },
  {
    slug: "ati-v2",
    title: "ATI V2 — Support Operations Ecosystem",
    summary:
      "A monorepo ecosystem combining a Chrome extension and an administrative web panel to streamline telecom support workflows.",
    status: "Professional",
    visibility: "Public",
    featured: true,
    domains: ["Software", "Automation", "Systems Integration"],
    stack: [
      "TypeScript",
      "React",
      "Vite",
      "Chrome Extension (MV3)",
      "Firebase (Auth, Realtime Database, Firestore)",
    ],
    links: [
      { label: "GitHub repository", href: "https://github.com/Vituali/ati" },
    ],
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
      "A Chrome extension that automated most of a real migration of about 12k clients from the old SGP (.35) to the new SGP (.53), a move driven by a CNPJ change, new technologies and a new system format. It preserved each client’s contractual, technical and financial integrity so billing stayed correct, while critical validations and decisions remained with a human operator in alignment with Finance. With the whole client base migrated, the project was retired after the migration ended.",
    status: "Professional",
    visibility: "Public",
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
    links: [
      {
        label: "GitHub repository",
        href: "https://github.com/Vituali/extensao-migracao",
      },
    ],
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
  },
  {
    slug: "production-line-supervisor",
    title: "Intelligent Production Line Supervisor",
    summary:
      "An academic mechatronics project simulating an automated production line with real-time supervision and industrial performance indicators.",
    status: "Academic",
    visibility: "Private",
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
];

export const archive: { title: string; description: string; stack: string[]; href?: string; note?: string }[] = [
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
];

export const skillGroups = [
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
];
