import type { AssetItem } from "@/types/site";

export type ServiceCategory =
  | "Talent & Consulting"
  | "Clinical & Biometrics"
  | "Software & Cloud Engineering";

export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  tags: string[];
  featured: boolean;
  category: ServiceCategory;
}

export interface ServiceDeliverableItem {
  number: string;
  icon: "dataset" | "analytics" | "code" | "factCheck" | "schema" | "package";
  title: string;
  description: string;
  highlighted?: boolean;
}

export interface ServiceProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ServiceOverviewColumn {
  heading: string;
  body: string;
}

export interface ServiceDetailItem extends Service {
  id: string;
  number: string;
  shortTitle: string;
  heroHeadlineTop: string;
  heroHeadlineMuted: string;
  summary: string;
  heroAsset: AssetItem;
  heroCaption: string;
  architectureEyebrow: string;
  architectureSummary: string;
  ctaLabel: string;
  overviewStatement: string;
  overviewColumns: [ServiceOverviewColumn, ServiceOverviewColumn];
  includedTitle: string;
  includedDescription: string;
  includedItems: string[];
  deliverablesHeading: string;
  deliverablesCaption: string;
  deliverables: ServiceDeliverableItem[];
  tools: {
    primary: string[];
    secondary: string[];
  };
  relatedSlugs: string[];
}
