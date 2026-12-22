import type { AssetItem } from "@/types/site";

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

export interface AboutLeaderItem {
  role: string;
  nameStatus: string;
  bio: string;
}

export interface AboutTeamDisciplineItem {
  number: string;
  badge: string;
  title: string;
  nameStatus: string;
}

export interface AboutProcessStepItem {
  number: string;
  title: string;
  description: string;
}

export interface OfficeRowItem {
  timezone: "IST" | "EST";
  city: string;
  address: string;
  phone: string;
}

export type CareerDepartment =
  | "All"
  | "Full-Stack Engineering"
  | "UI/UX & Product Design"
  | "Data Science & AI"
  | "Mobile Engineering"
  | "Cloud & DevOps"
  | "Enterprise Systems"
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
