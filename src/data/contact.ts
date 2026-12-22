import { SITE_ASSETS } from "@/data/assets";
import type { ContactPageData } from "@/types/contact";

export const CONTACT_PAGE_DATA: ContactPageData = {
  eyebrow: "• Contact",
  collaborationBadge: "Now partnered with BioClinPharm",
  headlinePrimary: "Let's start a conversation.",
  headlineSecondary: "Software, UI/UX & AI.",
  description:
    "Reach out to BlackRock Tech to discuss full-stack web & mobile engineering, UI/UX design systems, data science pipelines, cloud DevOps, or joint solutions with our partner BioClinPharm.",
  officeImage: SITE_ASSETS.contactOfficeRoom,
  directEmail: {
    eyebrow: "• Direct email",
    email: "hr@bioclinpharm.com",
    description:
      "For software project enquiries, product design engagements, BioClinPharm joint solutions, and career submissions.",
  },
  phoneLines: {
    eyebrow: "• Phone lines",
    lines: [
      {
        region: "India",
        numbers: "+91-9182665924 / +91-9390281309",
      },
      {
        region: "USA",
        numbers: "+1 (479) 696-1171",
      },
    ],
  },
  form: {
    eyebrow: "• Project enquiry",
    heading: "Tell us about your digital product.",
    services: [
      "Full-Stack Software Development",
      "UI/UX & Product Design",
      "Data Science & AI Engineering",
      "Mobile & Cross-Platform Apps",
      "Cloud Infrastructure & DevOps",
      "Enterprise Tech & BioClinPharm Solutions",
      "QA Automation & Security",
    ],
    footerNote: "BlackRock Tech · Partnered with BioClinPharm",
    submitLabel: "Submit enquiry",
  },
  offices: {
    eyebrow: "• Global offices",
    heading: "India and United States locations.",
    items: [
      {
        number: "01",
        region: "India",
        city: "Bangalore",
        address:
          "#11, Bhannergerghatta road, Bangalore, Karnataka, India Pincode-560076",
        phone: "+91-9182665924",
      },
      {
        number: "02",
        region: "India",
        city: "Hyderabad",
        address:
          "Flat - 14, Block-B, Maheshwari Towers, Prem Nagar Rd, Shyam Rao Nagar, Banjara Hills, Hyderabad, Telangana",
        phone: "+91-9390281309",
      },
      {
        number: "03",
        region: "USA",
        city: "Lansdale, PA (HQ)",
        address: "1690 Sumneytown Pike, Ste 250 PMB 2563, Lansdale, PA 19446-4882",
        phone: "+1 (479) 696-1171",
      },
      {
        number: "04",
        region: "USA",
        city: "Devon, PA",
        address: "332 Sugartown Road, Devon, Pennsylvania, 19333",
        phone: "+1 (479) 696-1171",
      },
    ],
  },
  careersBanner: {
    eyebrow: "• Careers",
    heading: "Looking to join our software, UI/UX, and data science team?",
    description:
      "Send your resume or portfolio directly to hr@bioclinpharm.com for opportunities in full-stack engineering, product design, cloud DevOps, and applied AI.",
    email: "hr@bioclinpharm.com",
  },
  finalCta: {
    collaboration: "BlackRock Tech · Now partnered with BioClinPharm",
    heading: "Ready to build your next digital platform?",
    buttonLabel: "Start an enquiry",
  },
};
