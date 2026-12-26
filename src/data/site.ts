import { SITE_ASSETS } from "@/data/assets";
import { SERVICES_DETAIL_DATA, FEATURED_SERVICES } from "@/data/services";
import type { NavIconKey } from "@/types/site";
import type {
  BrandConfig,
  FooterColumn,
  FooterConfig,
  Leader,
  MegaMenuDirectoryColumn,
  MegaMenuFeaturedItem,
  NavLinkItem,
  NavMegaMenuKey,
  Office,
  PartnerInfo,
} from "@/types/site";

export const PARTNER: PartnerInfo = {
  name: "BioClinPharm",
  url: "https://www.bioclinpharm.com/",
  visitLabel: "Visit BioClinPharm ↗",
};

// Alias for callers expecting lowercase `partner`
export const partner = PARTNER;

export const BRAND_CONFIG: BrandConfig = {
  name: "BLACKROCK TECH",
  legalName: "BlackRock Tech LLC",
  shortWordmark: "blackrock.",
  tagline: "Staffing, Consulting, Clinical Biometrics & Cloud Engineering",
  collaborationBadge: "US Consulting & Engineering · Partnered with BioClinPharm",
  copyright: "© 2026 BLACKROCK TECH LLC. All rights reserved.",
  contactEmail: "hr@bioclinpharm.com",
  websiteDomain: "theblackrocktechnology.com",
  websiteHref: "/",
  linkedinUrl: "https://www.linkedin.com/company/blackrock-technologies-llc/",
};

export const SITE_METADATA = {
  title:
    "BlackRock Tech — Staffing, Consulting & Managed Services, CDM, SAS, Biostatistics & Cloud Engineering",
  description:
    "BlackRock Tech delivers Clinical & IT Staffing, FSP Consulting / Managed Services, Clinical Data Management (CDM), SAS Programming, and Biostatistics (CDISC SDTM/ADaM, TLFs, Define-XML)—plus full-stack, cloud & AI engineering with BioClinPharm.",
};

/**
 * FLAG: Confirm with client which offices and phone numbers belong to BlackRock Tech
 * vs BioClinPharm before publishing (prior drafts mixed Lansdale, Devon, Cincinnati,
 * Bengaluru, Hyderabad, and both +1 (479) 696-1171 and +1 (484) 630-1569).
 */
export const OFFICES: Office[] = [
  {
    id: "lansdale-pa",
    label: "Lansdale, PA",
    country: "USA",
    timezone: "EST",
    isHQ: true,
    addressLines: [
      "1690 Sumneytown Pike, Ste 250 PMB 2563",
      "Lansdale, PA 19446-4882",
    ],
    phone: "+1 (479) 696-1171",
    email: BRAND_CONFIG.contactEmail,
    mapQuery: "1690 Sumneytown Pike, Ste 250, Lansdale, PA 19446-4882",
  },
  {
    id: "devon-pa",
    label: "Devon, PA",
    country: "USA",
    timezone: "EST",
    isHQ: false,
    addressLines: ["332 Sugartown Road", "Devon, PA 19333"],
    phone: "+1 (479) 696-1171",
    email: BRAND_CONFIG.contactEmail,
    mapQuery: "332 Sugartown Road, Devon, PA 19333",
  },
  {
    id: "cincinnati-oh",
    label: "Cincinnati, OH",
    country: "USA",
    timezone: "EST",
    isHQ: false,
    addressLines: ["Riddle Road", "Cincinnati, OH 45220"],
    phone: "+1 (479) 696-1171",
    email: BRAND_CONFIG.contactEmail,
    mapQuery: "Riddle Road, Cincinnati, OH 45220",
  },
  {
    id: "bengaluru-in",
    label: "Bengaluru, India",
    country: "India",
    timezone: "IST",
    isHQ: false,
    addressLines: [
      "#11, Bannerghatta Road",
      "Bengaluru, Karnataka 560076, India",
    ],
    phone: "+91-9182665924",
    email: BRAND_CONFIG.contactEmail,
    mapQuery: "11 Bannerghatta Road, Bengaluru, Karnataka 560076, India",
  },
  {
    id: "hyderabad-in",
    label: "Hyderabad, India",
    country: "India",
    timezone: "IST",
    isHQ: false,
    addressLines: [
      "Flat 14, Block-B, Maheshwari Towers",
      "Prem Nagar Rd, Banjara Hills, Hyderabad, Telangana",
    ],
    phone: "+91-9390281309",
    email: BRAND_CONFIG.contactEmail,
    mapQuery:
      "Maheshwari Towers, Prem Nagar Rd, Banjara Hills, Hyderabad, Telangana",
  },
];

export const HQ_OFFICE: Office =
  OFFICES.find((office) => office.isHQ) ?? OFFICES[0];

export function getOfficeAddressString(office: Office): string {
  return office.addressLines.join(", ");
}

export function getOfficeMapEmbedUrl(office: Office): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&output=embed`;
}

export function getOfficeDirectionsUrl(office: Office): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(getOfficeAddressString(office))}`;
}

export function getPhoneTelHref(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}

export function getRegionPhoneSummary(): { usa: string; india: string } {
  const usaNumbers = Array.from(
    new Set(OFFICES.filter((o) => o.country === "USA").map((o) => o.phone))
  );
  const indiaNumbers = Array.from(
    new Set(OFFICES.filter((o) => o.country === "India").map((o) => o.phone))
  );
  return {
    usa: usaNumbers.join(" / "),
    india: indiaNumbers.join(" / "),
  };
}

export const LEADERS: Leader[] = [
  {
    id: "sumanth",
    name: "Sumanth",
    role: "Founder & CEO",
    organization: "BlackRock Tech",
    status: "confirmed",
    photo: SITE_ASSETS.leaderSumanthPlaceholder,
  },
  {
    id: "murali",
    name: "Murali",
    role: "Founder, BioClinPharm · Strategic Partner Head",
    organization: PARTNER.name,
    status: "confirmed",
    photo: SITE_ASSETS.leaderMuraliPlaceholder,
  },
  {
    id: "leader-3",
    name: "",
    role: "Leadership — Pending Confirmation",
    status: "pending",
  },
];

export const CONFIRMED_LEADERS: Leader[] = LEADERS.filter(
  (leader) => leader.status === "confirmed"
);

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

const SERVICE_NAV_ICONS: Record<string, NavIconKey> = {
  staffing: "users",
  "consulting-managed-services": "briefcase",
  "clinical-data-management": "database",
  "sas-programming": "code",
  biostatistics: "chart",
  "full-stack": "layers",
  "ui-ux-design": "file",
  "data-science-ai": "chart",
  "mobile-apps": "clipboard",
  "cloud-devops": "database",
  "enterprise-clinical": "microscope",
  "qa-security": "shield",
};

export const NAV_MEGA_MENU_SERVICES: MegaMenuFeaturedItem[] =
  SERVICES_DETAIL_DATA.map((service) => ({
    id: service.id,
    title: service.title,
    subtitle: service.description,
    href: `/services/${service.slug}`,
    badge: service.featured ? "Core" : undefined,
    icon: SERVICE_NAV_ICONS[service.id] ?? "layers",
    asset: service.heroAsset,
  }));

export const NAV_MEGA_MENU_DIRECTORY: Record<
  Exclude<NavMegaMenuKey, "services">,
  MegaMenuDirectoryColumn[]
> = {
  insights: [
    {
      heading: "Featured engineering insights",
      items: [
        {
          title: "All Engineering & Clinical Insights",
          subtitle:
            "Articles across Biometrics, Full-Stack, UI/UX, AI, and Cloud systems.",
          href: "/blog",
          icon: "sparkles",
        },
        {
          title: "Composable Full-Stack Next.js Architecture",
          subtitle:
            "Building fast server-first platforms with strict TypeScript.",
          href: "/blog/composable-full-stack-nextjs-architecture",
          icon: "layers",
        },
        {
          title: "Token-Driven UI/UX Design Systems",
          subtitle:
            "Bridging Figma design tokens with accessible React components.",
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
          subtitle:
            "Reliable feature stores, ML evaluation, and real-time telemetry.",
          href: "/blog/production-data-science-and-ai-pipelines",
          icon: "chart",
        },
        {
          title: "Zero-Downtime Cloud & DevOps Automation",
          subtitle:
            "Automated CI/CD gates, telemetry, and resilient deployments.",
          href: "/blog/zero-downtime-cloud-and-devops-automation",
          icon: "database",
        },
        {
          title: `BlackRock Tech × ${PARTNER.name} Partnership`,
          subtitle:
            "Bringing clinical biometrics, staffing, and AI rigor to research platforms.",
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
          subtitle:
            "Staffing, FSP consulting, CDM, SAS, biostatistics & software engineering.",
          href: "/about",
          icon: "sparkles",
        },
        {
          title: "Leadership",
          subtitle: "Meet confirmed leadership guiding global delivery.",
          href: "/about#leadership",
          icon: "clipboard",
        },
        {
          title: "Careers & Open Roles",
          subtitle:
            "Join clinical biometrics specialists, full-stack engineers & cloud architects.",
          href: "/career",
          icon: "users",
        },
      ],
    },
    {
      heading: "Partnerships & hubs",
      items: [
        {
          title: `Now Partnered with ${PARTNER.name}`,
          subtitle:
            "Strategic software, biometrics & clinical research alliance.",
          href: "/#partnership",
          icon: "compass",
        },
        {
          title: PARTNER.visitLabel,
          subtitle: `Explore ${PARTNER.name}'s official clinical research website.`,
          href: PARTNER.url,
          icon: "globe",
          external: true,
        },
        {
          title: "Global Offices & Maps",
          subtitle:
            "USA (Lansdale, Devon, Cincinnati) & India (Bengaluru, Hyderabad).",
          href: "/contact#offices",
          icon: "building",
        },
      ],
    },
  ],
};

export const FOOTER_CONFIG: FooterConfig = {
  brand: BRAND_CONFIG.shortWordmark,
  name: BRAND_CONFIG.legalName,
  logoHref: "/",
  mark: "PA · EST 2024",
  timeZone: "America/New_York",
  timeLabel: "EST",
  credit: `${HQ_OFFICE.label} · US & India`,
  newsletter: {
    label: "clinical biometrics, cloud & product notes",
    placeholder: "you@company.com",
  },
  status: {
    label: "accepting staffing, FSP & engineering briefs",
    href: "/contact",
  },
  chat: {
    label: "let's talk",
    href: "/contact",
  },
  handle: {
    label: BRAND_CONFIG.websiteDomain,
    href: BRAND_CONFIG.websiteHref,
  },
  servicesCta: {
    label: "All 12 services",
    href: "/services",
  },
  companyCta: {
    label: "Let's talk",
    href: "/contact",
  },
};

export const FOOTER_SOCIALS: Array<{
  icon: "linkedin" | "globe" | "mail";
  label: string;
  href: string;
}> = [
  {
    icon: "linkedin",
    label: "LinkedIn",
    href: BRAND_CONFIG.linkedinUrl,
  },
  {
    icon: "globe",
    label: "Website",
    href: BRAND_CONFIG.websiteHref,
  },
  {
    icon: "mail",
    label: "Contact",
    href: "/contact",
  },
];

export const FOOTER_SIDE_LINKS: Array<{
  icon: "globe" | "doc";
  label: string;
  href: string;
}> = [
  {
    icon: "globe",
    label: HQ_OFFICE.label,
    href: "/contact#offices",
  },
  {
    icon: "doc",
    label: HQ_OFFICE.phone,
    href: getPhoneTelHref(HQ_OFFICE.phone),
  },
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
    heading: "services",
    links: FEATURED_SERVICES.map((service) => ({
      label: service.short,
      href: `/services/${service.slug}`,
    })),
  },
  company: {
    heading: "company",
    links: [
      { label: "About", href: "/about" },
      { label: "Leadership", href: "/about#leadership" },
      { label: "Blog & Insights", href: "/blog" },
      { label: "Careers", href: "/career" },
      { label: PARTNER.visitLabel, href: PARTNER.url, external: true },
    ],
  },
  contact: {
    heading: "contact",
    items: [
      { text: BRAND_CONFIG.contactEmail },
      ...OFFICES.map((office) => ({
        text: `${office.label}: ${office.phone} · ${getOfficeAddressString(office)}`,
        tabular: true,
      })),
    ],
  },
};
