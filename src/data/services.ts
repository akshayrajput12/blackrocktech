import { SITE_ASSETS } from "@/data/assets";
import type {
  ServiceDetailItem,
  ServiceProcessStep,
} from "@/types/service";

export const HOME_SERVICES_SECTION_DATA = {
  eyebrow: "• Our services",
  headline: "Comprehensive software, UI/UX & data science services.",
  description:
    "From UX discovery and bespoke design systems to full-stack engineering, AI data pipelines, and cloud deployment.",
  thumbnail: SITE_ASSETS.fullstackStudio,
};

export const SERVICES_PAGE_DATA = {
  eyebrow: "• Our services",
  collaboration: "Now partnered with BioClinPharm",
  headlinePrimary: "Seven capabilities.",
  headlineSecondary: "One unified engineering studio.",
  description:
    "BlackRock Tech designs and engineers full-stack software, intuitive UI/UX systems, applied data science, cloud infrastructure, and specialized enterprise technology in strategic partnership with BioClinPharm.",
  primaryCta: { label: "Explore all services", href: "#services-list" },
  secondaryCta: { label: "Start an enquiry", href: "#enquiry" },
  heroAsset: SITE_ASSETS.fullstackStudio,
  heroCaption:
    "Full-stack engineering, UI/UX systems & applied data science delivery",
  lifecycleEyebrow: "• Delivery philosophy",
  lifecycleBadge: "BlackRock Tech × BioClinPharm",
  lifecycleStatement:
    "From product discovery and UI/UX systems to cloud deployment and AI automation, we ship reliable digital platforms built to scale across global enterprises and life sciences partners.",
  architectureEyebrow: "• Service architecture",
  architectureHeadline: "Seven specialized capabilities.",
  architectureCaption:
    "Select a row to expand scope details or open the full service specification.",
  capabilitiesEyebrow: "• Capabilities & advantages",
  capabilitiesHeadlinePrimary: "Why teams build with BlackRock Tech",
  capabilitiesHeadlineSecondary: "now partnered with BioClinPharm.",
  capabilitiesImages: [
    {
      number: "01",
      label: "Full-stack web & API architecture",
      asset: SITE_ASSETS.fullstackStudio,
    },
    {
      number: "02",
      label: "UI/UX & interactive systems",
      asset: SITE_ASSETS.uiuxDesignSystems,
    },
    {
      number: "03",
      label: "Applied AI & product studio",
      asset: SITE_ASSETS.techStudioTeam,
    },
  ],
  advantages: [
    {
      number: "01",
      title: "Product-First Engineering",
      description:
        "Full-stack developers, UI/UX designers, data scientists, and DevOps architects working as one embedded squad.",
      highlighted: false,
    },
    {
      number: "02",
      title: "Production Rigor",
      description:
        "Automated testing, strict TypeScript contracts, accessibility audits, and hardened CI/CD built into every release.",
      highlighted: false,
    },
    {
      number: "03",
      title: "Global Delivery",
      description:
        "Serving product organizations worldwide with aligned engineering and partnership hubs across the US and India.",
      highlighted: false,
    },
    {
      number: "04",
      title: "BioClinPharm Alliance",
      description:
        "Strategic domain partnership combining modern software craft with BioClinPharm's clinical and data expertise.",
      highlighted: true,
    },
  ],
  processEyebrow: "• Delivery process",
  processHeadline: "Five structured stages from discovery to production.",
  processCaption: "Modern software & design execution model",
  ctaCollaboration: "Now partnered with BioClinPharm",
  ctaHeadline: "Ready to build your next digital platform?",
  ctaButtonLabel: "Start an enquiry",
};

export const SERVICE_PROCESS_STEPS: ServiceProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    description: "Product scoping, technical architecture, and user journey mapping.",
  },
  {
    number: "02",
    title: "UI/UX Design",
    description: "Tokenized design systems, interactive prototypes, and usability QA.",
  },
  {
    number: "03",
    title: "Full-Stack Build",
    description: "Modular frontend, distributed APIs, and ML pipeline engineering.",
  },
  {
    number: "04",
    title: "QA & Hardening",
    description: "Automated Playwright suites, load benchmarking, and security audits.",
  },
  {
    number: "05",
    title: "Scale & Operate",
    description: "Zero-downtime cloud releases, observability, and continuous iteration.",
  },
];

export const SERVICE_ENQUIRY_DATA = {
  eyebrow: "• Service enquiry",
  defaultEyebrow: "• Start an enquiry",
  headlinePrimary: "Scope your",
  headlineSecondary: "engineering build.",
  description:
    "Select a capability area and share your product roadmap. Our engineering and design leads respond across our United States and India studios.",
  email: "hr@bioclinpharm.com",
  indiaPhones: "India: +91-9182665924 / +91-9390281309",
  usaPhone: "USA: +1 (484) 630-1569",
  offices: [
    "Bangalore: #11, Bhannergerghatta road, Bangalore, Karnataka, India Pincode-560076",
    "Hyderabad: Flat - 14, Block-B, Maheshwari Towers, Prem Nagar Rd, Shyam Rao Nagar, Banjara Hills, Hyderabad, Telangana",
    "Devon, PA: 332 Sugartown Road, Devon, Pennsylvania, 19333",
    "Cincinnati, OH: Riddle Road, Cincinnati, Ohio, 45220",
  ],
  submitLabel: "Submit enquiry",
  footerNote: "BlackRock Tech · Now partnered with BioClinPharm",
};

export const SERVICES_DETAIL_DATA: ServiceDetailItem[] = [
  {
    id: "full-stack",
    slug: "full-stack-software-development",
    number: "(01)",
    title: "Full-Stack Software Development",
    shortTitle: "Full-Stack",
    heroHeadlineTop: "Full-stack systems,",
    heroHeadlineMuted: "engineered for resilience.",
    summary:
      "End-to-end web application development across Next.js, React, TypeScript, Node.js, Python, and relational databases with strict API contracts and sub-second responsiveness.",
    heroAsset: SITE_ASSETS.fullstackStudio,
    heroCaption: "Modular Next.js storefronts, SaaS platforms & distributed API layers",
    architectureEyebrow: "• Core capabilities",
    architectureSummary:
      "Type-safe full-stack engineering designed for rapid iteration, clean data modeling, and long-term maintainability.",
    ctaLabel: "Scope a full-stack build",
    overviewStatement:
      "From greenfield SaaS platforms to complex legacy modernization, we architect cleanly separated frontends and high-throughput backends without technical debt.",
    overviewColumns: [
      {
        heading: "Modern Web & Edge Frontends",
        body: "Server-first React and Next.js App Router architectures pairing edge caching, streaming Suspense boundaries, and crisp interactive state management.",
      },
      {
        heading: "Scalable API & Data Layers",
        body: "Well-documented REST and GraphQL services, PostgreSQL schema design, background job queues, and multi-tenant authorization built cleanly from day one.",
      },
    ],
    includedTitle: "Full-Stack Stack",
    includedDescription:
      "Production deliverables crafted to keep engineering velocity high long after launch.",
    includedItems: [
      "Next.js App Router & TypeScript architecture",
      "REST, GraphQL & WebSocket API development",
      "PostgreSQL, Prisma & Redis data modeling",
      "Role-based auth, SSO & multi-tenancy",
      "Webhook pipelines & third-party integrations",
      "Performance budgets & Core Web Vitals tuning",
    ],
    deliverablesHeading: "Six core full-stack deliverables",
    deliverablesCaption: "Clean repositories, automated checks & deployment pipelines",
    deliverables: [
      {
        number: "01",
        icon: "code",
        title: "Frontend Application Shell",
        description:
          "Modular React & TypeScript component hierarchy with SSR/streaming routes and responsive breakpoints.",
      },
      {
        number: "02",
        icon: "dataset",
        title: "Database & Schema Layer",
        description:
          "Normalized PostgreSQL migrations, indexed query patterns, and strict validation schemas.",
      },
      {
        number: "03",
        icon: "schema",
        title: "API & Integration Gateway",
        description:
          "Typed backend services, rate-limited endpoints, and resilient external service connectors.",
      },
      {
        number: "04",
        icon: "factCheck",
        title: "Auth & Access Control",
        description:
          "Session security, RBAC permissions, audit trails, and organization workspace isolation.",
      },
      {
        number: "05",
        icon: "analytics",
        title: "Telemetry & Error Tracking",
        description:
          "Structured logs, trace IDs, latency metrics, and proactive incident alerting.",
      },
      {
        number: "06",
        icon: "package",
        title: "CI/CD Release Bundle",
        description:
          "Automated build checks, container packaging, and repeatable staging/production rollouts.",
        highlighted: true,
      },
    ],
    tools: {
      primary: ["Next.js", "TypeScript", "React", "Node.js", "PostgreSQL", "Python"],
      secondary: ["GraphQL", "Prisma", "Redis", "Docker", "Tailwind CSS", "Playwright", "REST"],
    },
    tags: ["Next.js", "TypeScript", "APIs", "PostgreSQL"],
    relatedSlugs: [
      "ui-ux-product-design",
      "data-science-and-ai-engineering",
      "cloud-infrastructure-and-devops",
    ],
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-product-design",
    number: "(02)",
    title: "UI/UX & Product Design",
    shortTitle: "UI/UX Design",
    heroHeadlineTop: "UI/UX & motion systems,",
    heroHeadlineMuted: "crafted for clarity.",
    summary:
      "Research-backed user experiences, design token libraries, Figma-to-code component systems, and fluid GSAP & Framer Motion interactions that make complex workflows effortless.",
    heroAsset: SITE_ASSETS.uiuxDesignSystems,
    heroCaption: "Semantic design tokens, kinetic typography & interactive motion architecture",
    architectureEyebrow: "• Design system architecture",
    architectureSummary:
      "Cohesive visual language spanning wireframes, high-craft interactive prototypes, and accessible frontend primitives.",
    ctaLabel: "Discuss UI/UX design",
    overviewStatement:
      "Great software feels immediate. We translate dense enterprise logic into editorial interfaces anchored by root semantic tokens, thoughtful motion, and WCAG compliance.",
    overviewColumns: [
      {
        heading: "UX Discovery & Information Architecture",
        body: "Task flow mapping, user interviews, rapid clickable wireframes, and usability testing before engineering commits a single line of UI code.",
      },
      {
        heading: "Tokenized UI & Motion Language",
        body: "Figma component kits paired 1:1 with Tailwind v4 CSS variables, responsive typography scales, GSAP ScrollTrigger choreography, and Framer Motion states.",
      },
    ],
    includedTitle: "Design Scope",
    includedDescription:
      "Everything needed to unify product consistency across web, mobile, and internal tools.",
    includedItems: [
      "UX audits, user flows & journey mapping",
      "Interactive Figma prototypes & hi-fi screens",
      "Semantic root color & typography tokens",
      "Reusable React / Shadcn UI component kits",
      "GSAP, Framer Motion & smooth scroll motion",
      "WCAG AA contrast & keyboard navigation QA",
    ],
    deliverablesHeading: "Six core UI/UX deliverables",
    deliverablesCaption: "Design tokens & production-ready interaction specs",
    deliverables: [
      {
        number: "01",
        icon: "schema",
        title: "Product Wireframes & Flows",
        description:
          "Clear information hierarchy and edge-case state diagrams across primary user tasks.",
      },
      {
        number: "02",
        icon: "dataset",
        title: "Design System Foundations",
        description:
          "Root CSS token architecture covering palette surfaces, type ramps, spacing, and radii.",
      },
      {
        number: "03",
        icon: "code",
        title: "Interactive Component Library",
        description:
          "Accessible buttons, drawers, tables, modals, and forms aligned directly between Figma and code.",
      },
      {
        number: "04",
        icon: "analytics",
        title: "Motion & Micro-Interaction Spec",
        description:
          "Spring physics, hover transitions, page preloaders, and scroll-scrub choreography.",
      },
      {
        number: "05",
        icon: "factCheck",
        title: "Usability & A11y Verification",
        description:
          "Screen-reader semantics, focus rings, contrast checks, and mobile touch target audits.",
      },
      {
        number: "06",
        icon: "package",
        title: "Brand & Documentation Handoff",
        description:
          "Design guidelines, usage rules, and developer documentation ready for multi-team adoption.",
        highlighted: true,
      },
    ],
    tools: {
      primary: ["Figma", "Tailwind v4", "Framer Motion", "GSAP", "Shadcn UI", "CSS Tokens"],
      secondary: ["Lenis", "WCAG AA", "Storybook", "SVG Motion", "Responsive Grid", "Prototyping"],
    },
    tags: ["Design Systems", "Figma", "GSAP Motion", "UX Research"],
    relatedSlugs: [
      "full-stack-software-development",
      "mobile-and-cross-platform-apps",
      "enterprise-tech-and-clinical-systems",
    ],
  },
  {
    id: "data-science-ai",
    slug: "data-science-and-ai-engineering",
    number: "(03)",
    title: "Data Science & AI Engineering",
    shortTitle: "Data & AI",
    heroHeadlineTop: "Applied data science,",
    heroHeadlineMuted: "from pipelines to decisions.",
    summary:
      "Production machine learning, analytics warehouses, predictive modeling, and domain-grounded LLM workflows built with measurable evaluation and governance.",
    heroAsset: SITE_ASSETS.heroAnalytics,
    heroCaption: "Statistical modeling, ETL data engineering & evaluated AI workflows",
    architectureEyebrow: "• Intelligence pipeline",
    architectureSummary:
      "Turning fragmented operational datasets into governed analytics warehouses, forecasting models, and decision support tools.",
    ctaLabel: "Explore Data & AI scope",
    overviewStatement:
      "AI only creates value when the underlying data foundation is trustworthy. We connect ingestion, transformation, modeling, and executive dashboards in one transparent loop.",
    overviewColumns: [
      {
        heading: "Data Engineering & Warehousing",
        body: "Automated ETL/ELT pipelines, schema quality checks, anomaly detection, and analytical stores built on Snowflake, BigQuery, or PostgreSQL.",
      },
      {
        heading: "ML Models & LLM Applications",
        body: "Predictive scoring, retrieval-augmented generation (RAG), human-in-the-loop review tooling, and automated regression evaluations.",
      },
    ],
    includedTitle: "Data & AI Scope",
    includedDescription:
      "Rigorous data science engineered for accuracy, auditability, and low latency.",
    includedItems: [
      "Python ETL/ELT data pipelines & orchestration",
      "Predictive analytics & time-series forecasting",
      "LLM copilots, RAG retrieval & eval harnesses",
      "Executive BI dashboards & KPI semantic layers",
      "Data validation rules & drift monitoring",
      "Model versioning & reproducible notebooks",
    ],
    deliverablesHeading: "Six core Data & AI deliverables",
    deliverablesCaption: "Governed pipelines, evaluated models & decision UIs",
    deliverables: [
      {
        number: "01",
        icon: "dataset",
        title: "Ingestion & ETL Pipelines",
        description:
          "Scheduled and streaming connectors normalizing multi-source data with idempotent retries.",
      },
      {
        number: "02",
        icon: "schema",
        title: "Analytical Warehouse Schema",
        description:
          "Clean staging and mart layers with automated data-quality assertions on every run.",
      },
      {
        number: "03",
        icon: "analytics",
        title: "Predictive & Statistical Models",
        description:
          "Validated regression, classification, and forecasting pipelines tuned to domain metrics.",
      },
      {
        number: "04",
        icon: "code",
        title: "AI Workflow & RAG Services",
        description:
          "Grounded retrieval services with citation tracing, guardrails, and structured JSON output.",
      },
      {
        number: "05",
        icon: "factCheck",
        title: "Evaluation & Accuracy Suite",
        description:
          "Benchmark datasets measuring precision, hallucination rates, and latency regressions.",
      },
      {
        number: "06",
        icon: "package",
        title: "Interactive Analytics Portal",
        description:
          "Custom web dashboards putting live trends, filters, and exportable reports in team hands.",
        highlighted: true,
      },
    ],
    tools: {
      primary: ["Python", "PyTorch", "Pandas", "SQL", "dbt", "FastAPI"],
      secondary: ["Airflow", "Snowflake", "BigQuery", "Scikit-learn", "Vector Search", "Telemetry"],
    },
    tags: ["Machine Learning", "ETL", "LLM Workflows", "Analytics"],
    relatedSlugs: [
      "full-stack-software-development",
      "enterprise-tech-and-clinical-systems",
      "cloud-infrastructure-and-devops",
    ],
  },
  {
    id: "mobile-apps",
    slug: "mobile-and-cross-platform-apps",
    number: "(04)",
    title: "Mobile & Cross-Platform Apps",
    shortTitle: "Mobile Apps",
    heroHeadlineTop: "Mobile products,",
    heroHeadlineMuted: "built for daily engagement.",
    summary:
      "Responsive iOS, Android, and cross-platform React Native applications featuring offline sync, biometric security, real-time notifications, and native-grade gestures.",
    heroAsset: SITE_ASSETS.heroDna,
    heroCaption: "Cross-platform mobile apps, offline-first sync & App Store releases",
    architectureEyebrow: "• Mobile architecture",
    architectureSummary:
      "Shared business logic and native-feeling UI primitives across iOS and Android without maintaining fragmented teams.",
    ctaLabel: "Plan a mobile release",
    overviewStatement:
      "Mobile workflows demand instant startup times, resilient offline caching, and tactile feedback—even on unreliable field networks.",
    overviewColumns: [
      {
        heading: "Cross-Platform Velocity",
        body: "React Native and Expo toolchains sharing typed contracts with your web backend so features ship in lockstep across screens.",
      },
      {
        heading: "Offline-First & Field Reliability",
        body: "Encrypted local storage, background synchronization queues, push notifications, and graceful conflict resolution.",
      },
    ],
    includedTitle: "Mobile Scope",
    includedDescription:
      "Full lifecycle mobile delivery from prototype validation to store compliance.",
    includedItems: [
      "React Native & native iOS/Android modules",
      "Offline-first caching & sync queues",
      "Biometric authentication & secure keychains",
      "Push notifications & deep-link routing",
      "Crash reporting & frame-rate profiling",
      "App Store & Google Play release automation",
    ],
    deliverablesHeading: "Six core mobile deliverables",
    deliverablesCaption: "High-fps mobile apps engineered from design to store approval",
    deliverables: [
      {
        number: "01",
        icon: "schema",
        title: "Mobile UX & Gesture Flows",
        description:
          "Thumb-zone ergonomics, native navigation stacks, and adaptive dark/light themes.",
      },
      {
        number: "02",
        icon: "code",
        title: "Cross-Platform Codebase",
        description:
          "Modular React Native architecture with strict TypeScript sharing backend SDK models.",
      },
      {
        number: "03",
        icon: "dataset",
        title: "Local Cache & Offline Sync",
        description:
          "Persistent on-device state that queues updates cleanly during connectivity drops.",
      },
      {
        number: "04",
        icon: "factCheck",
        title: "Device Security & Auth",
        description:
          "Face ID / Touch ID integration, token refresh locks, and encrypted payload storage.",
      },
      {
        number: "05",
        icon: "analytics",
        title: "Real-Time Telemetry",
        description:
          "ANR monitoring, startup timing, and funnel analytics across iOS and Android builds.",
      },
      {
        number: "06",
        icon: "package",
        title: "EAS / Fastlane Release Pipeline",
        description:
          "Signed OTA updates, TestFlight tracks, and Google Play production rollouts.",
        highlighted: true,
      },
    ],
    tools: {
      primary: ["React Native", "TypeScript", "Expo", "iOS", "Android", "SQLite"],
      secondary: ["Reanimated", "Push APNs", "FCM", "Fastlane", "TestFlight", "REST / GraphQL"],
    },
    tags: ["iOS & Android", "React Native", "Offline Sync", "Store Ops"],
    relatedSlugs: [
      "ui-ux-product-design",
      "full-stack-software-development",
      "qa-automation-and-security",
    ],
  },
  {
    id: "cloud-devops",
    slug: "cloud-infrastructure-and-devops",
    number: "(05)",
    title: "Cloud Infrastructure & DevOps",
    shortTitle: "Cloud & DevOps",
    heroHeadlineTop: "Cloud infrastructure,",
    heroHeadlineMuted: "automated by design.",
    summary:
      "Infrastructure-as-code architectures, containerized deployments, zero-downtime CI/CD pipelines, FinOps cost optimization, and full-stack observability.",
    heroAsset: SITE_ASSETS.reelCdiscMatrix,
    heroCaption: "Terraform IaC, Kubernetes orchestration & resilient deployment workflows",
    architectureEyebrow: "• Platform engineering",
    architectureSummary:
      "Version-controlled environments across AWS, GCP, Azure, or Vercel with reproducible disaster recovery.",
    ctaLabel: "Audit cloud architecture",
    overviewStatement:
      "Infrastructure should accelerate developers, not bottleneck releases. We codify networking, secrets, scaling rules, and alerts in version-controlled templates.",
    overviewColumns: [
      {
        heading: "Infrastructure as Code & Containers",
        body: "Repeatable Terraform modules, Docker multi-stage images, VPC isolation, and automated autoscaling tuned to actual traffic curves.",
      },
      {
        heading: "Observability & Incident Readiness",
        body: "Centralized OpenTelemetry traces, SLO dashboards, synthetic uptime checks, and blue-green rollbacks in seconds.",
      },
    ],
    includedTitle: "Cloud & DevOps Scope",
    includedDescription:
      "Hardened production platforms built for uptime, security, and cost control.",
    includedItems: [
      "Terraform / IaC multi-environment provisioning",
      "Docker & Kubernetes workload orchestration",
      "GitHub Actions zero-downtime CI/CD pipelines",
      "Secrets management & VPC network hardening",
      "OpenTelemetry, Prometheus & log aggregation",
      "Cloud spend optimization & backup drills",
    ],
    deliverablesHeading: "Six core DevOps deliverables",
    deliverablesCaption: "Predictable releases & observable cloud topologies",
    deliverables: [
      {
        number: "01",
        icon: "schema",
        title: "Network & VPC Blueprint",
        description:
          "Private subnets, WAF policies, TLS termination, and least-privilege IAM boundaries.",
      },
      {
        number: "02",
        icon: "code",
        title: "Terraform IaC Modules",
        description:
          "Declarative cloud infrastructure parity across development, staging, and production.",
      },
      {
        number: "03",
        icon: "package",
        title: "CI/CD Deployment Workflows",
        description:
          "Automated lint, test, container build, security scan, and canary release gates.",
      },
      {
        number: "04",
        icon: "analytics",
        title: "Observability & SLO Stack",
        description:
          "Dashboards tracking p95 latency, saturation, error budgets, and queue depth.",
      },
      {
        number: "05",
        icon: "factCheck",
        title: "Disaster Recovery Runbooks",
        description:
          "Automated database snapshots, point-in-time recovery verification, and rollback playbooks.",
      },
      {
        number: "06",
        icon: "dataset",
        title: "FinOps & Scaling Controls",
        description:
          "Rightsized compute instances, autoscaling bounds, and budget anomaly alerts.",
        highlighted: true,
      },
    ],
    tools: {
      primary: ["AWS", "GCP", "Docker", "Kubernetes", "Terraform", "GitHub Actions"],
      secondary: ["Vercel", "Cloudflare", "OpenTelemetry", "Grafana", "IAM", "FinOps"],
    },
    tags: ["AWS & GCP", "Terraform", "Kubernetes", "CI/CD"],
    relatedSlugs: [
      "full-stack-software-development",
      "qa-automation-and-security",
      "data-science-and-ai-engineering",
    ],
  },
  {
    id: "enterprise-clinical",
    slug: "enterprise-tech-and-clinical-systems",
    number: "(06)",
    title: "Enterprise Tech & BioClinPharm Solutions",
    shortTitle: "BioClinPharm Alliance",
    heroHeadlineTop: "Enterprise & BioClinPharm,",
    heroHeadlineMuted: "technology meets domain depth.",
    summary:
      "Custom enterprise portals, regulated workflow automation, and clinical data platforms engineered through BlackRock Tech's strategic partnership with BioClinPharm.",
    heroAsset: SITE_ASSETS.partnerLabPreview,
    heroCaption: "BlackRock Tech × BioClinPharm strategic engineering & regulated systems",
    architectureEyebrow: "• Strategic partnership",
    architectureSummary:
      "Where BlackRock Tech's full-stack software and AI engineering meet BioClinPharm's clinical, data, and regulatory domain leadership.",
    ctaLabel: "Explore partnership solutions",
    overviewStatement:
      "Complex industries need software teams who understand governance from day one. Together with BioClinPharm, we modernize life sciences and regulated enterprise operations.",
    overviewColumns: [
      {
        heading: "Enterprise Portals & Workflow Systems",
        body: "Role-governed operational dashboards, audit-logged approval engines, document automation, and secure vendor/partner portals.",
      },
      {
        heading: "BioClinPharm Joint Capabilities",
        body: "Clinical data standardization portals, study milestone trackers, biostatistics automation interfaces, and submission-ready document workflows.",
      },
    ],
    includedTitle: "Partnership Scope",
    includedDescription:
      "Dedicated software engineering paired with specialized BioClinPharm clinical expertise.",
    includedItems: [
      "Custom enterprise operations & trial portals",
      "Audit-logged approvals & Role-Based Access",
      "Clinical data workflows & CDISC validation UI",
      "Automated analytics reporting & PDF generation",
      "ERP, CRM & legacy database modernization",
      "Cross-continental US & India delivery pods",
    ],
    deliverablesHeading: "Six core enterprise & alliance deliverables",
    deliverablesCaption: "Auditable enterprise software & joint BioClinPharm solutions",
    deliverables: [
      {
        number: "01",
        icon: "schema",
        title: "Enterprise Domain Blueprint",
        description:
          "System architecture uniting legacy records, modern web portals, and compliance rules.",
      },
      {
        number: "02",
        icon: "code",
        title: "Sponsor & Study Portals",
        description:
          "Interactive operational dashboards tracking milestones, documents, and team tasks.",
      },
      {
        number: "03",
        icon: "dataset",
        title: "Regulated Data Pipelines",
        description:
          "Structured validation workflows supporting life sciences and BioClinPharm standards.",
      },
      {
        number: "04",
        icon: "factCheck",
        title: "Immutable Audit Trails",
        description:
          "Timestamped action logs, granular user roles, and exportable compliance reports.",
      },
      {
        number: "05",
        icon: "analytics",
        title: "Joint Technical Advisory",
        description:
          "Shared architecture reviews pairing BlackRock Tech engineers with BioClinPharm leads.",
      },
      {
        number: "06",
        icon: "package",
        title: "Managed Enterprise Rollout",
        description:
          "Staged user onboarding, training docs, and ongoing multi-region support.",
        highlighted: true,
      },
    ],
    tools: {
      primary: ["Next.js", "Python", "PostgreSQL", "Audit Logs", "SSO / RBAC", "Analytics"],
      secondary: ["BioClinPharm", "CDISC UI", "Document AI", "REST APIs", "HIPAA/GCP Aware", "SLAs"],
    },
    tags: ["BioClinPharm Partner", "Enterprise Portals", "Workflows", "Governance"],
    relatedSlugs: [
      "full-stack-software-development",
      "data-science-and-ai-engineering",
      "qa-automation-and-security",
    ],
  },
  {
    id: "qa-security",
    slug: "qa-automation-and-security",
    number: "(07)",
    title: "QA Automation & Security",
    shortTitle: "QA & Security",
    heroHeadlineTop: "Automated QA & security,",
    heroHeadlineMuted: "verified on every commit.",
    summary:
      "End-to-end Playwright test harnesses, API contract suites, accessibility audits, and application security hardening so teams deploy with confidence.",
    heroAsset: SITE_ASSETS.clinicalPipeline,
    heroCaption: "Continuous E2E testing, OWASP hardening & accessibility verification",
    architectureEyebrow: "• Quality & trust",
    architectureSummary:
      "Embedding deterministic automated testing and proactive security reviews directly into pull requests and staging gates.",
    ctaLabel: "Strengthen QA & security",
    overviewStatement:
      "Manual QA alone slows down fast-moving engineering teams. We build reliable E2E, visual regression, and security checks that catch regressions before users do.",
    overviewColumns: [
      {
        heading: "Deterministic Automated Testing",
        body: "Playwright cross-browser flows, API integration assertions, visual diff gates, and condition-based polling with zero flaky sleeps.",
      },
      {
        heading: "Application & Infrastructure Hardening",
        body: "OWASP Top 10 reviews, dependency CVE triage, strict CSP headers, secret scanning, and least-privilege access verification.",
      },
    ],
    includedTitle: "QA & Security Scope",
    includedDescription:
      "Comprehensive coverage across UI journeys, APIs, performance, and threat surfaces.",
    includedItems: [
      "Playwright cross-browser E2E test suites",
      "API integration, load & contract testing",
      "OWASP threat modeling & dependency audits",
      "CSP, CORS, rate-limiting & header hardening",
      "WCAG AA accessibility & keyboard audits",
      "CI quality gates & release sign-off reports",
    ],
    deliverablesHeading: "Six core QA & security deliverables",
    deliverablesCaption: "Zero-flake test automation & verifiable security posture",
    deliverables: [
      {
        number: "01",
        icon: "factCheck",
        title: "E2E Playwright Suite",
        description:
          "Critical user flows automated across desktop and mobile viewports on every PR.",
      },
      {
        number: "02",
        icon: "code",
        title: "API Contract & Load Checks",
        description:
          "Schema verification and concurrency stress tests protecting backend stability.",
      },
      {
        number: "03",
        icon: "schema",
        title: "OWASP Security Audit",
        description:
          "Deep review of authentication, session storage, CSRF protection, and input sanitization.",
      },
      {
        number: "04",
        icon: "analytics",
        title: "Accessibility Audit Report",
        description:
          "WCAG contrast, ARIA landmarks, focus ordering, and screen-reader pass/fail logs.",
      },
      {
        number: "05",
        icon: "dataset",
        title: "Dependency & Secret Scanning",
        description:
          "Automated SBOM checks blocking vulnerable packages or leaked tokens in git history.",
      },
      {
        number: "06",
        icon: "package",
        title: "Release Readiness Dashboard",
        description:
          "Consolidated CI coverage metrics, defect trends, and production sign-off checklists.",
        highlighted: true,
      },
    ],
    tools: {
      primary: ["Playwright", "Vitest", "OWASP", "TypeScript", "CI Gates", "WCAG AA"],
      secondary: ["k6 Load", "CSP Headers", "Snyk / Trivy", "axe-core", "Postman", "SOC2 Hygiene"],
    },
    tags: ["Playwright E2E", "OWASP", "Accessibility", "CI Gates"],
    relatedSlugs: [
      "cloud-infrastructure-and-devops",
      "full-stack-software-development",
      "mobile-and-cross-platform-apps",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetailItem | undefined {
  return SERVICES_DETAIL_DATA.find((service) => service.slug === slug);
}

export function getRelatedServices(
  service: ServiceDetailItem
): ServiceDetailItem[] {
  return service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter((item): item is ServiceDetailItem => Boolean(item));
}

export const SERVICE_TITLES: string[] = SERVICES_DETAIL_DATA.map(
  (service) => service.title
);
