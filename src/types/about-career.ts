import type { AssetItem, Leader } from "@/types/site";

export interface AboutPortraitPanel {
  number: string;
  title: string;
  tag: string;
  staggered?: boolean;
  asset: AssetItem;
}

export interface CollaborationPartnerCard {
  number: string;
  roleLabel: string;
  statusPill: string;
  name: string;
  description: string;
  footerLeft: string;
  footerRight: string;
  externalLink?: {
    label: string;
    href: string;
  };
  variant: "surfaceAlt" | "forest";
}

export interface AboutValueItem {
  number: string;
  title: string;
  description: string;
  highlighted?: boolean;
}

export interface AboutCapabilityItem {
  number: string;
  tag: string;
  title: string;
  description: string;
  variant?: "surfaceAlt" | "lime";
}

export type AboutLeaderItem = Leader;

export interface AboutTeamDisciplineItem {
  number: string;
  badge: string;
  title: string;
  focus: string;
}

export interface AboutProcessStepItem {
  number: string;
  title: string;
  description: string;
}

export type CareerDepartment =
  | "All"
  | "Staffing & Consulting"
  | "Clinical & Biometrics"
  | "Full-Stack Engineering"
  | "UI/UX & Product Design"
  | "Data Science & AI"
  | "Cloud & DevOps"
  | "QA & Security";

export interface CareerValueCardItem {
  number: string;
  icon: "verified" | "shield" | "biotech" | "handshake";
  title: string;
  description: string;
  variant: "surfaceAlt" | "forest";
}

export interface CareerPillarItem {
  eyebrow: string;
  title: string;
  description: string;
}

export interface CareerLifePanel {
  number: string;
  caption: string;
  staggered?: boolean;
  asset: AssetItem;
}

export interface CareerOpeningItem {
  id: string;
  title: string;
  statusTag: string;
  department: Exclude<CareerDepartment, "All">;
  practiceLabel: string;
  location: string;
  schedule: string;
  roleSelectValue: string;
}

export interface CareerProcessStepItem {
  number: string;
  title: string;
  description: string;
}
