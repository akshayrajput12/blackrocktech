import type { Metadata } from "next";
import { Blog } from "@/components/blog/Blog";

export const metadata: Metadata = {
  title: "Insights & Blog — BLACKROCK TECH",
  description:
    "Technical insights covering full-stack Next.js architecture, token-driven UI/UX systems, applied data science & AI, cloud DevOps, and BlackRock Tech's partnership with BioClinPharm.",
};

export default function BlogPage() {
  return <Blog />;
}
