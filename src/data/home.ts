import { SITE_ASSETS } from "@/data/assets";
import type {
  CapabilityCardItem,
  CareerRoleItem,
  ContactDetailGroup,
  HeroPanelItem,
  HorizontalReelItem,
  ProcessStepItem,
  StatItem,
  TestimonialItem,
  ValueChipItem,
} from "@/types/site";

export const HERO_DATA = {
  eyebrow: "• Full-Stack, UI/UX & Data Science",
  collaboration: "Now partnered with BioClinPharm",
  headlinePrimary: "Full-stack software,",
  headlineSecondary: "UI/UX & data science.",
  description:
    "BlackRock Tech designs and engineers scalable web platforms, bespoke UI/UX design systems, cloud infrastructure, and applied AI pipelines—now strategically partnered with BioClinPharm.",
  primaryCta: {
    label: "Explore services",
    href: "#services",
  },
  secondaryCta: {
    label: "Start an enquiry",
    href: "#contact",
  },
  panels: [
    {
      type: "image",
      asset: SITE_ASSETS.heroAnalytics,
      bgTokenClass: "bg-forest",
      eyebrow: "Data Science & AI",
      caption: "Predictive ML & Analytics",
    },
    {
      type: "focus",
      slides: [
        {
          badge: "• Focus",
          indicator: "Auto-rotating panels",
          serviceCategory: "01 • Full-Stack Engineering",
          title: "Full-Stack Web & Cloud Systems",
          description:
            "Production-grade TypeScript, Next.js, Python, and scalable API backends built for speed, reliability, and clean maintainability.",
          tags: ["Next.js & React", "APIs & Cloud"],
          step: "01 / 04",
          theme: "lime",
        },
        {
          badge: "• Focus",
          indicator: "Auto-rotating panels",
          serviceCategory: "02 • UI/UX & Product Design",
          title: "Bespoke UI/UX & Design Systems",
          description:
            "Human-centered user flows, token-driven component libraries, interactive motion craft, and accessible product interfaces.",
          tags: ["Design Systems", "Motion & UX"],
          step: "02 / 04",
          theme: "primary",
        },
        {
          badge: "• Focus",
          indicator: "Auto-rotating panels",
          serviceCategory: "03 • Data Science & AI",
          title: "Applied AI & Data Engineering",
          description:
            "Modern ETL pipelines, real-time telemetry dashboards, machine learning workflows, and clean data warehousing.",
          tags: ["Python & ML", "Data Pipelines"],
          step: "03 / 04",
          theme: "surface",
        },
        {
          badge: "• Focus",
          indicator: "Auto-rotating panels",
          serviceCategory: "04 • Strategic Partner",
          title: "Now Partnered with BioClinPharm",
          description:
            "Combining BlackRock Tech's full-stack software and UI/UX engineering with BioClinPharm's clinical research expertise.",
          tags: ["BioClinPharm", "Life Sciences Tech"],
          step: "04 / 04",
          theme: "forest",
        },
      ],
    },
    {
      type: "image",
      asset: SITE_ASSETS.techStudioTeam,
      bgTokenClass: "bg-surface-alt",
      eyebrow: "Product & Engineering",
      caption: "Full-Stack & UI/UX Studio",
    },
    {
      type: "image",
      asset: SITE_ASSETS.heroDna,
      bgTokenClass: "bg-forest",
      eyebrow: "Systems Architecture",
      caption: "AI Models & Cloud Telemetry",
    },
  ] satisfies HeroPanelItem[],
  stats: [
    { value: "7+", label: "Core Tech Practices" },
    { value: "Full-Stack", label: "Web, UI/UX & Cloud" },
    { value: "Global", label: "US & India Delivery Hubs" },
  ] satisfies StatItem[],
};

export const ABOUT_DATA = {
  eyebrow: "• About BlackRock Tech",
  headline: "Engineering modern software with precision design & data science.",
  leadParagraph:
    "BlackRock Tech is a software engineering, UI/UX design, and data science company building high-craft web platforms, intelligent analytics pipelines, and resilient cloud products for modern enterprises.",
  visionParagraph:
    "From token-driven design systems and full-stack Next.js applications to AI automation—now partnered with BioClinPharm to bring modern software engineering to healthcare and life sciences.",
  values: [
    {
      title: "Engineering Craft",
      description: "Clean modular architecture and strict type safety in every release",
    },
    {
      title: "Design Precision",
      description: "Accessible UI/UX systems that feel effortless across devices",
    },
    {
      title: "Data Intelligence",
      description: "Actionable analytics, machine learning, and reliable data flows",
    },
    {
      title: "Strategic Partnership",
      description: "Co-building domain platforms alongside partners like BioClinPharm",
    },
  ] satisfies ValueChipItem[],
  labBanner: SITE_ASSETS.techStudioTeam,
};

export const HORIZONTAL_REEL_DATA = {
  eyebrow: "• Engineering & Capabilities Reel",
  headline: "Inside our digital product stack.",
  items: [
    {
      number: "01",
      category: "Full-Stack Development",
      title: "TypeScript, Next.js & Scalable APIs",
      description:
        "Server-first web applications, microservices, PostgreSQL/distributed data models, and low-latency API architectures.",
      metrics: "Next.js • React • Node & Python",
      asset: SITE_ASSETS.fullstackStudio,
    },
    {
      number: "02",
      category: "UI/UX & Product Design",
      title: "Design Systems & Motion Craft",
      description:
        "Interactive prototypes, atomic Figma token libraries, GSAP/Framer Motion choreography, and WCAG-compliant interfaces.",
      metrics: "Figma • Design Tokens • UX",
      asset: SITE_ASSETS.uiuxDesignSystems,
    },
    {
      number: "03",
      category: "Data Science & AI",
      title: "ML Pipelines & Executive Telemetry",
      description:
        "Predictive analytics, LLM-assisted workflow automation, feature engineering, and interactive BI dashboards.",
      metrics: "Python • ML • Real-Time BI",
      asset: SITE_ASSETS.reelBiostatisticsWave,
    },
    {
      number: "04",
      category: "Cloud & DevOps",
      title: "Resilient Infrastructure & CI/CD",
      description:
        "Automated testing pipelines, containerized microservices, edge caching, observability, and security hardening.",
      metrics: "Cloud • Docker • Automated CI",
      asset: SITE_ASSETS.clinicalPipeline,
    },
    {
      number: "05",
      category: "BioClinPharm Partnership",
      title: "Digital Platforms for Life Sciences",
      description:
        "Partnered with BioClinPharm to modernize clinical trial portals, EDC analytics UX, and regulated research systems.",
      metrics: "BlackRock Tech × BioClinPharm",
      asset: SITE_ASSETS.partnerLabPreview,
    },
  ] satisfies HorizontalReelItem[],
};

export const WHY_CHOOSE_DATA = {
  eyebrow: "• Why choose BlackRock Tech",
  motionHint: "Scroll reveal: image scale & asymmetric grid",
  headline: "Why choose BlackRock Tech?",
  subtitle:
    "Uniting full-stack software, UI/UX design craft, and applied data science under one roof.",
  pipelineCard: {
    asset: SITE_ASSETS.uiuxDesignSystems,
    title: "Full-Stack Architecture & Design Systems",
    actionLabel: "View",
    href: "#services",
  },
  sideCards: [
    {
      title: "Full-Stack + UI/UX Under One Roof",
      description:
        "Zero handoff friction—product designers and senior full-stack engineers collaborate from wireframes to deployment.",
    },
    {
      title: "Production Quality & Security",
      description:
        "Automated test suites, strict TypeScript/code reviews, accessibility checks, and observable cloud releases.",
    },
  ] satisfies CapabilityCardItem[],
  bottomCards: [
    {
      title: "Global Delivery",
      description:
        "Coordinated product engineering across US and India hubs serving startups and enterprises.",
    },
    {
      title: "Applied Data & BioClinPharm Partner",
      description:
        "Deep analytical engineering paired with strategic life-sciences partnership through BioClinPharm.",
    },
  ] satisfies CapabilityCardItem[],
  expertiseChips: [
    "Full-Stack Development",
    "UI/UX & Product Design",
    "Next.js & TypeScript",
    "Python & FastAPI",
    "Data Science & AI",
    "Cloud & DevOps",
    "Mobile Engineering",
    "BioClinPharm Partner",
  ],
};

export const PROCESS_DATA = {
  eyebrow: "• Our process",
  headline: "Structured product engineering process.",
  steps: [
    {
      number: "01",
      title: "Discovery & Specs",
      description: "Product requirements, UX architecture, and technical scoping",
    },
    {
      number: "02",
      title: "UI/UX Prototyping",
      description: "Design tokens, component systems, and interactive user flows",
      staggered: true,
    },
    {
      number: "03",
      title: "Full-Stack & AI Build",
      description: "Clean frontend, APIs, databases, and data science models",
    },
    {
      number: "04",
      title: "QA & Hardening",
      description: "Automated testing, accessibility audits, and load verification",
      staggered: true,
    },
    {
      number: "05",
      title: "Launch & Scale",
      description: "Zero-downtime cloud deployment, telemetry, and iteration",
      highlighted: true,
    },
  ] satisfies ProcessStepItem[],
};

export const PARTNER_BIOCLINPHARM_DATA = {
  eyebrow: "• Strategic Partnership",
  badge: "Now Partnered with BioClinPharm",
  headline: "Now partnered with BioClinPharm for regulated digital & clinical innovation.",
  summary:
    "BlackRock Tech partners with BioClinPharm to fuse modern full-stack engineering, intuitive UI/UX design, and scalable data pipelines with specialized clinical trial operations, biostatistics, and regulatory expertise.",
  openCardCta: "Explore BioClinPharm Partnership",
  visitServicesCta: "See Joint Capabilities",
  image: SITE_ASSETS.partnerLabPreview,
  highlights: [
    {
      label: "Digital Clinical Portals",
      detail: "Modern React/Next.js investigator and sponsor dashboards with real-time study visibility.",
    },
    {
      label: "Data Science × Biostatistics",
      detail: "Automated data pipelines connecting EDC capture with SAS, R, and CDISC workflows.",
    },
    {
      label: "Shared Global Footprint",
      detail: "Coordinated engineering and clinical teams spanning US and India delivery hubs.",
    },
  ],
  modal: {
    badge: "Official Strategic Partner",
    title: "BlackRock Tech × BioClinPharm",
    subtitle:
      "Uniting full-stack software craft, UI/UX design systems, and applied data science with end-to-end Clinical Research Organization (CRO) expertise.",
    blackrockPillars: [
      "Full-Stack Web & Cloud Engineering",
      "Bespoke UI/UX & Design Systems",
      "Applied AI, Data Pipelines & Telemetry",
    ],
    bioclinpharmPillars: [
      "Clinical Research & Trial Management",
      "Biostatistics, SAS/R & CDISC Consulting",
      "Regulatory Affairs & Medical Writing",
    ],
    footerNote: "Explore joint software + clinical data solutions across US & India hubs.",
    primaryAction: "Start a joint enquiry",
    secondaryAction: "Explore services",
  },
};

export const TESTIMONIALS_DATA = {
  eyebrow: "• Client & Partner Voices",
  headline: "Trusted by product, engineering & clinical leaders.",
  subtitle:
    "How teams across enterprise SaaS, applied AI, and BioClinPharm ship with BlackRock Tech.",
  items: [
    {
      id: "enterprise-fullstack",
      index: "01",
      quote:
        "BlackRock Tech rebuilt our multi-tenant analytics platform from the ground up in Next.js and TypeScript—cutting page transitions under 120ms while keeping zero technical debt.",
      author: "Arjun Mehta",
      role: "VP of Engineering",
      organization: "FinPulse Cloud",
      practice: "Full-Stack Software",
      outcome: "3.4x faster release velocity",
      tiltDeg: -1.6,
    },
    {
      id: "design-systems",
      index: "02",
      quote:
        "Their UI/UX team bridged Figma design tokens directly into our production React primitives. Our product squads now ship new workflows in days instead of sprints.",
      author: "Elena Rostova",
      role: "Head of Product Design",
      organization: "Verve Health Systems",
      practice: "UI/UX & Design Systems",
      outcome: "100% WCAG AA token parity",
      tiltDeg: 1.2,
    },
    {
      id: "data-ai",
      index: "03",
      quote:
        "Instead of fragile notebooks, BlackRock Tech delivered governed Python ETL pipelines, automated model evaluations, and an executive telemetry portal our leadership opens daily.",
      author: "Dr. Siddharth Rao",
      role: "Director of Data Science",
      organization: "NexaQuant Labs",
      practice: "Data Science & AI",
      outcome: "99.94% pipeline reliability",
      tiltDeg: -1.1,
    },
    {
      id: "bioclinpharm-alliance",
      index: "04",
      quote:
        "Partnering with BlackRock Tech transformed how our clinical operations and biostatistics teams visualize EDC milestones, CDISC datasets, and sponsor portals.",
      author: "Dr. Kavita Nair",
      role: "Clinical Operations Lead",
      organization: "BioClinPharm Alliance",
      practice: "BioClinPharm × BRT",
      outcome: "42% faster study reporting",
      tiltDeg: 1.5,
    },
  ] satisfies TestimonialItem[],
};

export const CAREER_DATA = {
  eyebrow: "• Career",
  headline: "Build with us.",
  description:
    "Join a multidisciplinary team of full-stack developers, UI/UX designers, data scientists, and cloud engineers shipping flagship digital products.",
  roles: [
    {
      title: "Senior Full-Stack Engineer (Next.js / Python)",
      meta: "Full-time, Bangalore / Remote",
    },
    {
      title: "UI/UX & Design Systems Lead",
      meta: "Full-time, Hyderabad / Hybrid",
    },
    {
      title: "Data Scientist & ML Engineer",
      meta: "Full-time, Remote / US & India",
    },
    {
      title: "Cloud & DevOps Infrastructure Engineer",
      meta: "Full-time, USA / India",
    },
  ] satisfies CareerRoleItem[],
  benefits: [
    "Engineering Autonomy",
    "Design-Led Culture",
    "Flexible Hybrid Work",
    "Learning & Certifications",
    "Cross-Domain Growth",
  ],
  ctaLabel: "Explore open roles",
  ctaHref: "/career",
  emailDisplay: "hr@bioclinpharm.com",
  studioImage: SITE_ASSETS.techStudioTeam,
};

export const CONTACT_DATA = {
  eyebrow: "• Contact",
  headline: "Let's build together.",
  description:
    "Reach out to BlackRock Tech to discuss full-stack development, UI/UX design systems, data science pipelines, or joint BioClinPharm solutions.",
  details: [
    {
      label: "Email",
      lines: ["hr@bioclinpharm.com"],
    },
    {
      label: "Phone",
      lines: ["+91-9182665924 / +91-9390281309", "USA +1 (484) 630-1569"],
      tabular: true,
    },
    {
      label: "Registered Office",
      lines: [
        "#11, Bhannergerghatta road, Bangalore, Karnataka, India Pincode-560076",
      ],
    },
    {
      label: "Hyderabad",
      lines: [
        "Flat - 14, Block-B, Maheshwari Towers, Prem Nagar Rd, Shyam Rao Nagar, Banjara Hills, Hyderabad, Telangana 500034",
      ],
    },
    {
      label: "USA Offices",
      lines: [
        "332 Sugartown Road, Devon, Pennsylvania, 19333",
        "Riddle Road, Cincinnati, Ohio, 45220",
      ],
    },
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
      "Share your web app, UI/UX design, data science, or engineering requirements",
    collaborationNote: "BlackRock Tech · Partnered with BioClinPharm",
    submitLabel: "Send message",
  },
};

export const FINAL_CTA_DATA = {
  eyebrow: "BlackRock Tech · Now partnered with BioClinPharm",
  headline: "Ready to build your next digital product?",
  ctaLabel: "Start an enquiry",
  ctaHref: "#contact",
};
