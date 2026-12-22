"use client";

import * as React from "react";
import type { BlogArticleItem } from "@/types/blog";
import { BlogDetailHeaderSection } from "@/components/blog-detail/BlogDetailHeaderSection";
import { BlogDetailHeroImageSection } from "@/components/blog-detail/BlogDetailHeroImageSection";
import { BlogDetailBodySection } from "@/components/blog-detail/BlogDetailBodySection";
import { BlogDetailRelatedSection } from "@/components/blog-detail/BlogDetailRelatedSection";

interface BlogDetailProps {
  article: BlogArticleItem;
  relatedArticles: BlogArticleItem[];
  prevArticle: BlogArticleItem | null;
  nextArticle: BlogArticleItem | null;
}

/**
 * Composes all modular Blog Detail page sections for a given article slug.
 */
export function BlogDetail({
  article,
  relatedArticles,
  prevArticle,
  nextArticle,
}: BlogDetailProps) {
  return (
    <>
      <BlogDetailHeaderSection article={article} />
      <BlogDetailHeroImageSection article={article} />
      <BlogDetailBodySection
        article={article}
        prevArticle={prevArticle}
        nextArticle={nextArticle}
      />
      <BlogDetailRelatedSection relatedArticles={relatedArticles} />
    </>
  );
}

export default BlogDetail;
