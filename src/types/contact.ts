import type { AssetItem, Office } from "@/types/site";

export interface ContactPhoneLine {
  region: string;
  numbers: string;
}

export interface ContactFormFieldConfig {
  key: "name" | "email" | "phone" | "company";
  label: string;
  type: string;
  placeholder: string;
  required?: boolean;
  extraClass?: string;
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
    fields: ContactFormFieldConfig[];
    serviceLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    services: string[];
    footerNote: string;
    submitLabel: string;
  };
  offices: {
    eyebrow: string;
    heading: string;
    description: string;
    items: Office[];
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
