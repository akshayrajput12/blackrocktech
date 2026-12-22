export type NavMegaMenuKey = "services" | "insights" | "about";

export interface NavLinkItem {
  label: string;
  href: string;
  megaMenuKey?: NavMegaMenuKey;
}

export interface MegaMenuFeaturedItem {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  badge?: string;
  icon:
    | "microscope"
    | "database"
    | "clipboard"
    | "chart"
    | "layers"
    | "shield"
    | "file";
  asset: AssetItem;
}

export interface MegaMenuDirectoryItem {
  title: string;
  subtitle: string;
  href: string;
  icon:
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
    | "compass";
}

export interface MegaMenuDirectoryColumn {
  heading: string;
  items: MegaMenuDirectoryItem[];
}

export interface BrandConfig {
  name: string;
  tagline: string;
  collaborationBadge: string;
  copyright: string;
  contactEmail: string;
}

export interface FooterColumn {
  heading: string;
  links: NavLinkItem[];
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

export interface TestimonialItem {
  id: string;
  index: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  practice: string;
  outcome: string;
  tiltDeg: number;
}
