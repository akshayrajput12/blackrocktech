import type { Metadata } from "next";
import { ABOUT_HERO_DATA } from "@/data/about";
import { About } from "@/components/about/About";

export const metadata: Metadata = {
  title: "About Us — BLACKROCK TECH",
  description: ABOUT_HERO_DATA.description,
};

export default function AboutPage() {
  return <About />;
}
