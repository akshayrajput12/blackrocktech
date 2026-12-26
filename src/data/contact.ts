import { SITE_ASSETS } from "@/data/assets";
import { SERVICE_TITLES } from "@/data/services";
import {
  BRAND_CONFIG,
  OFFICES,
  PARTNER,
  getRegionPhoneSummary,
} from "@/data/site";
import type { ContactPageData } from "@/types/contact";

const PHONE_SUMMARY = getRegionPhoneSummary();

export const CONTACT_PAGE_DATA: ContactPageData = {
  eyebrow: "• Contact",
  collaborationBadge: `Now partnered with ${PARTNER.name}`,
  headlinePrimary: "Let's start a conversation.",
  headlineSecondary: "Staffing, Biometrics & Cloud.",
  description:
    `Reach out to BlackRock Tech for Clinical & IT Staffing, FSP Consulting / Managed Services, CDM, SAS Programming, Biostatistics, or Cloud & Software Engineering—partnered with ${PARTNER.name}.`,
  officeImage: SITE_ASSETS.contactOfficeRoom,
  directEmail: {
    eyebrow: "• Direct email",
    email: BRAND_CONFIG.contactEmail,
    description:
      `For staffing requests, FSP managed pods, CDM/SAS/Biostatistics studies, software builds, and ${PARTNER.name} joint solutions.`,
  },
  phoneLines: {
    eyebrow: "• Phone lines",
    lines: [
      {
        region: "USA",
        numbers: PHONE_SUMMARY.usa,
      },
      {
        region: "India",
        numbers: PHONE_SUMMARY.india,
      },
    ],
  },
  form: {
    eyebrow: "• Project enquiry",
    heading: "Tell us about your program or hiring need.",
    fields: [
      {
        key: "name",
        label: "Name",
        type: "text",
        placeholder: "Your full name",
        required: true,
      },
      {
        key: "email",
        label: "Email",
        type: "email",
        placeholder: "name@company.com",
        required: true,
      },
      {
        key: "phone",
        label: "Phone",
        type: "tel",
        placeholder: "+1 (479) 000-0000",
        extraClass: "tabular-nums",
      },
      {
        key: "company",
        label: "Company",
        type: "text",
        placeholder: "Sponsor / Organization name",
      },
    ],
    serviceLabel: "Service",
    messageLabel: "Message",
    messagePlaceholder:
      "Share your staffing role, FSP scope, CDM/SAS/Biostatistics timeline, or software build requirements.",
    services: SERVICE_TITLES,
    footerNote: `BlackRock Tech · Partnered with ${PARTNER.name}`,
    submitLabel: "Submit enquiry",
  },
  offices: {
    eyebrow: "• Global offices",
    heading: "United States and India locations.",
    description:
      "Select an office tab below to view its address, direct phone line, Google Map preview, and turn-by-turn directions.",
    items: OFFICES,
  },
  careersBanner: {
    eyebrow: "• Careers",
    heading:
      "Looking to join our clinical biometrics, staffing, and engineering team?",
    description:
      `Send your resume or portfolio directly to ${BRAND_CONFIG.contactEmail} for opportunities across CDM, SAS Programming, Biostatistics, Full-Stack, UI/UX, and Cloud DevOps.`,
    email: BRAND_CONFIG.contactEmail,
  },
  finalCta: {
    collaboration: `BlackRock Tech · Now partnered with ${PARTNER.name}`,
    heading: "Ready to scale your clinical or technology program?",
    buttonLabel: "Start an enquiry",
  },
};
