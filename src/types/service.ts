import type { AssetItem } from "@/types/site";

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

export interface ServiceDetailItem {
  id: string;
  slug: string;
  number: string;
  title: string;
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
  tags: string[];
  relatedSlugs: string[];
}
