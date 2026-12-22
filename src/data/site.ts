import { SITE_ASSETS } from "@/data/assets";
import type {
  BrandConfig,
  FooterColumn,
  MegaMenuDirectoryColumn,
  MegaMenuFeaturedItem,
  NavLinkItem,
  NavMegaMenuKey,
} from "@/types/site";

export const BRAND_CONFIG: BrandConfig = {
  name: "BLACKROCK TECH",
  tagline: "Cloud, DevOps, Data & App Engineering",
  collaborationBadge: "US IT Consulting · Partnered with BioClinPharm",
  copyright: "© 2026 BLACKROCK TECH LLC. All rights reserved.",
  contactEmail: "hr@bioclinpharm.com",
};

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", megaMenuKey: "services" },
  { label: "Insights", href: "/blog", megaMenuKey: "insights" },
  { label: "About", href: "/about", megaMenuKey: "about" },
  { label: "Contact", href: "/contact" },
];

export const HEADER_SECONDARY_LINK: NavLinkItem = {
  label: "Careers",
  href: "/career",
};

export const HEADER_CTA = {
  label: "Start an enquiry",
  href: "/contact",
} as const;

export const NAV_MEGA_MENU_SERVICES: MegaMenuFeaturedItem[] = [
  {
    id: "full-stack",
    title: "Full-Stack Software Development",
    subtitle: "Next.js, TypeScript, Python & scalable API architectures.",
    href: "/services/full-stack-software-development",
    badge: "Core",
    icon: "layers",
    asset: SITE_ASSETS.fullstackStudio,
  },
  {
    id: "ui-ux-design",
    title: "UI/UX & Product Design",
    subtitle: "Design systems, Figma prototyping, motion & accessible interfaces.",
    href: "/services/ui-ux-product-design",
    icon: "file",
    asset: SITE_ASSETS.uiuxDesignSystems,
  },
  {
    id: "data-science-ai",
    title: "Data Science & AI Engineering",
    subtitle: "Predictive ML pipelines, analytics platforms & AI workflows.",
    href: "/services/data-science-and-ai-engineering",
    icon: "chart",
    asset: SITE_ASSETS.reelBiostatisticsWave,
  },
  {
    id: "mobile-apps",
    title: "Mobile & Cross-Platform Apps",
    subtitle: "High-craft iOS, Android & progressive web experiences.",
    href: "/services/mobile-and-cross-platform-apps",
    icon: "clipboard",
    asset: SITE_ASSETS.reelProtocolDesign,
  },
  {
    id: "cloud-devops",
    title: "Cloud Infrastructure & DevOps",
    subtitle: "Zero-downtime CI/CD, containers, observability & cloud scale.",
    href: "/services/cloud-infrastructure-and-devops",
    icon: "database",
    asset: SITE_ASSETS.clinicalPipeline,
  },
  {
    id: "enterprise-clinical",
    title: "Enterprise Tech & BioClinPharm Solutions",
    subtitle: "Regulated data platforms built with partner BioClinPharm.",
    href: "/services/enterprise-tech-and-clinical-systems",
    icon: "microscope",
    asset: SITE_ASSETS.reelCdiscMatrix,
  },
  {
    id: "qa-security",
    title: "QA Automation & Security",
    subtitle: "End-to-end automated testing, audits & performance rigor.",
    href: "/services/qa-automation-and-security",
    icon: "shield",
    asset: SITE_ASSETS.servicesBiostatistics,
  },
];

export const NAV_MEGA_MENU_DIRECTORY: Record<
  Exclude<NavMegaMenuKey, "services">,
  MegaMenuDirectoryColumn[]
> = {
  insights: [
    {
      heading: "Featured engineering insights",
      items: [
        {
          title: "All Engineering & Design Insights",
          subtitle: "Articles across Full-Stack, UI/UX, AI, and Cloud systems.",
          href: "/blog",
          icon: "sparkles",
        },
        {
          title: "Composable Full-Stack Next.js Architecture",
          subtitle: "Building fast server-first platforms with strict TypeScript.",
          href: "/blog/composable-full-stack-nextjs-architecture",
          icon: "layers",
        },
        {
          title: "Token-Driven UI/UX Design Systems",
          subtitle: "Bridging Figma design tokens with accessible React components.",
          href: "/blog/token-driven-ui-ux-design-systems",
          icon: "file",
        },
      ],
    },
    {
      heading: "Data, cloud & partnerships",
      items: [
        {
          title: "Production Data Science & AI Pipelines",
          subtitle: "Reliable feature stores, ML evaluation, and real-time telemetry.",
          href: "/blog/production-data-science-and-ai-pipelines",
          icon: "chart",
        },
        {
          title: "Zero-Downtime Cloud & DevOps Automation",
          subtitle: "Automated CI/CD gates, telemetry, and resilient deployments.",
          href: "/blog/zero-downtime-cloud-and-devops-automation",
          icon: "database",
        },
        {
          title: "BlackRock Tech × BioClinPharm Partnership",
          subtitle: "Bringing full-stack and AI rigor to clinical research platforms.",
          href: "/blog/bioclinpharm-technology-partnership",
          icon: "microscope",
        },
      ],
    },
  ],
  about: [
    {
      heading: "BlackRock Tech",
      items: [
        {
          title: "About Us & Capabilities",
          subtitle: "Software engineering, UI/UX craft, and applied data science.",
          href: "/about",
          icon: "sparkles",
        },
        {
          title: "Practice Leaders & Disciplines",
          subtitle: "Eight specialized engineering, design, and AI teams.",
          href: "/about#leaders",
          icon: "clipboard",
        },
        {
          title: "Careers & Open Roles",
          subtitle: "Join full-stack engineers, UI/UX designers, and AI builders.",
          href: "/career",
          icon: "users",
        },
      ],
    },
    {
      heading: "Partnerships & hubs",
      items: [
        {
          title: "Now Partnered with BioClinPharm",
          subtitle: "Strategic software & data partnership for life sciences.",
          href: "/#partnership",
          icon: "compass",
        },
        {
          title: "Global Hubs & Contact",
          subtitle: "US & India offices across Bangalore, Hyderabad, Devon & Cincinnati.",
          href: "/contact#offices",
          icon: "building",
        },
        {
          title: "Start a Project Enquiry",
          subtitle: "Connect with our engineering and design leads.",
          href: "/contact",
          icon: "globe",
        },
      ],
    },
  ],
};

export const FOOTER_BRIEF_CHIPS: string[] = [
  "Full-Stack Dev",
  "UI/UX Design",
  "Data Science & AI",
  "Mobile Apps",
  "Cloud & DevOps",
  "QA Automation",
  "BioClinPharm Partner",
];

export const FOOTER_COLUMNS: {
  services: FooterColumn;
  company: FooterColumn;
  contact: {
    heading: string;
    items: Array<{ text: string; tabular?: boolean }>;
  };
} = {
  services: {
    heading: "Services",
    links: [
      { label: "All Services", href: "/services" },
      { label: "Full-Stack Software Development", href: "/services/full-stack-software-development" },
      { label: "UI/UX & Product Design", href: "/services/ui-ux-product-design" },
      { label: "Data Science & AI Engineering", href: "/services/data-science-and-ai-engineering" },
      { label: "Mobile & Cross-Platform Apps", href: "/services/mobile-and-cross-platform-apps" },
      { label: "Cloud Infrastructure & DevOps", href: "/services/cloud-infrastructure-and-devops" },
      { label: "Enterprise & Clinical Tech", href: "/services/enterprise-tech-and-clinical-systems" },
      { label: "QA Automation & Security", href: "/services/qa-automation-and-security" },
    ],
  },
  company: {
    heading: "Company",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Blog & Insights", href: "/blog" },
      { label: "Career", href: "/career" },
      { label: "BioClinPharm Partner", href: "/#partnership" },
      { label: "Contact", href: "/contact" },
    ],
  },
  contact: {
    heading: "Contact",
    items: [
      { text: "hr@bioclinpharm.com" },
      { text: "USA +1 (479) 696-1171", tabular: true },
      { text: "+91-9182665924 / +91-9390281309", tabular: true },
      {
        text: "1690 Sumneytown Pike, Ste 250 PMB 2563, Lansdale, PA 19446-4882",
      },
      {
        text: "#11, Bhannergerghatta road, Bangalore, Karnataka, India Pincode-560076",
      },
    ],
  },
};
