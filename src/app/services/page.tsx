import type { Metadata } from "next";
import { SERVICES_PAGE_DATA } from "@/data/services";
import { Services } from "@/components/services/Services";

export const metadata: Metadata = {
  title: "Services — BLACKROCK TECH",
  description: SERVICES_PAGE_DATA.description,
};

export default function ServicesPage() {
  return <Services />;
}
