import { SITE_ASSETS } from "@/data/assets";
import type {
  AboutCapabilityItem,
  AboutLeaderItem,
  AboutPortraitPanel,
  AboutProcessStepItem,
  AboutTeamDisciplineItem,
  AboutValueItem,
  CollaborationPartnerCard,
  OfficeRowItem,
} from "@/types/about-career";

export const ABOUT_HERO_DATA = {
  eyebrow: "• About BlackRock Tech",
  collaboration: "Now partnered with BioClinPharm",
  headlinePrimary: "Software engineering,",
  headlineSecondary: "UI/UX & applied data science.",
  description:
    "BlackRock Tech designs and builds full-stack web platforms, modular design systems, cloud infrastructure, and machine learning pipelines—now strategically partnered with BioClinPharm to accelerate digital delivery across enterprise and regulated domains.",
  primaryCta: { label: "Our partnership", href: "#who-we-are" },
  secondaryCta: { label: "Leadership & teams", href: "#leaders" },
  panels: [
    {
      number: "01",
      title: "Full-stack systems",
      tag: "Next.js · Python · APIs",
      staggered: false,
      asset: SITE_ASSETS.fullstackStudio,
    },
    {
      number: "02",
      title: "UI/UX design craft",
      tag: "Design Systems & Motion",
      staggered: true,
      asset: SITE_ASSETS.uiuxDesignSystems,
    },
    {
      number: "03",
      title: "Product engineering",
      tag: "US & India Studios",
      staggered: false,
      asset: SITE_ASSETS.techStudioTeam,
    },
    {
      number: "04",
      title: "Data science & AI",
      tag: "MLOps & Analytics",
      staggered: true,
      asset: SITE_ASSETS.heroDna,
    },
  ] satisfies AboutPortraitPanel[],
};

export const ABOUT_MISSION_DATA = {
  eyebrow: "• Shared mission",
  badge: "BlackRock Tech Studio",
  statement:
    "We unite full-stack software engineering, human-centered UI/UX design, and applied data science to help ambitious organizations launch fast, resilient, scalable digital products from zero-to-one prototypes through enterprise cloud deployment.",
};

export const ABOUT_COLLABORATION_DATA = {
  eyebrow: "• Who we are & partnership",
  headlinePrimary: "Built for modern software.",
  headlineSecondary: "Now partnered with BioClinPharm.",
  badge: "Strategic Life Sciences Alliance",
  partners: [
    {
      number: "01 · Core Company",
      roleLabel: "Full-Stack, UI/UX & Data Science",
      statusPill: "Primary engineering firm",
      name: "BLACKROCK TECH",
      description:
        "A software, UI/UX design, and data science company delivering custom web/mobile applications, design systems, cloud infrastructure, automated QA, and predictive AI pipelines.",
      footerLeft: "Software · UI/UX · Cloud · AI",
      footerRight: "TypeScript · Python · Figma",
      variant: "surfaceAlt",
    },
    {
      number: "02 · Strategic Partner",
      roleLabel: "Clinical Research & Regulatory Partner",
      statusPill: "Now partnered with BioClinPharm",
      name: "BioClinPharm",
      description:
        "Our strategic Clinical Research Organization (CRO) partner. Together, BlackRock Tech and BioClinPharm deliver modernized digital portals, EDC analytics UX, and regulated data workflows.",
      footerLeft: "Strategic domain partnership",
      footerRight: "Clinical Data · CRO · Compliance",
      variant: "forest",
    },
  ] satisfies CollaborationPartnerCard[],
};

export const ABOUT_VALUES_DATA = {
  eyebrow: "• Core values",
  headline: "Principles that guide every release.",
  items: [
    {
      number: "(01)",
      title: "Engineering Rigor",
      description: "Clean, maintainable codebases backed by strict type safety and tests.",
    },
    {
      number: "(02)",
      title: "Design Clarity",
      description: "Accessible UI/UX systems shaped by real user workflows and typography.",
    },
    {
      number: "(03)",
      title: "Data Precision",
      description: "Observable data pipelines, AI workflows, and measurable performance.",
    },
    {
      number: "(04)",
      title: "Partnership",
      description: "Transparent co-delivery with clients and domain partners like BioClinPharm.",
      highlighted: true,
    },
  ] satisfies AboutValueItem[],
};

export const ABOUT_CAPABILITIES_DATA = {
  eyebrow: "• Why choose BlackRock Tech",
  headlinePrimary: "Engineering depth paired with",
  headlineSecondary: "high-craft UI/UX execution.",
  leadAsset: SITE_ASSETS.uiuxDesignSystems,
  pipelineAsset: SITE_ASSETS.clinicalPipeline,
  expertTeam: {
    number: "01 · Multidisciplinary",
    tag: "Design + Code + AI",
    title: "Integrated Product Squads",
    description:
      "Senior full-stack developers, UI/UX product designers, data scientists, and DevOps architects collaborating seamlessly from discovery to launch.",
  } satisfies AboutCapabilityItem,
  qualityAssurance: {
    number: "02 · Reliability",
    tag: "Automated QA",
    title: "Production Quality Gates",
    description:
      "End-to-end automated testing, accessibility checks, and continuous CI/CD hardening on every merge.",
    variant: "surfaceAlt",
  } satisfies AboutCapabilityItem,
  globalReach: {
    number: "03 · Footprint",
    tag: "US & India",
    title: "Global Delivery",
    description: "Serving enterprise and startup clients across the US and India.",
    variant: "lime",
  } satisfies AboutCapabilityItem,
  innovation: {
    number: "04 · Strategic Alliance",
    tag: "Tech × BioClinPharm",
    title: "Full-Stack + Regulated Domain Reach",
    description:
      "Rapid SaaS, cloud, and AI product delivery extended into clinical and healthcare environments through our partnership with BioClinPharm.",
  } satisfies AboutCapabilityItem,
};

export const ABOUT_LEADERS_DATA = {
  eyebrow: "• Leadership",
  headline: "Practice leaders.",
  caption: "Engineering, design & data leadership — names to be added",
  items: [
    {
      role: "Full-Stack Engineering Lead",
      nameStatus: "Name to be added",
      bio: "Architects scalable TypeScript, Next.js, Python APIs, and distributed cloud applications.",
    },
    {
      role: "UI/UX & Design Systems Lead",
      nameStatus: "Name to be added",
      bio: "Directs user research, interactive motion choreography, and accessible Figma design systems.",
    },
    {
      role: "Data Science & AI Lead",
      nameStatus: "Name to be added",
      bio: "Builds predictive machine learning workflows, ETL pipelines, and real-time analytics dashboards.",
    },
    {
      role: "Cloud, QA & Partner Delivery Lead",
      nameStatus: "Name to be added",
      bio: "Oversees DevOps automation, security compliance, and joint BioClinPharm digital programs.",
    },
  ] satisfies AboutLeaderItem[],
};

export const ABOUT_TEAMS_DATA = {
  eyebrow: "• Functional teams",
  headline: "Eight engineering & design disciplines.",
  caption: "All team member names to be added",
  items: [
    {
      number: "01",
      badge: "Frontend",
      title: "Next.js & React Engineering",
      nameStatus: "Name to be added",
    },
    {
      number: "02",
      badge: "Backend",
      title: "API & Distributed Systems",
      nameStatus: "Name to be added",
    },
    {
      number: "03",
      badge: "Design",
      title: "UI/UX & Design Systems",
      nameStatus: "Name to be added",
    },
    {
      number: "04",
      badge: "AI / ML",
      title: "Data Science & Analytics",
      nameStatus: "Name to be added",
    },
    {
      number: "05",
      badge: "Mobile",
      title: "iOS, Android & Cross-Platform",
      nameStatus: "Name to be added",
    },
    {
      number: "06",
      badge: "Infra",
      title: "Cloud & DevOps Automation",
      nameStatus: "Name to be added",
    },
    {
      number: "07",
      badge: "Quality",
      title: "Automated QA & Security",
      nameStatus: "Name to be added",
    },
    {
      number: "08",
      badge: "Partner",
      title: "BioClinPharm Solutions",
      nameStatus: "Name to be added",
    },
  ] satisfies AboutTeamDisciplineItem[],
};

export const ABOUT_PROCESS_REEL_DATA = {
  eyebrow: "• Delivery workflow",
  headline: "Five-step engineering delivery.",
  steps: [
    {
      number: "01",
      title: "Discovery & Architecture",
      description: "Product scoping, technical specs, and scalable system blueprints.",
    },
    {
      number: "02",
      title: "UI/UX & Prototyping",
      description: "Design tokens, component libraries, and interactive user journeys.",
    },
    {
      number: "03",
      title: "Full-Stack & AI Build",
      description: "Agile frontend, backend API, and machine learning implementation.",
    },
    {
      number: "04",
      title: "QA & Hardening",
      description: "Automated E2E verification, security testing, and accessibility checks.",
    },
    {
      number: "05",
      title: "Cloud Launch & Scale",
      description: "Zero-downtime deployment, telemetry monitoring, and continuous growth.",
    },
  ] satisfies AboutProcessStepItem[],
};

export const GLOBAL_OFFICE_ROWS_DATA = {
  eyebrow: "• Global offices",
  headline: "India and United States locations.",
  offices: [
    {
      timezone: "IST",
      city: "Bangalore",
      address:
        "#11, Bhannergerghatta road, Bangalore, Karnataka, India Pincode-560076",
      phone: "+91-9182665924",
    },
    {
      timezone: "IST",
      city: "Hyderabad",
      address:
        "Flat - 14, Block-B, Maheshwari Towers, Prem Nagar Rd, Shyam Rao Nagar, Banjara Hills, Hyderabad, Telangana",
      phone: "+91-9390281309",
    },
    {
      timezone: "EST",
      city: "Devon, PA",
      address: "332 Sugartown Road, Devon, Pennsylvania, 19333",
      phone: "USA +1 (484) 630-1569",
    },
    {
      timezone: "EST",
      city: "Cincinnati, OH",
      address: "Riddle Road, Cincinnati, Ohio, 45220",
      phone: "USA +1 (484) 630-1569",
    },
  ] satisfies OfficeRowItem[],
};

export const ABOUT_CTA_DATA = {
  collaboration: "BlackRock Tech · Now partnered with BioClinPharm",
  headline: "Ready to engineer your next digital platform?",
  buttonLabel: "Start an enquiry",
  buttonHref: "/contact",
};
