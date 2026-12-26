import { SITE_ASSETS } from "@/data/assets";
import { SERVICE_TITLES } from "@/data/services";
import { BRAND_CONFIG, PARTNER, getRegionPhoneSummary } from "@/data/site";
import type {
  CareerDepartment,
  CareerLifePanel,
  CareerOpeningItem,
  CareerPillarItem,
  CareerProcessStepItem,
  CareerValueCardItem,
} from "@/types/about-career";

const PHONE_SUMMARY = getRegionPhoneSummary();

export const CAREER_HERO_DATA = {
  eyebrow: "• Careers",
  collaboration: `BlackRock Tech · Partnered with ${PARTNER.name}`,
  headlinePrimary: "Build high-impact",
  headlineSecondary: "clinical & cloud teams.",
  description:
    `Join BlackRock Tech across Clinical Data Management (CDM), SAS Programming, Biostatistics, Clinical & IT Staffing, Full-Stack Engineering, UI/UX Design, and Cloud DevOps—partnered with ${PARTNER.name}.`,
  primaryCta: { label: "View openings", href: "#openings" },
  secondaryCta: { label: "Send your resume", href: "#apply" },
  heroAsset: SITE_ASSETS.techStudioTeam,
  imageCaption:
    "Multidisciplinary clinical biometrics, staffing & software engineering teams",
};

export const CAREER_PURPOSE_DATA = {
  eyebrow: "• Shared purpose",
  badge: "BlackRock Tech Studio",
  statement:
    "Great clinical and technology outcomes depend on accountable specialists. We bring together biostatisticians, SAS programmers, clinical data managers, full-stack builders, and cloud architects who care deeply about rigor and measurable impact.",
};

export const CAREER_WHY_JOIN_DATA = {
  eyebrow: "• Why join",
  headlinePrimary: "Built on clinical rigor",
  headlineSecondary: "and modern engineering craft.",
  badge: "Core values · (01)–(04)",
  values: [
    {
      number: "(01)",
      icon: "verified",
      title: "Clinical & Code Rigor",
      description:
        "Submission-grade CDISC SDTM/ADaM, TLFs, and Define-XML alongside tested TypeScript, Python, and cloud architectures.",
      variant: "surfaceAlt",
    },
    {
      number: "(02)",
      icon: "shield",
      title: "FSP Ownership",
      description:
        "Operate inside structured functional pods with clear SOPs, quality gates, and direct sponsor collaboration.",
      variant: "surfaceAlt",
    },
    {
      number: "(03)",
      icon: "biotech",
      title: "Applied AI & Biometrics",
      description:
        "Hands-on work bridging clinical trial data workflows, ML pipelines, and regulated enterprise platforms.",
      variant: "surfaceAlt",
    },
    {
      number: "(04)",
      icon: "handshake",
      title: "Cross-Domain Impact",
      description:
        `Deliver SaaS, cloud, and clinical programs through our strategic partnership with ${PARTNER.name}.`,
      variant: "forest",
    },
  ] satisfies CareerValueCardItem[],
  pillars: [
    {
      eyebrow: "01 · Team",
      title: "Senior Delivery Pods",
      description:
        "Collaborate directly with principal biostatisticians, lead SAS programmers, full-stack architects, and UI/UX leads.",
    },
    {
      eyebrow: "02 · Standards",
      title: "CDISC & CI/CD Excellence",
      description:
        "Double-programmed QC, Pinnacle 21 validation, Playwright E2E gates, and zero-downtime cloud releases.",
    },
    {
      eyebrow: "03 · Footprint",
      title: "USA & India Flexibility",
      description:
        "Hybrid collaboration across Lansdale PA, Devon PA, Cincinnati OH, Bengaluru, Hyderabad, and remote hubs.",
    },
  ] satisfies CareerPillarItem[],
};

export const CAREER_LIFE_DATA = {
  eyebrow: "• Life at work",
  headline: "Inside our clinical & engineering studio.",
  panels: [
    {
      number: "01",
      caption: "Product & biometrics pods",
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
  "Clinical & Biometrics",
  "Staffing & Consulting",
  "Full-Stack Engineering",
  "UI/UX & Product Design",
  "Data Science & AI",
  "Cloud & DevOps",
  "QA & Security",
];

export const CAREER_OPENINGS_DATA = {
  eyebrow: "• Open roles",
  headline: "Current opportunities.",
  caption: "Filter by discipline · Sample openings",
  openings: [
    {
      id: "senior-sas-programmer",
      title: "Senior Clinical SAS Programmer (CDISC SDTM / ADaM / TLFs)",
      statusTag: "Sample opening — confirm before publishing",
      department: "Clinical & Biometrics",
      practiceLabel: "SAS Programming",
      location: "Bengaluru / Hyderabad / Remote",
      schedule: "Full-time · 4–7 years",
      roleSelectValue: "SAS Programming",
    },
    {
      id: "lead-biostatistician",
      title: "Lead Biostatistician (SAP, Study Design & Define-XML)",
      statusTag: "Sample opening — confirm before publishing",
      department: "Clinical & Biometrics",
      practiceLabel: "Biostatistics",
      location: "USA / India Hybrid",
      schedule: "Full-time · 5+ years",
      roleSelectValue: "Biostatistics",
    },
    {
      id: "clinical-data-manager",
      title: "Clinical Data Manager (EDC Build & DB Lock)",
      statusTag: "Sample opening — confirm before publishing",
      department: "Clinical & Biometrics",
      practiceLabel: "Clinical Data Management (CDM)",
      location: "Bengaluru / Hyderabad",
      schedule: "Full-time · 3–6 years",
      roleSelectValue: "Clinical Data Management (CDM)",
    },
    {
      id: "clinical-it-recruiter",
      title: "Technical & Clinical Staffing Specialist",
      statusTag: "Sample opening — confirm before publishing",
      department: "Staffing & Consulting",
      practiceLabel: "Staffing (Clinical & IT)",
      location: "Lansdale, PA / Hybrid",
      schedule: "Full-time · 3–5 years",
      roleSelectValue: "Staffing (Clinical & IT)",
    },
    {
      id: "senior-fullstack-engineer",
      title: "Senior Full-Stack Engineer (Next.js / Node / Python)",
      statusTag: "Sample opening — confirm before publishing",
      department: "Full-Stack Engineering",
      practiceLabel: "Full-Stack Software Development",
      location: "Bengaluru / Remote",
      schedule: "Full-time · 3–6 years",
      roleSelectValue: "Full-Stack Software Development",
    },
    {
      id: "cloud-devops-architect",
      title: "Cloud Infrastructure & DevOps Engineer (AWS / Azure / K8s)",
      statusTag: "Sample opening — confirm before publishing",
      department: "Cloud & DevOps",
      practiceLabel: "Cloud Infrastructure & DevOps",
      location: "USA / Bengaluru",
      schedule: "Full-time · 4–7 years",
      roleSelectValue: "Cloud Infrastructure & DevOps",
    },
  ] satisfies CareerOpeningItem[],
};

export const CAREER_PROCESS_DATA = {
  eyebrow: "• Hiring process",
  headline: "Four structured steps to join.",
  caption: "Clear milestones from portfolio or CV review to onboarding",
  steps: [
    {
      number: "01",
      title: "Resume & Experience Review",
      description:
        "Our biometrics, staffing, and engineering leads review your study experience, CDISC work, GitHub, or portfolio.",
    },
    {
      number: "02",
      title: "Technical & Domain Deep Dive",
      description:
        "A practical CDM/SAS/biostatistics case discussion or architecture & UI/UX pairing session.",
    },
    {
      number: "03",
      title: "Team Collaboration Chat",
      description:
        "Meet practice leads across BlackRock Tech to align on quality standards, ownership, and growth.",
    },
    {
      number: "04",
      title: "Offer & Onboarding",
      description:
        "Fast role confirmation followed by structured SOP orientation, repository access, and program kickoff.",
    },
  ] satisfies CareerProcessStepItem[],
};

export const CAREER_APPLY_DATA = {
  eyebrow: "• Apply now",
  headlinePrimary: "Submit your",
  headlineSecondary: "application.",
  description:
    "Select a practice area or send a general application. Our talent desk reviews every submission across the United States and India.",
  contactEmail: BRAND_CONFIG.contactEmail,
  usaPhone: `USA: ${PHONE_SUMMARY.usa}`,
  indiaPhones: `India: ${PHONE_SUMMARY.india}`,
  roleOptions: [...SERVICE_TITLES, "General application"],
};

export const CAREER_CTA_DATA = {
  collaboration: `BlackRock Tech · Now partnered with ${PARTNER.name}`,
  headline: "Ready to advance clinical biometrics & cloud software with us?",
  buttonLabel: "Send your resume",
};
