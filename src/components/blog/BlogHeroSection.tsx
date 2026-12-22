"use client";

import * as React from "react";
import { BLOG_HERO_DATA } from "@/data/blog";
import type { BlogCategory } from "@/types/blog";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface BlogHeroSectionProps {
  activeCategory: BlogCategory;
  onSelectCategory: (category: BlogCategory) => void;
}

export function BlogHeroSection({
  activeCategory,
  onSelectCategory,
}: BlogHeroSectionProps) {
  return (
    <section className="bg-surface pt-14 md:pt-16 pb-12 border-b border-outline">
      <PageContainer>
        <RevealUp y={12}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-label-md text-on-surface">
              {BLOG_HERO_DATA.eyebrow}
            </span>
            <span className="font-label text-label-sm text-secondary-text">
              {BLOG_HERO_DATA.collaboration}
            </span>
          </div>
        </RevealUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-outline">
          <div className="min-w-0 lg:col-span-7">
            <RevealUp delay={0.04} y={24}>
              <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-balance">
                <span className="block text-on-surface">
                  {BLOG_HERO_DATA.headlinePrimary}
                </span>
                <span className="block text-muted">
                  {BLOG_HERO_DATA.headlineSecondary}
                </span>
              </h1>
            </RevealUp>
          </div>

          <div className="min-w-0 lg:col-span-5 flex flex-col gap-4">
            <RevealUp delay={0.1} y={18}>
              <p className="font-body text-body-lg text-secondary-text text-pretty">
                {BLOG_HERO_DATA.description}
              </p>
            </RevealUp>
            <RevealUp delay={0.14} y={14}>
              <Badge variant="lime" className="w-fit text-label-sm">
                {BLOG_HERO_DATA.badgeLabel}
              </Badge>
            </RevealUp>
          </div>
        </div>

        {/* Category Filter Pills: All + 7 Service Categories */}
        <RevealUp delay={0.18} y={14}>
          <div
            role="tablist"
            aria-label="Filter articles by service category"
            className="pt-8 flex flex-wrap items-center gap-2.5"
          >
            {BLOG_HERO_DATA.categories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectCategory(category)}
                  className={cn(
                    "rounded-full px-4 py-2 font-label text-label-md transition-[background-color,color,border-color,transform] duration-state-change ease-state-change cursor-pointer",
                    isSelected
                      ? "bg-primary text-on-primary border border-primary"
                      : category === "Full-Stack Development"
                      ? "bg-lime text-on-lime border border-on-lime/15 hover:bg-lime-bright"
                      : "bg-surface-alt border border-outline text-on-surface hover:border-primary hover:bg-surface"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </RevealUp>
      </PageContainer>
    </section>
  );
}
