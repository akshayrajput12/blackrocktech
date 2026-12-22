"use client";

import * as React from "react";
import { BLOG_ARTICLES } from "@/data/blog";
import type { BlogCategory } from "@/types/blog";
import { BlogHeroSection } from "@/components/blog/BlogHeroSection";
import { BlogFeaturedSection } from "@/components/blog/BlogFeaturedSection";
import { BlogGridSection } from "@/components/blog/BlogGridSection";

/**
 * Composes all modular Blog page sections and category filter state.
 */
export function Blog() {
  const [activeCategory, setActiveCategory] =
    React.useState<BlogCategory>("All");

  const featuredArticle = React.useMemo(
    () => BLOG_ARTICLES.find((a) => a.featured) ?? BLOG_ARTICLES[0],
    []
  );

  const filteredArticles = React.useMemo(() => {
    if (activeCategory === "All") {
      return BLOG_ARTICLES;
    }
    return BLOG_ARTICLES.filter((a) => a.category === activeCategory);
  }, [activeCategory]);

  return (
    <>
      <BlogHeroSection
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />
      <BlogFeaturedSection article={featuredArticle} />
      <BlogGridSection
        articles={filteredArticles}
        activeCategory={activeCategory}
      />
    </>
  );
}

export default Blog;
