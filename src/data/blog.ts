import { SITE_ASSETS } from "@/data/assets";
import type { BlogArticleItem, BlogCategory } from "@/types/blog";

export const BLOG_HERO_DATA = {
  eyebrow: "• Insights & perspectives",
  collaboration: "Now partnered with BioClinPharm",
  headlinePrimary: "Engineering insights.",
  headlineSecondary: "Design & AI perspectives.",
  description:
    "Technical articles from the BlackRock Tech engineering and design studio covering full-stack architecture, token-driven UI/UX systems, applied data science, cloud DevOps, and our strategic partnership with BioClinPharm.",
  badgeLabel: "Studio technical articles",
  categories: [
    "All",
    "Full-Stack Development",
    "UI/UX & Product Design",
    "Data Science & AI",
    "Mobile Engineering",
    "Cloud & DevOps",
    "Enterprise & BioClinPharm",
    "QA & Security",
  ] satisfies BlogCategory[],
};

export const BLOG_DETAIL_DATA = {
  breadcrumbHomeLabel: "Home",
  breadcrumbInsightsLabel: "Insights",
  takeawaysHeading: "Key engineering takeaways",
  tocHeading: "In this perspective",
  tagsHeading: "Core stack & focus areas",
  relatedEyebrow: "• Continue reading",
  relatedHeading: "Related perspectives",
  ctaEyebrow: "• Build with our studio",
  ctaHeading: "Planning a full-stack product or UI/UX overhaul?",
  ctaDescription:
    "Work with BlackRock Tech across full-stack software, design systems, data science, cloud DevOps, and BioClinPharm-partnered enterprise technology.",
  ctaButtonLabel: "Start an enquiry",
};

export const BLOG_ARTICLES: BlogArticleItem[] = [
  {
    id: "composable-full-stack-nextjs",
    slug: "composable-full-stack-nextjs-architecture",
    number: "01",
    category: "Full-Stack Development",
    breadcrumbLabel: "Composable Next.js Architecture",
    badgeLabel: "Featured article",
    title:
      "Architecting composable full-stack platforms with Next.js App Router and TypeScript",
    excerpt:
      "How modular domain boundaries, server-first streaming, and typed data layers keep fast-growing SaaS products resilient without slowing down engineering teams.",
    readTime: "6 min read",
    date: "Dec 2026",
    author: "BlackRock Tech Engineering",
    authorRole: "Full-Stack Architecture · US & India",
    tags: ["Next.js", "TypeScript", "API Design"],
    asset: SITE_ASSETS.fullstackStudio,
    featured: true,
    takeaways: [
      "Separate data access, domain rules, and interactive UI islands cleanly so routes stay fast and predictable.",
      "Wrap dynamic route params inside explicit Suspense boundaries to keep static shells responsive.",
      "Share Zod/TypeScript contracts between frontend forms and backend APIs to eliminate drift.",
    ],
    sections: [
      {
        id: "server-first-boundaries",
        heading: "1. Server-first rendering boundaries",
        paragraphs: [
          "Modern full-stack web applications lose performance quickly when entire page trees opt into client-side hydration prematurely. By keeping layout shells, navigation metadata, and read-heavy views on the server, initial bundles remain compact.",
          "Interactive forms, animated accordions, and filter bars live cleanly inside small client components fed by strongly typed data modules.",
        ],
        highlight:
          "Keeping interactive JavaScript scoped to true stateful leaves dramatically improves Time to First Byte and Largest Contentful Paint.",
      },
      {
        id: "typed-api-contracts",
        heading: "2. End-to-end type safety across databases and UI",
        paragraphs: [
          "Every backend endpoint should validate payloads rigorously at runtime while exposing TypeScript interfaces consumed directly by React components.",
          "This prevents silent schema mismatches during rapid product sprints and gives refactoring confidence across teams in both India and the United States.",
        ],
      },
    ],
    body: [
      "Composable full-stack software starts with clear separation of concerns across routing, business rules, data storage, and motion-rich UI components.",
      "BlackRock Tech teams structure every repository with strict TypeScript contracts, clean modular helpers, and automated verification gates.",
    ],
  },
  {
    id: "token-driven-ui-ux-systems",
    slug: "token-driven-ui-ux-design-systems",
    number: "02",
    category: "UI/UX & Product Design",
    breadcrumbLabel: "Token-Driven UI/UX Systems",
    badgeLabel: "Studio perspective",
    title:
      "Designing token-driven UI/UX systems paired with GSAP and Framer Motion choreography",
    excerpt:
      "Why root CSS variables paired with thoughtful spring physics and scroll choreography outperform ad-hoc styling across multi-page digital products.",
    readTime: "5 min read",
    date: "Dec 2026",
    author: "BlackRock Tech Design",
    authorRole: "UI/UX & Motion Systems",
    tags: ["Design Tokens", "GSAP", "Framer Motion"],
    asset: SITE_ASSETS.uiuxDesignSystems,
    takeaways: [
      "Eliminate hardcoded hex strings in components by binding every surface, ink, and border to root semantic tokens.",
      "Use GPU-composited transform and opacity choreography with prefers-reduced-motion fallbacks.",
      "Sync Figma primitives directly with Tailwind v4 theme variables for seamless design-to-dev handoff.",
    ],
    sections: [
      {
        id: "semantic-color-roots",
        heading: "1. Root semantic tokens before components",
        paragraphs: [
          "A scalable design system begins in globals.css rather than individual pages. Defining surface, forest, lime, muted, and outline tokens centrally guarantees visual harmony across hero bands, mega menus, and dark showcase sections.",
        ],
      },
      {
        id: "purposeful-motion",
        heading: "2. Choreographed motion with restraint",
        paragraphs: [
          "From sweeping hover fills and word-scrub reveals to scroll-linked media stages, motion should clarify hierarchy and feedback rather than distract users from their task.",
        ],
      },
    ],
    body: [
      "Design systems succeed when designers and engineers speak the exact same token language.",
      "At BlackRock Tech, UI/UX design pairs crisp visual restraint with tactile micro-interactions built in Framer Motion and GSAP.",
    ],
  },
  {
    id: "production-data-science-ai",
    slug: "production-data-science-and-ai-pipelines",
    number: "03",
    category: "Data Science & AI",
    breadcrumbLabel: "Production Data Science & AI",
    badgeLabel: "Engineering guide",
    title:
      "Moving data science and AI workflows from notebook prototypes to evaluated production systems",
    excerpt:
      "Building reliable ETL pipelines, semantic validation checks, and continuous evaluation harnesses so machine learning and LLM features hold up under real user traffic.",
    readTime: "6 min read",
    date: "Nov 2026",
    author: "BlackRock Tech Data Practice",
    authorRole: "Data Science & Applied AI",
    tags: ["Python", "ML Pipelines", "AI Evals"],
    asset: SITE_ASSETS.heroAnalytics,
    takeaways: [
      "Treat data quality checks as non-negotiable unit tests before any record enters training or RAG indexes.",
      "Measure LLM and predictive pipelines against fixed regression datasets on every prompt or weight change.",
      "Pair batch analytics with responsive executive dashboards so business teams act on insights immediately.",
    ],
    sections: [
      {
        id: "data-foundation",
        heading: "1. Clean ingestion comes before modeling",
        paragraphs: [
          "Most AI initiatives stall because upstream operational records contain missing keys, schema drift, or silent formatting breaks. Idempotent ingestion pipelines solve reliability at the root.",
        ],
      },
      {
        id: "continuous-evals",
        heading: "2. Continuous evaluation in production",
        paragraphs: [
          "Whether shipping demand forecasting or domain-specific copilots, tracking accuracy, latency, and citation fidelity over time keeps teams ahead of model drift.",
        ],
      },
    ],
    body: [
      "Real-world data science requires disciplined software engineering around Python pipelines, storage layers, and evaluation suites.",
    ],
  },
  {
    id: "zero-downtime-cloud-devops",
    slug: "zero-downtime-cloud-and-devops-automation",
    number: "04",
    category: "Cloud & DevOps",
    breadcrumbLabel: "Zero-Downtime Cloud & DevOps",
    badgeLabel: "Infrastructure note",
    title:
      "Zero-downtime cloud releases with Terraform IaC, containers, and unified telemetry",
    excerpt:
      "How automated infrastructure provisioning and clean observability stacks protect uptime while allowing multiple engineering squads to deploy daily.",
    readTime: "5 min read",
    date: "Nov 2026",
    author: "BlackRock Tech Platform Team",
    authorRole: "Cloud Infrastructure & SRE",
    tags: ["Terraform", "Docker", "Observability"],
    asset: SITE_ASSETS.reelCdiscMatrix,
    takeaways: [
      "Keep staging and production infrastructure identical through reusable Terraform modules.",
      "Combine structured logs, metrics, and distributed traces so incidents isolate in minutes.",
      "Automate canary checks and rollback triggers directly inside CI/CD workflows.",
    ],
    sections: [
      {
        id: "reproducible-infra",
        heading: "1. Reproducible environments everywhere",
        paragraphs: [
          "Manual cloud console edits create fragile drift between staging and production. Codifying VPC rules, scaling groups, and IAM permissions removes guesswork.",
        ],
      },
    ],
    body: [
      "Reliable cloud platforms give product teams the freedom to ship continuously without risking customer downtime.",
    ],
  },
  {
    id: "cross-platform-mobile-architecture",
    slug: "cross-platform-mobile-architecture",
    number: "05",
    category: "Mobile Engineering",
    breadcrumbLabel: "Cross-Platform Mobile Apps",
    badgeLabel: "Mobile perspective",
    title:
      "Shipping offline-first iOS and Android experiences with shared TypeScript architectures",
    excerpt:
      "Structuring React Native apps with encrypted local caches, 60fps gesture pipelines, and shared API schemas for rapid multi-platform delivery.",
    readTime: "5 min read",
    date: "Nov 2026",
    author: "BlackRock Tech Mobile",
    authorRole: "Mobile Engineering Practice",
    tags: ["React Native", "Offline Sync", "Mobile UX"],
    asset: SITE_ASSETS.heroDna,
    takeaways: [
      "Design mobile state around optimistic local updates with deterministic background sync.",
      "Share validation and API types between web and mobile repositories to avoid duplicated bugs.",
      "Automate signed store builds via Fastlane and EAS from day one.",
    ],
    sections: [
      {
        id: "offline-resilience",
        heading: "1. Built for real-world network conditions",
        paragraphs: [
          "Users on mobile move constantly across Wi-Fi and cellular boundaries. Local persistence ensures forms, tasks, and dashboards remain responsive offline.",
        ],
      },
    ],
    body: [
      "Cross-platform engineering lets teams reach iOS and Android simultaneously while preserving tactile native polish.",
    ],
  },
  {
    id: "bioclinpharm-strategic-partnership",
    slug: "bioclinpharm-technology-partnership",
    number: "06",
    category: "Enterprise & BioClinPharm",
    breadcrumbLabel: "BioClinPharm Partnership",
    badgeLabel: "Partnership spotlight",
    title:
      "BlackRock Tech × BioClinPharm: uniting full-stack software craft with clinical data excellence",
    excerpt:
      "How our strategic partnership pairs BlackRock Tech's web, UI/UX, cloud, and AI engineering teams with BioClinPharm's life sciences and clinical research domain expertise.",
    readTime: "6 min read",
    date: "Dec 2026",
    author: "BlackRock Tech × BioClinPharm",
    authorRole: "Strategic Partnership Desk · US & India",
    tags: ["BioClinPharm", "Enterprise Tech", "Life Sciences"],
    asset: SITE_ASSETS.partnerLabPreview,
    takeaways: [
      "Combine software engineering velocity with audit-ready governance for clinical and regulated organizations.",
      "Build bespoke sponsor portals, analytics dashboards, and automated data validation interfaces.",
      "Deliver seamlessly across aligned US (Devon PA, Cincinnati OH) and India (Bangalore, Hyderabad) hubs.",
    ],
    sections: [
      {
        id: "alliance-overview",
        heading: "1. Complementary strengths across engineering and clinical domains",
        paragraphs: [
          "Enterprise life sciences teams often struggle with fragmented legacy software. By partnering with BioClinPharm, BlackRock Tech pairs modern React/Next.js interfaces, cloud pipelines, and AI workflows with seasoned clinical data and regulatory insight.",
        ],
        highlight:
          "Software engineering precision meets clinical domain discipline in one coordinated partnership.",
      },
      {
        id: "joint-outcomes",
        heading: "2. Built for visibility, compliance, and scale",
        paragraphs: [
          "Joint engagements span trial monitoring portals, role-governed data workflows, statistical analytics views, and custom enterprise integrations.",
        ],
      },
    ],
    body: [
      "Through our strategic partnership with BioClinPharm, BlackRock Tech delivers specialized software systems for regulated enterprises and life sciences teams worldwide.",
    ],
  },
  {
    id: "automated-qa-application-security",
    slug: "automated-qa-and-application-security",
    number: "07",
    category: "QA & Security",
    breadcrumbLabel: "Automated QA & Security",
    badgeLabel: "Quality engineering",
    title:
      "Zero-flake Playwright E2E testing and OWASP security hardening across modern web apps",
    excerpt:
      "Replacing brittle timing hacks with deterministic Playwright assertions, accessibility audits, and continuous dependency verification.",
    readTime: "5 min read",
    date: "Oct 2026",
    author: "BlackRock Tech QA & Security",
    authorRole: "Quality Engineering Practice",
    tags: ["Playwright", "OWASP", "A11y"],
    asset: SITE_ASSETS.clinicalPipeline,
    takeaways: [
      "Wait on deterministic UI state and network conditions instead of arbitrary timeout sleeps.",
      "Embed OWASP header, auth, and input-validation audits directly into code reviews and CI.",
      "Verify responsive viewports, keyboard navigation, and WCAG contrast automatically before shipping.",
    ],
    sections: [
      {
        id: "deterministic-testing",
        heading: "1. Deterministic verification at speed",
        paragraphs: [
          "Flaky test suites erode engineering trust. Writing resilient locators and state-driven assertions keeps releases fast without sacrificing confidence.",
        ],
      },
    ],
    body: [
      "High-craft products stay reliable only when automated QA and security controls run continuously alongside feature development.",
    ],
  },
];

export function getBlogArticleBySlug(slug: string): BlogArticleItem | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedBlogArticles(
  slug: string,
  count = 3
): BlogArticleItem[] {
  return BLOG_ARTICLES.filter((article) => article.slug !== slug).slice(
    0,
    count
  );
}

export function getAdjacentBlogArticles(slug: string): {
  prev: BlogArticleItem | null;
  next: BlogArticleItem | null;
} {
  const index = BLOG_ARTICLES.findIndex((article) => article.slug === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? BLOG_ARTICLES[index - 1] : null,
    next: index < BLOG_ARTICLES.length - 1 ? BLOG_ARTICLES[index + 1] : null,
  };
}
