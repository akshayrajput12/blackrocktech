"use client";

import * as React from "react";
import type { BlogArticleItem } from "@/types/blog";
import { RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";

interface BlogDetailHeaderSectionProps {
  article: BlogArticleItem;
}

export function BlogDetailHeaderSection({
  article,
}: BlogDetailHeaderSectionProps) {
  return (
    <section className="bg-surface pt-14 pb-12">
      <PageContainer>
        <div className="max-w-4xl flex flex-col gap-6">
          <RevealUp y={14}>
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="lime">{article.category}</Badge>
              <span className="rounded-full bg-surface-alt border border-outline text-secondary-text px-4 py-1.5 font-label text-label-sm">
                {article.badgeLabel}
              </span>
              <span className="font-label text-label-md text-secondary-text tabular-nums">
                {article.readTime}
              </span>
              <span className="font-label text-label-md text-secondary-text">
                · {article.author}
              </span>
            </div>
          </RevealUp>

          <RevealUp delay={0.06} y={18}>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              {article.title}
            </h1>
          </RevealUp>

          <RevealUp delay={0.1} y={16}>
            <p className="font-body text-body-lg text-secondary-text text-pretty">
              {article.excerpt}
            </p>
          </RevealUp>
        </div>
      </PageContainer>
    </section>
  );
}
