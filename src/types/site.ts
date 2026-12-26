export type NavMegaMenuKey = "services" | "insights" | "about";

export type NavIconKey =
  | "microscope"
  | "database"
  | "clipboard"
  | "chart"
  | "layers"
  | "shield"
  | "file"
  | "globe"
  | "sparkles"
  | "users"
  | "building"
  | "compass"
  | "briefcase"
  | "code";

export interface NavLinkItem {
  label: string;
  href: string;
  megaMenuKey?: NavMegaMenuKey;
  external?: boolean;
}

export interface PartnerInfo {
  name: string;
  url: string;
  visitLabel: string;
}

export interface Office {
  id: string;
  label: string;
  country: "USA" | "India";
  timezone: "EST" | "IST";
  isHQ: boolean;
  addressLines: string[];
  phone: string;
  email: string;
  mapQuery: string;
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  organization?: string;
  status: "confirmed" | "pending";
  photo?: AssetItem;
  bio?: string;
  linkedin?: string;
}

export interface ClientLogoItem {
  name: string;
  asset?: AssetItem;
  href?: string;
}

export interface ClientQuadrantItem {
  id: string;
  number: string;
  sector: string;
  summary: string;
  capabilities: string[];
  logos: ClientLogoItem[];
}

export interface MegaMenuFeaturedItem {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  badge?: string;
  icon: NavIconKey;
  asset: AssetItem;
}

export interface MegaMenuDirectoryItem {
  title: string;
  subtitle: string;
  href: string;
  icon: NavIconKey;
  external?: boolean;
}

export interface MegaMenuDirectoryColumn {
  heading: string;
  items: MegaMenuDirectoryItem[];
}

export interface BrandConfig {
  name: string;
  legalName: string;
  shortWordmark: string;
  tagline: string;
  collaborationBadge: string;
  copyright: string;
  contactEmail: string;
  websiteDomain: string;
  websiteHref: string;
  linkedinUrl: string;
}

export interface FooterColumn {
  heading: string;
  links: NavLinkItem[];
}

export interface FooterConfig {
  brand: string;
  name: string;
  logoHref: string;
  mark: string;
  timeZone: string;
  timeLabel: string;
  credit: string;
  newsletter: {
    label: string;
    placeholder: string;
  };
  status: {
    label: string;
    href: string;
  };
  chat: {
    label: string;
    href: string;
  };
  handle: {
    label: string;
    href: string;
  };
  servicesCta: NavLinkItem;
  companyCta: NavLinkItem;
}

export interface AssetItem {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface HeroPanelImage {
  type: "image";
  asset: AssetItem;
  bgTokenClass: string;
  eyebrow: string;
  caption: string;
}

export type HeroFocusThemeVariant = "lime" | "primary" | "surface" | "forest";

export interface HeroFocusSlide {
  badge: string;
  indicator: string;
  serviceCategory: string;
  title: string;
  description: string;
  tags: string[];
  step: string;
  theme: HeroFocusThemeVariant;
}

export interface HeroFocusPanel {
  type: "focus";
  slides: HeroFocusSlide[];
}

export type HeroPanelItem = HeroPanelImage | HeroFocusPanel;

export type HeroOrbitPanel = [
  number,
  number,
  number,
  number,
  "card" | "tile" | "glass" | "drk",
  string | [string, string, string, string?] | undefined
];

export interface StatItem {
  value: string;
  label: string;
}

export interface ValueChipItem {
  title: string;
  description: string;
}

export interface HorizontalReelItem {
  number: string;
  category: string;
  title: string;
  description: string;
  metrics: string;
  href: string;
  asset: AssetItem;
}

export interface CapabilityCardItem {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  defaultOpen?: boolean;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
  deliverables?: string[];
  staggered?: boolean;
  highlighted?: boolean;
}

export interface CareerRoleItem {
  title: string;
  meta: string;
}

export interface ContactDetailGroup {
  label: string;
  lines: string[];
  tabular?: boolean;
}
