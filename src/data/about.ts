import { SITE_ASSETS } from "@/data/assets";
import { CONFIRMED_LEADERS, OFFICES, PARTNER } from "@/data/site";
import type {
  AboutCapabilityItem,
  AboutLeaderItem,
  AboutPortraitPanel,
  AboutProcessStepItem,
  AboutTeamDisciplineItem,
  AboutValueItem,
  CollaborationPartnerCard,
} from "@/types/about-career";

export const ABOUT_HERO_DATA = {
  eyebrow: "• About BlackRock Tech",
  collaboration: `Now partnered with ${PARTNER.name}`,
  headlinePrimary: "Staffing, biometrics,",
  headlineSecondary: "cloud & applied AI.",
  description:
    `BlackRock Tech delivers Clinical & IT Staffing, FSP Consulting / Managed Services, Clinical Data Management (CDM), SAS Programming, Biostatistics, and modern full-stack & cloud engineering—strategically partnered with ${PARTNER.name}.`,
  primaryCta: { label: "Our partnership", href: "#who-we-are" },
  secondaryCta: { label: "Leadership", href: "#leadership" },
  panels: [
    {
      number: "01",
      title: "Staffing & FSP pods",
      tag: "Clinical + IT · SLA",
      staggered: false,
      asset: SITE_ASSETS.techStudioTeam,
    },
    {
      number: "02",
      title: "CDM, SAS & Biostatistics",
      tag: "SDTM · ADaM · Define-XML",
      staggered: true,
      asset: SITE_ASSETS.reelCdiscMatrix,
    },
    {
      number: "03",
      title: "Full-stack & UI/UX",
      tag: "Next.js · Design Tokens",
      staggered: false,
      asset: SITE_ASSETS.fullstackStudio,
    },
    {
      number: "04",
      title: "Data science & cloud",
      tag: "AWS · Azure · AI",
      staggered: true,
      asset: SITE_ASSETS.heroDna,
    },
  ] satisfies AboutPortraitPanel[],
};

export const ABOUT_MISSION_DATA = {
  eyebrow: "• Shared mission",
  badge: "BlackRock Tech Studio",
  statement:
    "We unite vetted Clinical & IT Staffing, SLA-backed FSP Managed Services, CDISC-compliant biometrics, and modern cloud software engineering so life sciences and enterprise teams deliver faster with full regulatory and technical rigor.",
};

export const ABOUT_COLLABORATION_DATA = {
  eyebrow: "• Who we are & partnership",
  headlinePrimary: "Built for clinical & tech scale.",
  headlineSecondary: `Now partnered with ${PARTNER.name}.`,
  badge: "Strategic Life Sciences Alliance",
  partners: [
    {
      number: "01 · Core Company",
      roleLabel: "Staffing, Consulting, Biometrics & Engineering",
      statusPill: "Primary consulting & engineering firm",
      name: "BLACKROCK TECH",
      description:
        "A US-based consulting, staffing, and engineering company delivering Clinical & IT Staffing, FSP Managed Services, CDM, SAS Programming, Biostatistics, Full-Stack Software, UI/UX, and Cloud DevOps.",
      footerLeft: "Staffing · FSP · Biometrics · Cloud",
      footerRight: "CDISC · AWS · TypeScript",
      variant: "surfaceAlt",
    },
    {
      number: "02 · Strategic Partner",
      roleLabel: "Clinical Research & Regulatory Partner",
      statusPill: `Now partnered with ${PARTNER.name}`,
      name: PARTNER.name,
      description:
        `Our strategic Clinical Research Organization (CRO) partner. Together, BlackRock Tech and ${PARTNER.name} deliver end-to-end CDM, SAS programming, biostatistics, clinical trial portals, and regulated data workflows.`,
      footerLeft: "Strategic domain partnership",
      footerRight: "Clinical Data · CRO · Compliance",
      externalLink: {
        label: PARTNER.visitLabel,
        href: PARTNER.url,
      },
      variant: "forest",
    },
  ] satisfies CollaborationPartnerCard[],
};

export const ABOUT_VALUES_DATA = {
  eyebrow: "• Core values",
  headline: "Principles that guide every engagement.",
  items: [
    {
      number: "(01)",
      title: "Talent Rigor",
      description:
        "Practitioner-vetted clinical biometrics and IT specialists ready for immediate study and sprint impact.",
    },
    {
      number: "(02)",
      title: "CDISC & Code Precision",
      description:
        "Submission-grade SDTM/ADaM, TLFs, and Define-XML paired with clean, tested software systems.",
    },
    {
      number: "(03)",
      title: "SLA Transparency",
      description:
        "FSP managed delivery grounded in clear RACI ownership, cycle-time metrics, and QBR governance.",
    },
    {
      number: "(04)",
      title: "Partnership",
      description:
        `Seamless co-delivery with clients and strategic domain partners like ${PARTNER.name}.`,
      highlighted: true,
    },
  ] satisfies AboutValueItem[],
};

export const ABOUT_CAPABILITIES_DATA = {
  eyebrow: "• Why choose BlackRock Tech",
  headlinePrimary: "Biometrics & staffing depth paired with",
  headlineSecondary: "modern cloud & software execution.",
  leadAsset: SITE_ASSETS.uiuxDesignSystems,
  pipelineAsset: SITE_ASSETS.clinicalPipeline,
  expertTeam: {
    number: "01 · Multidisciplinary",
    tag: "Clinical + IT",
    title: "Integrated Delivery Pods",
    description:
      "Clinical data managers, SAS programmers, biostatisticians, full-stack engineers, and cloud architects collaborating seamlessly across US and India hubs.",
  } satisfies AboutCapabilityItem,
  qualityAssurance: {
    number: "02 · Compliance",
    tag: "QC & QA Gates",
    title: "Submission & Production Rigor",
    description:
      "Double-programmed SAS QC, Pinnacle 21 validation, automated Playwright suites, and CI/CD hardening.",
    variant: "surfaceAlt",
  } satisfies AboutCapabilityItem,
  globalReach: {
    number: "03 · Footprint",
    tag: "USA & India",
    title: "Global Delivery",
    description:
      "Coordinated teams across Lansdale PA, Devon PA, Cincinnati OH, Bengaluru, and Hyderabad.",
    variant: "lime",
  } satisfies AboutCapabilityItem,
  innovation: {
    number: "04 · Strategic Alliance",
    tag: `Tech × ${PARTNER.name}`,
    title: "Clinical Biometrics + Cloud Reach",
    description:
      `Rapid staffing, FSP biometrics, and regulated life-sciences software modernization delivered through our alliance with ${PARTNER.name}.`,
  } satisfies AboutCapabilityItem,
};

export const ABOUT_LEADERS_DATA = {
  eyebrow: "• Leadership",
  headline: "Executive leadership.",
  caption: "Confirmed leadership team",
  items: CONFIRMED_LEADERS satisfies AboutLeaderItem[],
};

export const ABOUT_TEAMS_DATA = {
  eyebrow: "• Functional practices",
  headline: "Specialized delivery disciplines.",
  caption: "Clinical biometrics, staffing, FSP & software engineering practices",
  items: [
    {
      number: "01",
      badge: "Staffing",
      title: "Clinical & IT Staffing",
      focus: "Contract, Contract-to-Hire & Direct-Hire placements across US and India.",
    },
    {
      number: "02",
      badge: "Consulting",
      title: "FSP & Managed Services",
      focus: "Dedicated functional pods governed by SLAs, RACI matrices & QBRs.",
    },
    {
      number: "03",
      badge: "CDM",
      title: "Clinical Data Management",
      focus: "EDC build, eCRF/CDASH design, data cleaning, SAE reconciliation & DB lock.",
    },
    {
      number: "04",
      badge: "SAS",
      title: "SAS Programming",
      focus: "CDISC SDTM & ADaM datasets, TLFs, Define-XML & Pinnacle 21 checks.",
    },
    {
      number: "05",
      badge: "Stats",
      title: "Biostatistics",
      focus: "Study design, sample size, SAP authoring, estimands & regulatory defense.",
    },
    {
      number: "06",
      badge: "Software",
      title: "Full-Stack & UI/UX Systems",
      focus: "Next.js, TypeScript, Figma design tokens, mobile & accessible portals.",
    },
    {
      number: "07",
      badge: "Cloud & AI",
      title: "Cloud DevOps & Data Science",
      focus: "AWS, Azure, Kubernetes, Terraform, ETL warehouses & applied ML.",
    },
    {
      number: "08",
      badge: "Quality",
      title: "QA Automation & Security",
      focus: "Playwright E2E, OWASP hardening & 21 CFR Part 11-aware controls.",
    },
  ] satisfies AboutTeamDisciplineItem[],
};

export const ABOUT_PROCESS_REEL_DATA = {
  eyebrow: "• Delivery workflow",
  headline: "Five-step clinical & engineering delivery.",
  steps: [
    {
      number: "01",
      title: "Discovery & Scoping",
      description:
        "Define staffing matrices, FSP SLAs, protocol biometrics scope, or technical blueprints.",
    },
    {
      number: "02",
      title: "Pod & Spec Setup",
      description:
        "Onboard vetted talent, configure EDC/CDASH specs, SAPs, or UI/UX design tokens.",
    },
    {
      number: "03",
      title: "Execution & Programming",
      description:
        "Deliver data cleaning, CDISC SDTM/ADaM & TLFs, or agile full-stack & cloud builds.",
    },
    {
      number: "04",
      title: "QC, Pinnacle 21 & QA",
      description:
        "Run independent double programming, Define-XML validation, and automated E2E suites.",
    },
    {
      number: "05",
      title: "Lock, Submit & Scale",
      description:
        "Complete DB lock, regulatory submission packages, cloud rollouts & SLA governance.",
    },
  ] satisfies AboutProcessStepItem[],
};

export const GLOBAL_OFFICE_ROWS_DATA = {
  eyebrow: "• Global offices",
  headline: "United States and India locations.",
  directionsLabel: "Get directions",
  offices: OFFICES,
};

export const ABOUT_CTA_DATA = {
  collaboration: `BlackRock Tech · Now partnered with ${PARTNER.name}`,
  headline: "Ready to scale your clinical or technology program?",
  buttonLabel: "Start an enquiry",
  buttonHref: "/contact",
};
