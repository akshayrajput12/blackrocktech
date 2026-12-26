import { SITE_ASSETS } from "@/data/assets";
import type {
  ServiceDetailItem,
  ServiceProcessStep,
} from "@/types/service";

export const HOME_SERVICES_SECTION_DATA = {
  eyebrow: "• Our services",
  headlinePrimary: "Core clinical, staffing",
  headlineAccent: "& engineering",
  headlineSuffix: "services.",
  headline: "Core clinical, staffing & engineering services.",
  marqueeAriaLabel: "Twelve BlackRock Tech Services",
  allServicesLabel: "All 12 services",
  featuredBadgeLabel: "Core offering",
  description:
    "Five core offerings—Staffing, Consulting / Managed Services, Clinical Data Management (CDM), SAS Programming, and Biostatistics—backed by seven full-stack, UI/UX, cloud, AI, and QA practices.",
  thumbnail: SITE_ASSETS.fullstackStudio,
};

export const SERVICES_PAGE_DATA = {
  eyebrow: "• Our services",
  collaboration: "Now partnered with BioClinPharm",
  headlinePrimary: "Five core offerings.",
  headlineSecondary: "Twelve unified capabilities.",
  description:
    "BlackRock Tech delivers Clinical & IT Staffing, FSP Consulting / Managed Services, Clinical Data Management (CDM), SAS Programming, and Biostatistics (CDISC SDTM/ADaM, TLFs, Define-XML)—paired with full-stack software, UI/UX, cloud DevOps, and applied AI in partnership with BioClinPharm.",
  primaryCta: { label: "Explore all services", href: "#services-list" },
  secondaryCta: { label: "Start an enquiry", href: "#enquiry" },
  heroAsset: SITE_ASSETS.fullstackStudio,
  heroCaption:
    "Staffing, FSP Managed Services, CDM, SAS Programming, Biostatistics & Full-Stack Engineering",
  lifecycleEyebrow: "• Delivery philosophy",
  lifecycleBadge: "BlackRock Tech × BioClinPharm",
  lifecycleStatement:
    "From Clinical & IT Staffing and SLA-governed FSP teams to CDISC-compliant CDM, SAS, Biostatistics, and modern cloud software, we deliver accountable execution across life sciences and enterprise technology.",
  architectureEyebrow: "• Service architecture",
  architectureHeadline: "Twelve specialized capabilities.",
  architectureCaption:
    "Five featured core offerings (01–05) followed by seven software, cloud, and AI practices (06–12).",
  capabilitiesEyebrow: "• Capabilities & advantages",
  capabilitiesHeadlinePrimary: "Why teams build with BlackRock Tech",
  capabilitiesHeadlineSecondary: "now partnered with BioClinPharm.",
  capabilitiesImages: [
    {
      number: "01",
      label: "CDM, SAS & Biostatistics delivery",
      asset: SITE_ASSETS.reelCdiscMatrix,
    },
    {
      number: "02",
      label: "FSP consulting & talent pods",
      asset: SITE_ASSETS.techStudioTeam,
    },
    {
      number: "03",
      label: "Full-stack, UI/UX & cloud studio",
      asset: SITE_ASSETS.uiuxDesignSystems,
    },
  ],
  advantages: [
    {
      number: "01",
      title: "Clinical + IT Staffing Precision",
      description:
        "Vetted specialists across Contract, Contract-to-Hire, and Direct-Hire models for both clinical biometrics and enterprise engineering.",
      highlighted: false,
    },
    {
      number: "02",
      title: "SLA-Governed FSP & Managed Teams",
      description:
        "Flexible engagement structures with dedicated functional pods, transparent KPIs, and milestone-based delivery governance.",
      highlighted: false,
    },
    {
      number: "03",
      title: "CDISC & Regulatory Rigor",
      description:
        "Submission-ready CDM, SAS Programming, and Biostatistics built around CDISC SDTM/ADaM, TLFs, and Define-XML standards.",
      highlighted: false,
    },
    {
      number: "04",
      title: "BioClinPharm Alliance",
      description:
        "Strategic domain partnership uniting modern software engineering and cloud infrastructure with BioClinPharm's clinical and regulatory leadership.",
      highlighted: true,
    },
  ],
  processEyebrow: "• Delivery process",
  processHeadline: "Five structured stages from scoping to submission & scale.",
  processCaption: "Unified clinical, staffing & software execution model",
  ctaCollaboration: "Now partnered with BioClinPharm",
  ctaHeadline: "Ready to scale your clinical or engineering program?",
  ctaButtonLabel: "Start an enquiry",
};

export const SERVICE_PROCESS_STEPS: ServiceProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Alignment",
    description:
      "Scope study milestones, staffing skill matrices, SLA targets, or software architecture blueprints.",
  },
  {
    number: "02",
    title: "Team & Protocol Setup",
    description:
      "Deploy vetted clinical/IT talent, configure FSP governance, EDC specs, or UI/UX design tokens.",
  },
  {
    number: "03",
    title: "Execution & Programming",
    description:
      "Run data cleaning, CDISC SDTM/ADaM SAS programming, biostatistics, or full-stack cloud builds.",
  },
  {
    number: "04",
    title: "QC, Pinnacle 21 & QA",
    description:
      "Double programming, TLF/Define-XML validation, automated Playwright suites, and compliance audits.",
  },
  {
    number: "05",
    title: "Submission & Scale",
    description:
      "Database lock, regulatory-ready reporting packages, zero-downtime cloud releases, and ongoing governance.",
  },
];

export const SERVICE_ENQUIRY_DATA = {
  eyebrow: "• Service enquiry",
  defaultEyebrow: "• Start an enquiry",
  headlinePrimary: "Scope your",
  headlineSecondary: "program or team.",
  description:
    "Select a capability area and share your clinical study timeline, staffing need, or software roadmap. Our US and India leads respond within one business day.",
  submitLabel: "Submit enquiry",
  footerNote: "BlackRock Tech · Now partnered with BioClinPharm",
};

export const SERVICES_DETAIL_DATA: ServiceDetailItem[] = [
  {
    id: "staffing",
    slug: "staffing",
    number: "(01)",
    title: "Staffing (Clinical & IT)",
    short: "Staffing",
    shortTitle: "Staffing",
    featured: true,
    category: "Talent & Consulting",
    heroHeadlineTop: "Clinical & IT staffing,",
    heroHeadlineMuted: "vetted for immediate impact.",
    description:
      "Contract, contract-to-hire, and direct-hire talent acquisition across clinical research, biometrics, and modern IT engineering.",
    summary:
      "Contract, contract-to-hire, and direct-hire staffing across both clinical biometrics (CDM, SAS, Biostatistics, CRA, Regulatory) and enterprise IT (Cloud, DevOps, Data, Full-Stack).",
    heroAsset: SITE_ASSETS.techStudioTeam,
    heroCaption:
      "Contract, contract-to-hire & direct-hire talent across clinical and IT disciplines",
    architectureEyebrow: "• Core offering · Talent solutions",
    architectureSummary:
      "Rapid access to pre-vetted clinical biometrics and IT engineering specialists aligned to your domain stack and compliance requirements.",
    ctaLabel: "Request staffing support",
    overviewStatement:
      "Hiring delays stall clinical milestones and product roadmaps alike. We deliver domain-screened specialists across flexible contract, contract-to-hire, and permanent direct-hire models.",
    overviewColumns: [
      {
        heading: "Clinical & Biometrics Talent",
        body: "Experienced Clinical Data Managers, SAS Programmers (SDTM/ADaM/TLFs), Biostatisticians, Clinical Trial Associates, Medical Writers, and Pharmacovigilance specialists.",
      },
      {
        heading: "Enterprise IT & Cloud Talent",
        body: "Senior Full-Stack Engineers, Cloud & DevOps Architects (AWS, Azure, Kubernetes), Data/ETL Engineers, Tableau/Power BI Developers, UI/UX Designers, and QA Automation Leads.",
      },
    ],
    includedTitle: "Engagement Models",
    includedDescription:
      "Flexible hiring structures built for sponsor timelines, CRO surges, and technology roadmaps.",
    includedItems: [
      "Contract staffing for immediate study & sprint surges",
      "Contract-to-hire with structured performance conversion",
      "Direct-hire permanent search for leadership & core roles",
      "Technical & regulatory screening by domain practitioners",
      "US (W-2 / Corp-to-Corp) & India talent pools",
      "Onboarding tracking, timesheets & retention support",
    ],
    deliverablesHeading: "Six core staffing capabilities",
    deliverablesCaption:
      "Structured screening, fast shortlists & compliant onboarding",
    deliverables: [
      {
        number: "01",
        icon: "factCheck",
        title: "Practitioner-Led Vetting",
        description:
          "Candidates evaluated on real CDISC/SAS, EDC, or cloud architecture assessments—not keyword matches.",
      },
      {
        number: "02",
        icon: "schema",
        title: "Contract Placement",
        description:
          "Rapid deployment for Phase I–IV trial peaks, database locks, or cloud migration sprints.",
      },
      {
        number: "03",
        icon: "analytics",
        title: "Contract-to-Hire Pathways",
        description:
          "Evaluate cultural fit and production velocity on live programs before full-time conversion.",
      },
      {
        number: "04",
        icon: "code",
        title: "Direct-Hire Search",
        description:
          "Targeted executive and senior specialist recruiting across US and India hubs.",
      },
      {
        number: "05",
        icon: "dataset",
        title: "Clinical + IT Cross-Coverage",
        description:
          "Unified talent partner covering both R&D biometrics teams and corporate IT modernization.",
      },
      {
        number: "06",
        icon: "package",
        title: "Compliance & Onboarding Pack",
        description:
          "Verified credentials, background checks, SOP readiness, and dedicated account management.",
        highlighted: true,
      },
    ],
    tools: {
      primary: [
        "Contract",
        "Contract-to-Hire",
        "Direct-Hire",
        "Clinical Staffing",
        "IT Staffing",
        "Biometrics",
      ],
      secondary: [
        "CDM / EDC",
        "SAS / CDISC",
        "Biostatistics",
        "AWS & Azure",
        "Full-Stack",
        "US & India",
      ],
    },
    tags: ["Contract", "Contract-to-Hire", "Direct-Hire", "Clinical & IT"],
    relatedSlugs: [
      "consulting-managed-services",
      "clinical-data-management",
      "sas-programming",
    ],
  },
  {
    id: "consulting-managed-services",
    slug: "consulting-managed-services",
    number: "(02)",
    title: "Consulting / Managed Services",
    short: "Consulting & FSP",
    shortTitle: "Consulting & FSP",
    featured: true,
    category: "Talent & Consulting",
    heroHeadlineTop: "FSP dedicated teams,",
    heroHeadlineMuted: "governed by clear SLAs.",
    description:
      "Functional Service Provider (FSP) dedicated teams and flexible managed services backed by measurable SLAs and governance.",
    summary:
      "Functional Service Provider (FSP) dedicated teams and flexible managed delivery models with defined SLAs, operational governance, and transparent milestone accountability.",
    heroAsset: SITE_ASSETS.reelGlobalRegulatory,
    heroCaption:
      "Dedicated FSP pods, flexible engagement models & SLA-backed delivery governance",
    architectureEyebrow: "• Core offering · FSP & Managed Services",
    architectureSummary:
      "Flexible engagement structures combining dedicated functional teams with sponsor-aligned SOPs, KPI scorecards, and continuous governance.",
    ctaLabel: "Scope an FSP engagement",
    overviewStatement:
      "Scale functional capacity without losing operational control. Our FSP and managed service pods integrate seamlessly into your SOPs while owning throughput, quality metrics, and delivery governance.",
    overviewColumns: [
      {
        heading: "FSP Dedicated Functional Teams",
        body: "Embedded multidisciplinary pods across CDM, SAS Programming, Biostatistics, Cloud Ops, or Application Engineering operating as an extension of your internal leadership.",
      },
      {
        heading: "Flexible Engagement & SLA Governance",
        body: "Structured quarterly business reviews, cycle-time SLAs, capacity ramp-up/ramp-down flexibility, and transparent resource utilization reporting.",
      },
    ],
    includedTitle: "Managed Service Scope",
    includedDescription:
      "Accountable delivery frameworks tailored for biotech sponsors, CROs, and enterprise IT leaders.",
    includedItems: [
      "Dedicated FSP pods (biometrics, CDM, or software engineering)",
      "Flexible capacity scaling across study & product cycles",
      "Defined SLAs, turnaround targets & quality gates",
      "Monthly & quarterly executive governance scorecards",
      "Seamless SOP, EDC & Git repository integration",
      "Dedicated engagement lead & continuity planning",
    ],
    deliverablesHeading: "Six core FSP & consulting deliverables",
    deliverablesCaption:
      "Predictable throughput, governance cadence & quality accountability",
    deliverables: [
      {
        number: "01",
        icon: "schema",
        title: "Operating & Governance Charter",
        description:
          "Clear RACI matrices, escalation paths, communication cadence, and SOP alignment.",
      },
      {
        number: "02",
        icon: "dataset",
        title: "Dedicated Functional Pod",
        description:
          "Cross-trained specialists retained on your account to preserve institutional knowledge.",
      },
      {
        number: "03",
        icon: "analytics",
        title: "SLA & KPI Scorecards",
        description:
          "Live tracking of query turnaround, programming defect rates, and sprint velocity.",
      },
      {
        number: "04",
        icon: "factCheck",
        title: "Quality & Audit Readiness",
        description:
          "Standardized QC checklists, peer review logs, and inspection-ready documentation.",
      },
      {
        number: "05",
        icon: "code",
        title: "Flexible Capacity Scaling",
        description:
          "Structured ramp plans for interim analyses, regulatory submissions, or platform releases.",
      },
      {
        number: "06",
        icon: "package",
        title: "Executive Governance Reviews",
        description:
          "Quarterly business reviews covering risk mitigation, cost optimization, and roadmap alignment.",
        highlighted: true,
      },
    ],
    tools: {
      primary: [
        "FSP Model",
        "Managed Services",
        "SLA Governance",
        "Dedicated Pods",
        "KPI Scorecards",
        "Flexible Scaling",
      ],
      secondary: [
        "RACI Matrix",
        "SOP Alignment",
        "Capacity Planning",
        "QBR Reporting",
        "US & India",
        "BioClinPharm Alliance",
      ],
    },
    tags: [
      "FSP Dedicated Teams",
      "SLA & Governance",
      "Flexible Engagement",
      "Managed Delivery",
    ],
    relatedSlugs: [
      "staffing",
      "clinical-data-management",
      "enterprise-tech-and-clinical-systems",
    ],
  },
  {
    id: "clinical-data-management",
    slug: "clinical-data-management",
    number: "(03)",
    title: "Clinical Data Management (CDM)",
    short: "CDM",
    shortTitle: "CDM",
    featured: true,
    category: "Clinical & Biometrics",
    heroHeadlineTop: "Clinical Data Management,",
    heroHeadlineMuted: "built for clean database lock.",
    description:
      "End-to-end Clinical Data Management including EDC build, CRF/eCRF design, data cleaning, SAE reconciliation, and database lock.",
    summary:
      "End-to-end Clinical Data Management spanning study startup, eCRF & EDC build, edit checks, query resolution, medical coding, SAE reconciliation, and inspection-ready database lock.",
    heroAsset: SITE_ASSETS.clinicalPipeline,
    heroCaption:
      "EDC build, edit-check validation, medical coding & on-time database lock",
    architectureEyebrow: "• Core offering · Clinical Data Management",
    architectureSummary:
      "Audit-ready clinical data workflows aligned with ICH-GCP, 21 CFR Part 11, and CDASH standards in collaboration with BioClinPharm.",
    ctaLabel: "Scope a CDM study",
    overviewStatement:
      "Clean, timely clinical data drives confident regulatory decisions. We manage every step from protocol-aligned eCRF design and UAT through ongoing data review and final database lock.",
    overviewColumns: [
      {
        heading: "Study Startup & EDC Build",
        body: "CDASH-aligned CRF/eCRF design, Data Management Plan (DMP) authoring, edit-check specifications, UAT scripts, and external vendor data transfer specifications (DTS).",
      },
      {
        heading: "Data Cleaning, Coding & DB Lock",
        body: "Automated & manual discrepancy management, MedDRA and WHODrug medical coding, SAE/safety reconciliation, third-party lab reconciliation, and formal DB lock.",
      },
    ],
    includedTitle: "CDM Scope of Work",
    includedDescription:
      "Complete Phase I–IV clinical data management execution supporting single studies and multi-study FSP programs.",
    includedItems: [
      "Data Management Plan (DMP) & Data Validation Plan (DVP)",
      "eCRF design, CDASH mapping & EDC build / UAT",
      "Edit check programming & external lab/ePRO reconciliation",
      "MedDRA & WHODrug medical coding",
      "SAE reconciliation & ongoing query management",
      "Database freeze, soft/hard lock & archival packages",
    ],
    deliverablesHeading: "Six core CDM deliverables",
    deliverablesCaption:
      "GCP-compliant documentation, clean listings & predictable lock timelines",
    deliverables: [
      {
        number: "01",
        icon: "schema",
        title: "DMP & Annotated CRFs",
        description:
          "Comprehensive Data Management Plans, eCRF completion guidelines, and CDASH annotations.",
      },
      {
        number: "02",
        icon: "dataset",
        title: "Validated EDC & Edit Checks",
        description:
          "Fully tested database builds with documented User Acceptance Testing (UAT) evidence.",
      },
      {
        number: "03",
        icon: "factCheck",
        title: "Query & Cleaning Trackers",
        description:
          "Proactive discrepancy review, site query aging metrics, and clean-patient status reports.",
      },
      {
        number: "04",
        icon: "code",
        title: "External Data Reconciliation",
        description:
          "Automated checks across central labs, PK/PD, ECG, IXRS/RTSM, and eCOA/ePRO feeds.",
      },
      {
        number: "05",
        icon: "analytics",
        title: "Safety & Medical Coding",
        description:
          "Consistent MedDRA/WHODrug coding reviews and SAE database reconciliation listings.",
      },
      {
        number: "06",
        icon: "package",
        title: "Database Lock Package",
        description:
          "Final clean dataset sign-off, audit-trail export, and regulatory archive delivery.",
        highlighted: true,
      },
    ],
    tools: {
      primary: [
        "EDC Build",
        "CDASH",
        "MedDRA",
        "WHODrug",
        "DMP / DVP",
        "DB Lock",
      ],
      secondary: [
        "21 CFR Part 11",
        "ICH-GCP",
        "SAE Reconciliation",
        "UAT",
        "eCOA / Lab DTS",
        "Query Ops",
      ],
    },
    tags: ["EDC Build", "Data Cleaning", "DB Lock", "CDASH / CDISC"],
    relatedSlugs: [
      "sas-programming",
      "biostatistics",
      "consulting-managed-services",
    ],
  },
  {
    id: "sas-programming",
    slug: "sas-programming",
    number: "(04)",
    title: "SAS Programming",
    short: "SAS Programming",
    shortTitle: "SAS Programming",
    featured: true,
    category: "Clinical & Biometrics",
    heroHeadlineTop: "SAS programming,",
    heroHeadlineMuted: "submission-ready by standard.",
    description:
      "CDISC SDTM & ADaM dataset programming, Tables, Listings & Figures (TLFs), Define-XML, and Pinnacle 21 validation.",
    summary:
      "Clinical SAS programming for CDISC SDTM and ADaM datasets, Tables, Listings & Figures (TLFs), Define-XML, Reviewer's Guides (SDRG/ADRG), and Pinnacle 21 compliance.",
    heroAsset: SITE_ASSETS.reelCdiscMatrix,
    heroCaption:
      "CDISC SDTM/ADaM transformations, validated TLFs & Define-XML submission packages",
    architectureEyebrow: "• Core offering · Clinical Programming",
    architectureSummary:
      "Reproducible SAS macro libraries and independent double programming delivering clean NDA, BLA, MAA, and ISS/ISE submission datasets.",
    ctaLabel: "Discuss SAS programming",
    overviewStatement:
      "Regulatory reviewers expect traceable, consistent datasets from raw EDC capture to final TLF outputs. Our SAS programmers enforce strict CDISC compliance and double-programmed QC.",
    overviewColumns: [
      {
        heading: "CDISC SDTM & ADaM Mapping",
        body: "Mapping specifications, annotated CRFs (aCRF), SDTM domain generation, ADaM analysis datasets, and Pinnacle 21 validation issue resolution.",
      },
      {
        heading: "TLFs, Define-XML & Submission Packages",
        body: "Validated Tables, Listings & Figures (TLFs) for CSRs, DSMB/IDMC, and ISS/ISE pooled analyses, plus Define-XML 2.0/2.1, SDRG, and ADRG authoring.",
      },
    ],
    includedTitle: "SAS Programming Scope",
    includedDescription:
      "Independent primary & QC programming across Phase I–IV trials and integrated regulatory summaries.",
    includedItems: [
      "CDISC SDTM mapping specifications & dataset generation",
      "ADaM specifications & analysis dataset programming",
      "Tables, Listings & Figures (TLFs) & efficacy/safety macros",
      "Define-XML, aCRF, cSDRG & ADRG preparation",
      "Pinnacle 21 OpenCDISC validation & discrepancy resolution",
      "ISS / ISE data pooling & ad-hoc DMC/DSMB outputs",
    ],
    deliverablesHeading: "Six core SAS programming deliverables",
    deliverablesCaption:
      "Traceable CDISC datasets, double-programmed TLFs & clean Pinnacle 21 logs",
    deliverables: [
      {
        number: "01",
        icon: "schema",
        title: "SDTM Specs & aCRF",
        description:
          "Detailed mapping specifications and CDISC-annotated case report forms ready for submission.",
      },
      {
        number: "02",
        icon: "dataset",
        title: "CDISC SDTM Datasets",
        description:
          "Validated XPT domains with complete variable traceability and controlled terminology.",
      },
      {
        number: "03",
        icon: "code",
        title: "ADaM Analysis Datasets",
        description:
          "ADSL, ADAE, ADLB, ADTTE, and efficacy ADaM datasets supporting primary & sensitivity endpoints.",
      },
      {
        number: "04",
        icon: "analytics",
        title: "Validated TLFs",
        description:
          "Publication-grade Tables, Listings & Figures produced via independent double programming.",
      },
      {
        number: "05",
        icon: "factCheck",
        title: "Define-XML & Pinnacle 21",
        description:
          "Submission-ready Define-XML 2.x, style sheets, and clean Pinnacle 21 validation reports.",
      },
      {
        number: "06",
        icon: "package",
        title: "cSDRG / ADRG & eCTD Bundle",
        description:
          "Complete Study and Analysis Data Reviewer's Guides packaged for FDA/EMA/PMDA review.",
        highlighted: true,
      },
    ],
    tools: {
      primary: [
        "SAS",
        "CDISC SDTM",
        "ADaM",
        "TLFs",
        "Define-XML",
        "Pinnacle 21",
      ],
      secondary: [
        "aCRF",
        "cSDRG / ADRG",
        "ISS / ISE",
        "XPT v5",
        "Double QC",
        "DSMB / IDMC",
      ],
    },
    tags: ["CDISC SDTM", "ADaM", "TLFs", "Define-XML"],
    relatedSlugs: [
      "biostatistics",
      "clinical-data-management",
      "staffing",
    ],
  },
  {
    id: "biostatistics",
    slug: "biostatistics",
    number: "(05)",
    title: "Biostatistics",
    short: "Biostatistics",
    shortTitle: "Biostatistics",
    featured: true,
    category: "Clinical & Biometrics",
    heroHeadlineTop: "Biostatistics,",
    heroHeadlineMuted: "rigorous from protocol to approval.",
    description:
      "Clinical trial biostatistics covering study design, SAP authoring, CDISC SDTM/ADaM alignment, TLFs, and Define-XML submission support.",
    summary:
      "End-to-end biostatistics covering protocol study design, sample size power calculations, Statistical Analysis Plans (SAP), CDISC SDTM/ADaM alignment, TLF shells, Define-XML, and regulatory defense.",
    heroAsset: SITE_ASSETS.reelBiostatisticsWave,
    heroCaption:
      "Study design, SAP authoring, CDISC SDTM/ADaM statistical strategy, TLFs & Define-XML",
    architectureEyebrow: "• Core offering · Biostatistics",
    architectureSummary:
      "ICH E9-compliant statistical methodology guiding Phase I–IV clinical trials, interim DSMB analyses, and regulatory submissions.",
    ctaLabel: "Consult a biostatistician",
    overviewStatement:
      "Sound statistical strategy protects trial integrity before the first patient is enrolled and strengthens regulatory clarity through final submission.",
    overviewColumns: [
      {
        heading: "Trial Design & SAP Authoring",
        body: "Sample size & power justification, randomization schemes, adaptive & Bayesian designs, Statistical Analysis Plans (SAP), and mock TLF shells.",
      },
      {
        heading: "CDISC SDTM/ADaM, TLFs & Submission Defense",
        body: "Statistical oversight of CDISC SDTM/ADaM derivations, TLF interpretation, Define-XML metadata review, ISS/ISE integration, and FDA/EMA briefing support.",
      },
    ],
    includedTitle: "Biostatistics Scope",
    includedDescription:
      "Strategic statistical leadership integrated with SAS programming and CDM workflows.",
    includedItems: [
      "Protocol statistical sections & sample size calculations",
      "Randomization lists & IWRS/RTSM statistical specs",
      "Statistical Analysis Plans (SAP) & mock TLF shells",
      "CDISC SDTM/ADaM derivation review & estimand alignment",
      "Interim / DSMB analysis & CSR statistical reporting",
      "TLFs, Define-XML review & FDA/EMA regulatory responses",
    ],
    deliverablesHeading: "Six core biostatistics deliverables",
    deliverablesCaption:
      "ICH E9 statistical precision across design, analysis & regulatory review",
    deliverables: [
      {
        number: "01",
        icon: "schema",
        title: "Study Design & Power Memo",
        description:
          "Hypothesis framing, endpoint hierarchy, sample size simulations, and randomization specs.",
      },
      {
        number: "02",
        icon: "factCheck",
        title: "Statistical Analysis Plan (SAP)",
        description:
          "Comprehensive SAP aligned with ICH E9(R1) estimands, missing-data handling, and sensitivity models.",
      },
      {
        number: "03",
        icon: "analytics",
        title: "TLF Shells & Statistical Review",
        description:
          "Mock Table, Listing & Figure shells and senior biostatistical review of final TLFs.",
      },
      {
        number: "04",
        icon: "dataset",
        title: "CDISC SDTM / ADaM Alignment",
        description:
          "Statistical oversight of ADaM derivations, censoring rules, and Define-XML traceability.",
      },
      {
        number: "05",
        icon: "code",
        title: "DSMB / Interim Packages",
        description:
          "Unblinded/blinded interim outputs and independent statistician support for safety boards.",
      },
      {
        number: "06",
        icon: "package",
        title: "CSR & Submission Support",
        description:
          "CSR statistical narratives, ISS/ISE strategy, and regulatory agency query responses.",
        highlighted: true,
      },
    ],
    tools: {
      primary: [
        "CDISC SDTM",
        "ADaM",
        "TLFs",
        "Define-XML",
        "SAP",
        "SAS & R",
      ],
      secondary: [
        "ICH E9(R1)",
        "Sample Size",
        "Estimands",
        "DSMB / IDMC",
        "ISS / ISE",
        "FDA / EMA",
      ],
    },
    tags: ["CDISC SDTM/ADaM", "TLFs", "Define-XML", "SAP & Study Design"],
    relatedSlugs: [
      "sas-programming",
      "clinical-data-management",
      "data-science-and-ai-engineering",
    ],
  },
  {
    id: "full-stack",
    slug: "full-stack-software-development",
    number: "(06)",
    title: "Full-Stack Software Development",
    short: "Full-Stack",
    shortTitle: "Full-Stack",
    featured: false,
    category: "Software & Cloud Engineering",
    heroHeadlineTop: "Full-stack systems,",
    heroHeadlineMuted: "engineered for resilience.",
    description:
      "Next.js, React, TypeScript, Node.js, Python & scalable PostgreSQL API architectures.",
    summary:
      "End-to-end web application development across Next.js, React, TypeScript, Node.js, Python, and relational databases with strict API contracts and sub-second responsiveness.",
    heroAsset: SITE_ASSETS.fullstackStudio,
    heroCaption:
      "Modular Next.js storefronts, SaaS platforms & distributed API layers",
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
    deliverablesCaption:
      "Clean repositories, automated checks & deployment pipelines",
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
      primary: [
        "Next.js",
        "TypeScript",
        "React",
        "Node.js",
        "PostgreSQL",
        "Python",
      ],
      secondary: [
        "GraphQL",
        "Prisma",
        "Redis",
        "Docker",
        "Tailwind CSS",
        "Playwright",
        "REST",
      ],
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
    number: "(07)",
    title: "UI/UX & Product Design",
    short: "UI/UX Design",
    shortTitle: "UI/UX Design",
    featured: false,
    category: "Software & Cloud Engineering",
    heroHeadlineTop: "UI/UX & motion systems,",
    heroHeadlineMuted: "crafted for clarity.",
    description:
      "Design systems, Figma prototyping, GSAP & Framer Motion interactions, and WCAG-accessible interfaces.",
    summary:
      "Research-backed user experiences, design token libraries, Figma-to-code component systems, and fluid GSAP & Framer Motion interactions that make complex workflows effortless.",
    heroAsset: SITE_ASSETS.uiuxDesignSystems,
    heroCaption:
      "Semantic design tokens, kinetic typography & interactive motion architecture",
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
    deliverablesCaption:
      "Design tokens & production-ready interaction specs",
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
      primary: [
        "Figma",
        "Tailwind v4",
        "Framer Motion",
        "GSAP",
        "Shadcn UI",
        "CSS Tokens",
      ],
      secondary: [
        "Lenis",
        "WCAG AA",
        "Storybook",
        "SVG Motion",
        "Responsive Grid",
        "Prototyping",
      ],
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
    number: "(08)",
    title: "Data Science & AI Engineering",
    short: "Data & AI",
    shortTitle: "Data & AI",
    featured: false,
    category: "Software & Cloud Engineering",
    heroHeadlineTop: "Applied data science,",
    heroHeadlineMuted: "from pipelines to decisions.",
    description:
      "Predictive ML pipelines, ETL data engineering, Tableau/Power BI analytics & evaluated LLM workflows.",
    summary:
      "Production machine learning, analytics warehouses, predictive modeling, and domain-grounded LLM workflows built with measurable evaluation and governance.",
    heroAsset: SITE_ASSETS.heroAnalytics,
    heroCaption:
      "Statistical modeling, ETL data engineering & evaluated AI workflows",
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
    deliverablesCaption:
      "Governed pipelines, evaluated models & decision UIs",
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
      secondary: [
        "Airflow",
        "Snowflake",
        "BigQuery",
        "Scikit-learn",
        "Vector Search",
        "Telemetry",
      ],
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
    number: "(09)",
    title: "Mobile & Cross-Platform Apps",
    short: "Mobile Apps",
    shortTitle: "Mobile Apps",
    featured: false,
    category: "Software & Cloud Engineering",
    heroHeadlineTop: "Mobile products,",
    heroHeadlineMuted: "built for daily engagement.",
    description:
      "iOS, Android & React Native mobile apps with offline-first sync and biometric security.",
    summary:
      "Responsive iOS, Android, and cross-platform React Native applications featuring offline sync, biometric security, real-time notifications, and native-grade gestures.",
    heroAsset: SITE_ASSETS.heroDna,
    heroCaption:
      "Cross-platform mobile apps, offline-first sync & App Store releases",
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
    deliverablesCaption:
      "High-fps mobile apps engineered from design to store approval",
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
      primary: [
        "React Native",
        "TypeScript",
        "Expo",
        "iOS",
        "Android",
        "SQLite",
      ],
      secondary: [
        "Reanimated",
        "Push APNs",
        "FCM",
        "Fastlane",
        "TestFlight",
        "REST / GraphQL",
      ],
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
    number: "(10)",
    title: "Cloud Infrastructure & DevOps",
    short: "Cloud & DevOps",
    shortTitle: "Cloud & DevOps",
    featured: false,
    category: "Software & Cloud Engineering",
    heroHeadlineTop: "Cloud infrastructure,",
    heroHeadlineMuted: "automated by design.",
    description:
      "AWS, Azure & GCP Terraform IaC, Kubernetes orchestration, zero-downtime CI/CD & observability.",
    summary:
      "Infrastructure-as-code architectures, containerized deployments, zero-downtime CI/CD pipelines, FinOps cost optimization, and full-stack observability.",
    heroAsset: SITE_ASSETS.reelProtocolDesign,
    heroCaption:
      "Terraform IaC, Kubernetes orchestration & resilient deployment workflows",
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
    deliverablesCaption:
      "Predictable releases & observable cloud topologies",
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
      primary: [
        "AWS",
        "Azure",
        "GCP",
        "Docker",
        "Kubernetes",
        "Terraform",
      ],
      secondary: [
        "GitHub Actions",
        "Vercel",
        "OpenTelemetry",
        "Grafana",
        "IAM",
        "FinOps",
      ],
    },
    tags: ["AWS & Azure", "Terraform", "Kubernetes", "CI/CD"],
    relatedSlugs: [
      "full-stack-software-development",
      "qa-automation-and-security",
      "data-science-and-ai-engineering",
    ],
  },
  {
    id: "enterprise-clinical",
    slug: "enterprise-tech-and-clinical-systems",
    number: "(11)",
    title: "Enterprise Tech & BioClinPharm Solutions",
    short: "BioClinPharm Alliance",
    shortTitle: "BioClinPharm Alliance",
    featured: false,
    category: "Software & Cloud Engineering",
    heroHeadlineTop: "Enterprise & BioClinPharm,",
    heroHeadlineMuted: "technology meets domain depth.",
    description:
      "Regulated enterprise portals, audit-logged trial systems & joint solutions with partner BioClinPharm.",
    summary:
      "Custom enterprise portals, regulated workflow automation, and clinical data platforms engineered through BlackRock Tech's strategic partnership with BioClinPharm.",
    heroAsset: SITE_ASSETS.partnerLabPreview,
    heroCaption:
      "BlackRock Tech × BioClinPharm strategic engineering & regulated systems",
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
    deliverablesCaption:
      "Auditable enterprise software & joint BioClinPharm solutions",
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
      primary: [
        "Next.js",
        "Python",
        "PostgreSQL",
        "Audit Logs",
        "SSO / RBAC",
        "Analytics",
      ],
      secondary: [
        "BioClinPharm",
        "CDISC UI",
        "Document AI",
        "REST APIs",
        "HIPAA/GCP Aware",
        "SLAs",
      ],
    },
    tags: [
      "BioClinPharm Partner",
      "Enterprise Portals",
      "Workflows",
      "Governance",
    ],
    relatedSlugs: [
      "clinical-data-management",
      "sas-programming",
      "biostatistics",
    ],
  },
  {
    id: "qa-security",
    slug: "qa-automation-and-security",
    number: "(12)",
    title: "QA Automation & Security",
    short: "QA & Security",
    shortTitle: "QA & Security",
    featured: false,
    category: "Software & Cloud Engineering",
    heroHeadlineTop: "Automated QA & security,",
    heroHeadlineMuted: "verified on every commit.",
    description:
      "Playwright E2E test harnesses, API contract suites, WCAG accessibility & OWASP security audits.",
    summary:
      "End-to-end Playwright test harnesses, API contract suites, accessibility audits, and application security hardening so teams deploy with confidence.",
    heroAsset: SITE_ASSETS.servicesBiostatistics,
    heroCaption:
      "Continuous E2E testing, OWASP hardening & accessibility verification",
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
    deliverablesCaption:
      "Zero-flake test automation & verifiable security posture",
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
      primary: [
        "Playwright",
        "Vitest",
        "OWASP",
        "TypeScript",
        "CI Gates",
        "WCAG AA",
      ],
      secondary: [
        "k6 Load",
        "CSP Headers",
        "Snyk / Trivy",
        "axe-core",
        "Postman",
        "SOC2 Hygiene",
      ],
    },
    tags: ["Playwright E2E", "OWASP", "Accessibility", "CI Gates"],
    relatedSlugs: [
      "cloud-infrastructure-and-devops",
      "full-stack-software-development",
      "mobile-and-cross-platform-apps",
    ],
  },
];

export const FEATURED_SERVICES: ServiceDetailItem[] =
  SERVICES_DETAIL_DATA.filter((service) => service.featured);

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
