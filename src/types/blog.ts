import type { AssetItem } from "@/types/site";

export type BlogCategory =
  | "All"
  | "Full-Stack Development"
  | "UI/UX & Product Design"
  | "Data Science & AI"
  | "Mobile Engineering"
  | "Cloud & DevOps"
  | "Enterprise & BioClinPharm"
  | "QA & Security";

export interface BlogArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  highlight?: string;
}

export interface BlogArticleItem {
  id: string;
  slug: string;
  number: string;
  category: Exclude<BlogCategory, "All">;
  breadcrumbLabel: string;
  badgeLabel: string;
  title: string;
  excerpt: string;
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  tags: string[];
  asset: AssetItem;
  featured?: boolean;
  takeaways: string[];
  sections: BlogArticleSection[];
  body: string[];
}
