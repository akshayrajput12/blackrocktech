import type { Metadata } from "next";
import { CONTACT_PAGE_DATA } from "@/data/contact";
import { Contact } from "@/components/contact/Contact";

export const metadata: Metadata = {
  title: "Contact — BLACKROCK TECH",
  description: CONTACT_PAGE_DATA.description,
};

export default function ContactPage() {
  return <Contact />;
}
