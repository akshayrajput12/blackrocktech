import { SITE_ASSETS } from "@/data/assets";
import {
  BRAND_CONFIG,
  CONFIRMED_LEADERS,
  HQ_OFFICE,
  OFFICES,
  PARTNER,
  getOfficeAddressString,
  getRegionPhoneSummary,
} from "@/data/site";
import type {
  CapabilityCardItem,
  CareerRoleItem,
  ClientQuadrantItem,
  ContactDetailGroup,
  HeroOrbitPanel,
  HeroPanelItem,
  HorizontalReelItem,
  ProcessStepItem,
  StatItem,
  ValueChipItem,
} from "@/types/site";

const PHONE_SUMMARY = getRegionPhoneSummary();

export const HERO_DATA = {
  eyebrow: "Clinical Biometrics, Staffing & Cloud Consulting",
  collaboration: `${HQ_OFFICE.label} · Partnered with ${PARTNER.name}`,
  headlinePrimary: "Staffing, biometrics",
  headlineSecondary: "& cloud systems.",
  description:
    "Clinical & IT Staffing, FSP Consulting / Managed Services, Clinical Data Management (CDM), SAS Programming, and Biostatistics (CDISC SDTM/ADaM, TLFs, Define-XML)—alongside cloud & modern software.",
  primaryCta: {
    label: "Explore services",
    href: "#services",
  },
  secondaryCta: {
    label: "Start an enquiry",
    href: "#contact",
  },
  proofLine: "Clinical + IT Staffing · FSP & Biometrics · US & India hubs",
  badgeText: "BLACKROCK TECH LLC • LANSDALE PA —",
  bottomLeftLine1: "11–50 Specialists",
  bottomLeftLine2: "US & India Delivery Hubs",
  bottomRightLine1: "Trust & Transparency.",
  bottomRightLine2: "Built to Scale.",
  leftCard: {
    titleLines: ["Clinical & IT", "Staffing."],
    subtitleLines: ["Contract, C2H", "& Direct-Hire."],
  },
  rightCard: {
    titleLines: ["CDM, SAS &", "Biostatistics."],
    subtitleLines: ["SDTM, ADaM, TLFs", "& Define-XML."],
  },
  centerPortraitUrl:
    "https://cdn.21st.dev/video-assets/user_301d0tM3ttjC11Mt7h14MfjnxiI/b67bebc2-a070-486b-9ef5-9a4a3fbb885c.webp",
  orbitTileAssets: {
    m: SITE_ASSETS.fullstackStudio.src,
    n: SITE_ASSETS.uiuxDesignSystems.src,
    h: SITE_ASSETS.heroAnalytics.src,
  },
  cardAvatars: [
    SITE_ASSETS.heroAnalytics.src,
    SITE_ASSETS.uiuxDesignSystems.src,
    SITE_ASSETS.techStudioTeam.src,
  ],
  trustAvatars: [
    SITE_ASSETS.fullstackStudio.src,
    SITE_ASSETS.heroDna.src,
    SITE_ASSETS.partnerLabPreview.src,
    SITE_ASSETS.clinicalPipeline.src,
  ],
  orbitPanels: [
    [-18.1, 33.5, -34.3, 84.2, "card", ["ic-g", "Staffing", "Clinical & IT talent.", "h"]],
    [-4.9, 29.2, 102, 74.5, "card", ["ic-p", "Consulting / FSP", "SLA & managed teams.", undefined]],
    [47.3, 38.9, 43.6, 74.1, "card", ["ic-o", "CDM", "EDC build & DB lock.", undefined]],
    [-41.5, 29.6, 86.4, 89.7, "tile", "m"],
    [44.3, 29, 157.6, 75.6, "tile", "n"],
    [-103.8, 24, -30, 92, "card", ["ic-b", "SAS Programming", "SDTM, ADaM & TLFs.", undefined]],
    [112.6, 20.8, -22, 90, "drk", undefined],
    [-105.2, 21, 90.9, 73, "tile", "h"],
    [-127.3, 16, 72.5, 78, "glass", undefined],
    [115.5, 25, 120, 70, "card", ["ic-k", "Biostatistics", "Define-XML & SAP.", undefined]],
    [150, 22, -30, 92, "card", ["ic-t", PARTNER.name, "Strategic partner.", undefined]],
    [178, 26, 70, 84, "tile", "m"],
    [-150, 22, -25, 100, "glass", undefined],
    [-175, 18, 150, 50, "glass", undefined],
  ] satisfies HeroOrbitPanel[],
  panels: [
    {
      type: "image",
      asset: SITE_ASSETS.heroAnalytics,
      bgTokenClass: "bg-forest",
      eyebrow: "Biometrics & SAS",
      caption: "CDISC SDTM/ADaM & TLFs",
    },
    {
      type: "focus",
      slides: [
        {
          badge: "• Core Offering",
          indicator: "Auto-rotating panels",
          serviceCategory: "01 • Staffing",
          title: "Clinical & IT Staffing",
          description:
            "Contract, contract-to-hire, and direct-hire specialists across clinical biometrics and modern cloud & software engineering.",
          tags: ["Contract & C2H", "Direct-Hire"],
          step: "01 / 04",
          theme: "lime",
        },
        {
          badge: "• Core Offering",
          indicator: "Auto-rotating panels",
          serviceCategory: "02 • Consulting / FSP",
          title: "FSP & Managed Services",
          description:
            "Dedicated functional service pods operating under transparent SLAs, flexible scaling, and executive governance.",
          tags: ["FSP Teams", "SLA Governance"],
          step: "02 / 04",
          theme: "primary",
        },
        {
          badge: "• Core Offering",
          indicator: "Auto-rotating panels",
          serviceCategory: "03 • Clinical Biometrics",
          title: "CDM, SAS & Biostatistics",
          description:
            "End-to-end EDC build & DB lock, CDISC SDTM/ADaM programming, TLFs, Define-XML, and ICH E9 biostatistics.",
          tags: ["SDTM / ADaM", "TLFs & Define-XML"],
          step: "03 / 04",
          theme: "surface",
        },
        {
          badge: "• Strategic Partner",
          indicator: "Auto-rotating panels",
          serviceCategory: "04 • Partner Alliance",
          title: `Now Partnered with ${PARTNER.name}`,
          description:
            `Combining BlackRock Tech's staffing, cloud, and engineering depth with ${PARTNER.name}'s clinical research leadership.`,
          tags: [PARTNER.name, "Life Sciences"],
          step: "04 / 04",
          theme: "forest",
        },
      ],
    },
    {
      type: "image",
      asset: SITE_ASSETS.techStudioTeam,
      bgTokenClass: "bg-surface-alt",
      eyebrow: "FSP & Staffing",
      caption: "Dedicated Clinical & IT Pods",
    },
    {
      type: "image",
      asset: SITE_ASSETS.heroDna,
      bgTokenClass: "bg-forest",
      eyebrow: "Cloud & AI Systems",
      caption: "Full-Stack & Data Engineering",
    },
  ] satisfies HeroPanelItem[],
  stats: [
    { value: "Staffing & FSP", label: "Clinical + IT & Managed Pods" },
    { value: "CDM · SAS · Stats", label: "CDISC SDTM/ADaM, TLFs, Define-XML" },
    { value: "US & India", label: "11–50 Specialists" },
  ] satisfies StatItem[],
};

export const ABOUT_DATA = {
  eyebrow: "• About BlackRock Tech",
  headline: "Modernize technology. Accelerate trials. Scale with confidence.",
  leadParagraph:
    "BlackRock Tech LLC is a US-based consulting, staffing, and engineering firm delivering Clinical & IT Staffing, FSP Managed Services, Clinical Data Management (CDM), SAS Programming, Biostatistics, and Cloud & Software Engineering.",
  visionParagraph:
    "From CDISC SDTM/ADaM, TLFs, and Define-XML submissions to AWS, Azure, Kubernetes, full-stack apps, and applied AI—we deliver accountable execution built on trust and transparency.",
  values: [
    {
      title: "Clinical & IT Staffing",
      description:
        "Contract, contract-to-hire & direct-hire specialists across biometrics and IT",
    },
    {
      title: "FSP Managed Services",
      description:
        "Dedicated functional teams with flexible engagement & SLA governance",
    },
    {
      title: "CDM, SAS & Biostatistics",
      description:
        "EDC build, DB lock, CDISC SDTM/ADaM, TLFs, Define-XML & SAP delivery",
    },
    {
      title: "Cloud, Data & App Build",
      description:
        "AWS, Azure, Next.js, UI/UX design systems, ETL pipelines & applied AI",
    },
  ] satisfies ValueChipItem[],
  labBanner: SITE_ASSETS.techStudioTeam,
};

export const LAB_BANNER_DATA = {
  ariaLabel: "BlackRock Tech Studio Motion Showcase",
  headlinePrimary: "Biometrics rigor,",
  headlineAccent: "staffing",
  headlineSuffix: "& cloud engineering.",
  captionRight: "Studio motion reel — plays in view, pauses as you scroll past.",
  badgeLabel: "Clinical Biometrics, Staffing & Cloud Engineering",
};

export const HORIZONTAL_REEL_DATA = {
  eyebrow: "• Core Capabilities Reel",
  headline: "Inside our clinical & engineering stack.",
  ctaLabel: "Explore service",
  items: [
    {
      number: "01",
      category: "Staffing (Clinical & IT)",
      title: "Contract, Contract-to-Hire & Direct-Hire",
      description:
        "Practitioner-vetted specialists across CDM, SAS, Biostatistics, Cloud, DevOps, Data Engineering, and Full-Stack Development.",
      metrics: "Clinical + IT • US & India",
      href: "/services/staffing",
      asset: SITE_ASSETS.techStudioTeam,
    },
    {
      number: "02",
      category: "Consulting / Managed Services",
      title: "FSP Dedicated Teams & SLA Governance",
      description:
        "Flexible engagement models pairing dedicated functional pods with clear RACI charters, cycle-time SLAs, and QBR scorecards.",
      metrics: "FSP Pods • SLA Governance",
      href: "/services/consulting-managed-services",
      asset: SITE_ASSETS.reelGlobalRegulatory,
    },
    {
      number: "03",
      category: "Clinical Data Management",
      title: "EDC Build, Data Cleaning & DB Lock",
      description:
        "CDASH-aligned eCRF design, edit checks, MedDRA/WHODrug coding, SAE reconciliation, and audit-ready database lock packages.",
      metrics: "EDC • 21 CFR Part 11 • DB Lock",
      href: "/services/clinical-data-management",
      asset: SITE_ASSETS.clinicalPipeline,
    },
    {
      number: "04",
      category: "SAS & Biostatistics",
      title: "CDISC SDTM/ADaM, TLFs & Define-XML",
      description:
        "Double-programmed SDTM/ADaM datasets, validated TLFs, Define-XML 2.x, Pinnacle 21 checks, SAP authoring, and submission defense.",
      metrics: "SDTM • ADaM • TLFs • Define-XML",
      href: "/services/sas-programming",
      asset: SITE_ASSETS.reelBiostatisticsWave,
    },
    {
      number: "05",
      category: "Full-Stack, Cloud & BioClinPharm",
      title: "Modern Software & Life Sciences Platforms",
      description:
        `Full-stack Next.js, UI/UX design systems, AWS/Azure DevOps, and regulated clinical portals delivered alongside ${PARTNER.name}.`,
      metrics: `Next.js • Cloud • ${PARTNER.name}`,
      href: "/services/full-stack-software-development",
      asset: SITE_ASSETS.fullstackStudio,
    },
  ] satisfies HorizontalReelItem[],
};

export const WHY_CHOOSE_DATA = {
  eyebrow: "• Why choose BlackRock Tech",
  motionHint: "Scroll reveal: image scale & asymmetric grid",
  headline: "Why choose BlackRock Tech?",
  headlinePrimary: "Built as",
  headlineAccent: "one",
  headlineSuffix: "unified studio.",
  featuredPillLabel: "Unified Delivery",
  bottomStripLabel: "Core Capabilities",
  subtitle:
    "Uniting Clinical & IT Staffing, SLA-governed FSP delivery, CDISC Biometrics, and Cloud Engineering under one roof.",
  pipelineCard: {
    asset: SITE_ASSETS.uiuxDesignSystems,
    title: "Staffing, FSP Biometrics & Cloud Architecture",
    actionLabel: "View",
    href: "#services",
  },
  sideCards: [
    {
      title: "Clinical + IT Under One Partner",
      description:
        "Bridge biometrics, CDM, SAS, and biostatistics with full-stack, cloud DevOps, and UI/UX teams without vendor handoff friction.",
    },
    {
      title: "Submission & Production Quality",
      description:
        "Independent double programming, Pinnacle 21 checks, automated E2E testing, and strict SLA governance across every deliverable.",
    },
  ] satisfies CapabilityCardItem[],
  bottomCards: [
    {
      title: "Global US & India Footprint",
      description:
        "Coordinated delivery pods across Lansdale PA, Devon PA, Cincinnati OH, Bengaluru, and Hyderabad.",
    },
    {
      title: `Strategic ${PARTNER.name} Alliance`,
      description:
        `Deep clinical domain execution paired with ${PARTNER.name}'s research leadership for sponsor-ready trials and platforms.`,
    },
  ] satisfies CapabilityCardItem[],
  expertiseChips: [
    "Staffing (Clinical & IT)",
    "Consulting / FSP Managed Services",
    "Clinical Data Management (CDM)",
    "SAS Programming",
    "Biostatistics",
    "CDISC SDTM / ADaM",
    "TLFs & Define-XML",
    "Cloud, Full-Stack & AI",
  ],
};

export const PROCESS_DATA = {
  eyebrow: "• Our process",
  marquee: "How We Deliver",
  headlinePrimary: "Five deliberate",
  headlineAccent: "stages.",
  headline: "Structured clinical & engineering delivery process.",
  steps: [
    {
      number: "01",
      title: "Scope & Alignment",
      description:
        "Define staffing skill matrices, FSP SLAs, protocol biometrics scope, or software architecture.",
      deliverables: ["Skill & SLA Charter", "Protocol / Tech Scope", "Milestone Plan"],
    },
    {
      number: "02",
      title: "Pod & Spec Setup",
      description:
        "Deploy vetted specialists, configure EDC/CDASH specs, SDTM shells, or UI/UX design tokens.",
      deliverables: ["Vetted Pod Onboarding", "DMP / SAP & Specs", "Design & API Blueprints"],
      staggered: true,
    },
    {
      number: "03",
      title: "Execution & Build",
      description:
        "Run clinical data cleaning, SAS SDTM/ADaM & TLF programming, or full-stack cloud builds.",
      deliverables: ["SDTM / ADaM / TLFs", "Data Cleaning & Coding", "Next.js & Cloud APIs"],
    },
    {
      number: "04",
      title: "QC, Validation & QA",
      description:
        "Double programming, Pinnacle 21 & Define-XML checks, automated Playwright suites & security gates.",
      deliverables: ["Double-Programmed QC", "Pinnacle 21 & Define-XML", "E2E & Security Audits"],
      staggered: true,
    },
    {
      number: "05",
      title: "Lock, Submit & Scale",
      description:
        "Database lock, regulatory-ready reporting packages, zero-downtime releases, and QBR governance.",
      deliverables: ["DB Lock & eCTD Bundle", "Zero-Downtime CI/CD", "Ongoing SLA Governance"],
      highlighted: true,
    },
  ] satisfies ProcessStepItem[],
};

export const PARTNER_BIOCLINPHARM_DATA = {
  eyebrow: "• Strategic Alliance",
  badge: `BlackRock Tech × ${PARTNER.name}`,
  headlinePrimary: "Now partnered with",
  headlineAccent: `${PARTNER.name}.`,
  headline: `Now partnered with ${PARTNER.name}.`,
  summary:
    `Fusing BlackRock Tech's staffing, cloud, data & app engineering with ${PARTNER.name}'s clinical trial operations, CDM, SAS programming, biostatistics, and regulatory expertise.`,
  openCardCta: "Explore Partnership",
  visitServicesCta: "See Joint Capabilities",
  visitPartnerCta: PARTNER.visitLabel,
  partnerUrl: PARTNER.url,
  partnerName: PARTNER.name,
  image: SITE_ASSETS.partnerLabPreview,
  highlights: [
    {
      label: "Clinical Biometrics & CDM",
      detail:
        "EDC build, data cleaning, CDISC SDTM/ADaM SAS programming, TLFs, Define-XML & biostatistics.",
    },
    {
      label: "FSP & Staffing Pods",
      detail:
        "Dedicated clinical and IT functional teams governed by transparent SLAs and flexible scaling.",
    },
    {
      label: "Shared Global Footprint",
      detail:
        "Coordinated engineering and clinical teams across US and India hubs.",
    },
  ],
  modal: {
    badge: "Official Strategic Partner",
    title: `BlackRock Tech × ${PARTNER.name}`,
    subtitle:
      "Uniting Clinical & IT Staffing, FSP Managed Services, cloud software engineering, and applied data science with end-to-end Clinical Research Organization (CRO) expertise.",
    blackrockTitle: "BlackRock Tech Core",
    bioclinpharmTitle: `${PARTNER.name} Alliance`,
    blackrockPillars: [
      "Clinical & IT Staffing (Contract, C2H, Direct-Hire)",
      "FSP Consulting & SLA-Governed Managed Teams",
      "Full-Stack Cloud, UI/UX & Applied AI Engineering",
    ],
    bioclinpharmPillars: [
      "Clinical Data Management (EDC Build to DB Lock)",
      "SAS Programming & Biostatistics (SDTM/ADaM, TLFs, Define-XML)",
      "Clinical Operations, Regulatory Affairs & Medical Writing",
    ],
    footerNote:
      "Explore joint biometrics, staffing & software solutions across US & India hubs.",
    primaryAction: "Start a joint enquiry",
    secondaryAction: "Explore services",
    visitPartnerAction: PARTNER.visitLabel,
    partnerUrl: PARTNER.url,
  },
};

export const CLIENTS_QUADRANT_DATA = {
  eyebrow: "• Industries & Client Sectors",
  headlinePrimary: "Sectors",
  headlineAccent: "we serve.",
  subtitle:
    "Four domain quadrants where our clinical biometrics, staffing, FSP managed pods, and cloud engineering teams deliver—permissioned client logos added as approvals complete.",
  partnerCallout: {
    label: "Confirmed Strategic Partner",
    name: PARTNER.name,
    visitLabel: PARTNER.visitLabel,
    url: PARTNER.url,
  },
  quadrants: [
    {
      id: "pharma-biotech",
      number: "01",
      sector: "Pharmaceutical & Biotech",
      summary:
        "Phase I–IV biometrics, statistical analysis plans, CDISC SDTM/ADaM programming, TLFs, Define-XML, and specialist clinical staffing.",
      capabilities: ["Biostatistics", "SAS Programming", "CDM & DB Lock"],
      logos: [],
    },
    {
      id: "cro-clinical",
      number: "02",
      sector: "Clinical Research & CROs",
      summary:
        "Scalable FSP functional pods, contract-to-hire biometrics talent, EDC validation, and joint trial execution alongside strategic partner BioClinPharm.",
      capabilities: ["FSP Managed Pods", "Clinical Staffing", "BioClinPharm Alliance"],
      logos: [],
    },
    {
      id: "healthcare-lifesciences",
      number: "03",
      sector: "Healthcare & Regulated Tech",
      summary:
        "Audit-logged sponsor and investigator portals, 21 CFR Part 11-aware workflows, automated reporting, and QA compliance verification.",
      capabilities: ["Enterprise Portals", "Audit Workflows", "QA & Security"],
      logos: [],
    },
    {
      id: "enterprise-saas-cloud",
      number: "04",
      sector: "Enterprise SaaS & Cloud IT",
      summary:
        "IT staff augmentation, AWS/Azure DevOps automation, Next.js full-stack systems, UI/UX design systems, and Python ETL / AI pipelines.",
      capabilities: ["IT Staffing", "Cloud & DevOps", "Full-Stack & AI"],
      logos: [],
    },
  ] as ClientQuadrantItem[],
};

export const HOME_LEADERSHIP_DATA = {
  eyebrow: "• Leadership",
  headlinePrimary: "Guided by",
  headlineAccent: "confirmed",
  headlineSuffix: "leadership.",
  description:
    "Accountable executive leadership connecting US and India clinical biometrics, staffing, and engineering delivery.",
  ctaLabel: "Leadership & About Us",
  ctaHref: "/about#leadership",
  leaders: CONFIRMED_LEADERS,
};

export const CAREER_DATA = {
  eyebrow: "• Career",
  headlinePrimary: "Build",
  headlineAccent: "with",
  headlineSuffix: "us.",
  headline: "Build with us.",
  description:
    "Join a multidisciplinary team of clinical data managers, SAS programmers, biostatisticians, full-stack engineers, UI/UX designers, and cloud architects.",
  roles: [
    {
      title: "Senior Clinical SAS Programmer (SDTM / ADaM / TLFs)",
      meta: "Full-time, Bengaluru / Hyderabad / Remote",
    },
    {
      title: "Lead Biostatistician (Phase I–III / SAP & Define-XML)",
      meta: "Full-time, USA / India Hybrid",
    },
    {
      title: "Clinical Data Manager (EDC Build & DB Lock)",
      meta: "Full-time, Bengaluru / Hyderabad",
    },
    {
      title: "Senior Full-Stack & Cloud DevOps Engineer",
      meta: "Full-time, USA / India",
    },
  ] satisfies CareerRoleItem[],
  benefits: [
    "Clinical + IT Depth",
    "FSP & Product Ownership",
    "Flexible Hybrid Work",
    "CDISC & Cloud Upskilling",
    "Cross-Domain Growth",
  ],
  ctaLabel: "Explore open roles",
  ctaHref: "/career",
  emailDisplay: BRAND_CONFIG.contactEmail,
  studioImage: SITE_ASSETS.techStudioTeam,
};

export const CONTACT_DATA = {
  eyebrow: "• Contact",
  headlinePrimary: "Let's build",
  headlineAccent: "together.",
  headline: "Let's build together.",
  description:
    `Reach out to BlackRock Tech for Clinical & IT Staffing, FSP Consulting / Managed Services, CDM, SAS Programming, Biostatistics, or Cloud Engineering—partnered with ${PARTNER.name}.`,
  emailLabel: "Email",
  email: BRAND_CONFIG.contactEmail,
  phoneLabel: "Phone",
  phoneLines: [
    `USA: ${PHONE_SUMMARY.usa}`,
    `India: ${PHONE_SUMMARY.india}`,
  ],
  officesLabel: "Global Offices (USA First)",
  offices: OFFICES,
  details: [
    {
      label: "Email",
      lines: [BRAND_CONFIG.contactEmail],
    },
    {
      label: "Phone",
      lines: [`USA ${PHONE_SUMMARY.usa}`, `India ${PHONE_SUMMARY.india}`],
      tabular: true,
    },
    ...OFFICES.map((office) => ({
      label: office.isHQ
        ? `${office.country} HQ · ${office.label}`
        : `${office.country} · ${office.label}`,
      lines: [getOfficeAddressString(office), office.phone],
      tabular: true,
    })),
  ] satisfies ContactDetailGroup[],
  form: {
    nameLabel: "Name",
    namePlaceholder: "Your full name",
    emailLabel: "Email",
    emailPlaceholder: "name@company.com",
    companyLabel: "Company",
    companyPlaceholder: "Organization name",
    serviceLabel: "Service interest",
    messageLabel: "Message",
    messagePlaceholder:
      "Share your staffing, FSP managed service, CDM/SAS/Biostatistics, or software engineering scope",
    collaborationNote: `BlackRock Tech · Partnered with ${PARTNER.name}`,
    submitLabel: "Send message",
  },
};

export const FINAL_CTA_DATA = {
  eyebrow: `BlackRock Tech · Now partnered with ${PARTNER.name}`,
  headline: "Ready to scale your clinical or technology program?",
  ctaLabel: "Start an enquiry",
  ctaHref: "#contact",
};
