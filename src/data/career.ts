import { SITE_ASSETS } from "@/data/assets";
import type {
  CareerDepartment,
  CareerLifePanel,
  CareerOpeningItem,
  CareerPillarItem,
  CareerProcessStepItem,
  CareerValueCardItem,
} from "@/types/about-career";

export const CAREER_HERO_DATA = {
  eyebrow: "• Careers",
  collaboration: "BlackRock Tech · Partnered with BioClinPharm",
  headlinePrimary: "Build high-craft",
  headlineSecondary: "software, UI/UX & AI.",
  description:
    "Join BlackRock Tech across full-stack engineering, UI/UX product design, data science, cloud DevOps, and automated quality engineering—including strategic digital builds alongside BioClinPharm.",
  primaryCta: { label: "View openings", href: "#openings" },
  secondaryCta: { label: "Send your resume", href: "#apply" },
  heroAsset: SITE_ASSETS.techStudioTeam,
  imageCaption: "Multidisciplinary software engineering, UI/UX & data science teams",
};

export const CAREER_PURPOSE_DATA = {
  eyebrow: "• Shared purpose",
  badge: "BlackRock Tech Studio",
  statement:
    "Great technology feels effortless because of thoughtful design and disciplined engineering underneath. We bring together full-stack builders, UI/UX designers, and data scientists who care deeply about craft and measurable impact.",
};

export const CAREER_WHY_JOIN_DATA = {
  eyebrow: "• Why join",
  headlinePrimary: "Built on engineering craft",
  headlineSecondary: "and design-led collaboration.",
  badge: "Core values · (01)–(04)",
  values: [
    {
      number: "(01)",
      icon: "verified",
      title: "Engineering Rigor",
      description:
        "Modern TypeScript, Python, and cloud architectures shipped with automated testing and clear documentation.",
      variant: "surfaceAlt",
    },
    {
      number: "(02)",
      icon: "shield",
      title: "Design Craft",
      description:
        "Typography, interactive motion, accessibility, and cohesive design tokens treated as first-class engineering.",
      variant: "surfaceAlt",
    },
    {
      number: "(03)",
      icon: "biotech",
      title: "Applied AI & Data",
      description:
        "Hands-on work across ML evaluation, ETL data pipelines, and domain analytics dashboards.",
      variant: "surfaceAlt",
    },
    {
      number: "(04)",
      icon: "handshake",
      title: "Cross-Domain Impact",
      description:
        "Deliver SaaS, enterprise platforms, and regulated life-sciences software through our BioClinPharm partnership.",
      variant: "forest",
    },
  ] satisfies CareerValueCardItem[],
  pillars: [
    {
      eyebrow: "01 · Team",
      title: "Senior Product Squads",
      description:
        "Collaborate directly with full-stack architects, UI/UX leads, data scientists, and product strategists.",
    },
    {
      eyebrow: "02 · Standards",
      title: "Clean Code & CI/CD",
      description:
        "Code reviews, Playwright E2E gates, Lighthouse performance budgets, and zero-downtime cloud releases.",
    },
    {
      eyebrow: "03 · Footprint",
      title: "US & India Flexibility",
      description:
        "Hybrid collaboration across Bangalore, Hyderabad, Devon PA, Cincinnati OH, and distributed remote teams.",
    },
  ] satisfies CareerPillarItem[],
};

export const CAREER_LIFE_DATA = {
  eyebrow: "• Life at work",
  headline: "Inside our engineering & design studio.",
  panels: [
    {
      number: "01",
      caption: "Product studio",
      staggered: false,
      asset: SITE_ASSETS.techStudioTeam,
    },
    {
      number: "02",
      caption: "Design systems",
      staggered: true,
      asset: SITE_ASSETS.uiuxDesignSystems,
    },
    {
      number: "03",
      caption: "Cloud architecture",
      staggered: false,
      asset: SITE_ASSETS.fullstackStudio,
    },
    {
      number: "04",
      caption: "Global offices",
      staggered: true,
      asset: SITE_ASSETS.contactOfficeRoom,
    },
  ] satisfies CareerLifePanel[],
};

export const CAREER_DEPARTMENTS: CareerDepartment[] = [
  "All",
  "Full-Stack Engineering",
  "UI/UX & Product Design",
  "Data Science & AI",
  "Mobile Engineering",
  "Cloud & DevOps",
  "Enterprise Systems",
  "QA & Security",
];

export const CAREER_OPENINGS_DATA = {
  eyebrow: "• Open roles",
  headline: "Current opportunities.",
  caption: "Filter by discipline · Sample openings",
  openings: [
    {
      id: "senior-fullstack-engineer",
      title: "Senior Full-Stack Engineer (Next.js / Node / Python)",
      statusTag: "Sample opening — confirm before publishing",
      department: "Full-Stack Engineering",
      practiceLabel: "Full-Stack Software Development",
      location: "Bangalore / Remote",
      schedule: "Full-time · 3–6 years",
      roleSelectValue: "Full-Stack Software Development",
    },
    {
      id: "ui-ux-product-designer",
      title: "UI/UX & Design Systems Lead",
      statusTag: "Sample opening — confirm before publishing",
      department: "UI/UX & Product Design",
      practiceLabel: "UI/UX & Product Design",
      location: "Hyderabad / Hybrid",
      schedule: "Full-time · 3–5 years",
      roleSelectValue: "UI/UX & Product Design",
    },
    {
      id: "data-scientist-ai-engineer",
      title: "Data Scientist & AI Pipeline Engineer",
      statusTag: "Sample opening — confirm before publishing",
      department: "Data Science & AI",
      practiceLabel: "Data Science & AI Engineering",
      location: "Bangalore",
      schedule: "Full-time · 3–6 years",
      roleSelectValue: "Data Science & AI Engineering",
    },
    {
      id: "mobile-app-engineer",
      title: "Cross-Platform Mobile Engineer (React Native)",
      statusTag: "Sample opening — confirm before publishing",
      department: "Mobile Engineering",
      practiceLabel: "Mobile & Cross-Platform Apps",
      location: "Hyderabad",
      schedule: "Full-time · 2–5 years",
      roleSelectValue: "Mobile & Cross-Platform Apps",
    },
    {
      id: "cloud-devops-architect",
      title: "Cloud Infrastructure & DevOps Engineer",
      statusTag: "Sample opening — confirm before publishing",
      department: "Cloud & DevOps",
      practiceLabel: "Cloud Infrastructure & DevOps",
      location: "Bangalore / USA",
      schedule: "Full-time · 4–7 years",
      roleSelectValue: "Cloud Infrastructure & DevOps",
    },
    {
      id: "qa-automation-engineer",
      title: "QA Automation & Security Engineer",
      statusTag: "Sample opening — confirm before publishing",
      department: "QA & Security",
      practiceLabel: "QA Automation & Security",
      location: "Hyderabad / Remote",
      schedule: "Full-time · 2–5 years",
      roleSelectValue: "QA Automation & Security",
    },
  ] satisfies CareerOpeningItem[],
};

export const CAREER_PROCESS_DATA = {
  eyebrow: "• Hiring process",
  headline: "Four structured steps to join.",
  caption: "Clear milestones from portfolio review to onboarding",
  steps: [
    {
      number: "01",
      title: "Resume & Portfolio Review",
      description:
        "Our engineering and design leads review your shipped products, GitHub work, or Figma case studies.",
    },
    {
      number: "02",
      title: "Technical & Craft Deep Dive",
      description:
        "A practical architecture, UI/UX systems, or data pipeline pairing session tailored to your discipline.",
    },
    {
      number: "03",
      title: "Team Collaboration Chat",
      description:
        "Meet product leads across BlackRock Tech to align on engineering habits, design ownership, and growth.",
    },
    {
      number: "04",
      title: "Offer & Onboarding",
      description:
        "Fast role confirmation followed by structured repository access, design system orientation, and project kickoff.",
    },
  ] satisfies CareerProcessStepItem[],
};

export const CAREER_APPLY_DATA = {
  eyebrow: "• Apply now",
  headlinePrimary: "Submit your",
  headlineSecondary: "application.",
  description:
    "Select a discipline or send a general application. Our talent desk reviews every submission across India and the United States.",
  contactEmail: "hr@bioclinpharm.com",
  indiaPhones: "India: +91-9182665924 / +91-9390281309",
  usaPhone: "USA: +1 (484) 630-1569",
  roleOptions: [
    "Full-Stack Software Development",
    "UI/UX & Product Design",
    "Data Science & AI Engineering",
    "Mobile & Cross-Platform Apps",
    "Cloud Infrastructure & DevOps",
    "Enterprise Tech & BioClinPharm Solutions",
    "QA Automation & Security",
    "General application",
  ],
};

export const CAREER_CTA_DATA = {
  collaboration: "BlackRock Tech · Now partnered with BioClinPharm",
  headline: "Ready to engineer the future of software & AI with us?",
  buttonLabel: "Send your resume",
};
