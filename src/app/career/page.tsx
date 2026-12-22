import type { Metadata } from "next";
import { CAREER_HERO_DATA } from "@/data/career";
import { Career } from "@/components/career/Career";

export const metadata: Metadata = {
  title: "Careers — BLACKROCK TECH",
  description: CAREER_HERO_DATA.description,
};

export default function CareerPage() {
  return <Career />;
}
