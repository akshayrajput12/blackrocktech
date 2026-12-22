import type { AssetItem } from "@/types/site";

export interface ContactPhoneLine {
  region: string;
  numbers: string;
}

export interface ContactOfficeItem {
  number: string;
  region: string;
  city: string;
  address: string;
  phone: string;
}

export interface ContactPageData {
  eyebrow: string;
  collaborationBadge: string;
  headlinePrimary: string;
  headlineSecondary: string;
  description: string;
  officeImage: AssetItem;
  directEmail: {
    eyebrow: string;
    email: string;
    description: string;
  };
  phoneLines: {
    eyebrow: string;
    lines: ContactPhoneLine[];
  };
  form: {
    eyebrow: string;
    heading: string;
    services: string[];
    footerNote: string;
    submitLabel: string;
  };
  offices: {
    eyebrow: string;
    heading: string;
    items: ContactOfficeItem[];
  };
  careersBanner: {
    eyebrow: string;
    heading: string;
    description: string;
    email: string;
  };
  finalCta: {
    collaboration: string;
    heading: string;
    buttonLabel: string;
  };
}
