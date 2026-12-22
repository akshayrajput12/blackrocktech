"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import type { BlogArticleItem } from "@/types/blog";
import {
  ImageScaleReveal,
  NorthEastArrow,
  RevealUp,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";

interface BlogFeaturedSectionProps {
  article: BlogArticleItem;
}

export function BlogFeaturedSection({ article }: BlogFeaturedSectionProps) {
  return (
    <section className="bg-surface-alt py-16 border-b border-outline">
      <PageContainer>
        <RevealUp y={12}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-label text-label-md text-on-surface">
              • Featured sample article
            </span>
            <span className="font-label text-label-sm text-secondary-text tabular-nums">
              {article.number} / {article.category}
            </span>
          </div>
        </RevealUp>

        <RevealUp delay={0.06} y={22}>
          <Link
            href={`/blog/${article.slug}`}
            data-cursor="Read"
            className="group relative rounded-lg bg-surface border border-outline overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-[border-color,box-shadow] duration-state-change ease-state-change hover:border-primary/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {/* Top Left-to-Right Sweep Accent */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-primary origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
            />

            <div className="min-w-0 lg:col-span-7 overflow-hidden bg-forest">
              <ImageScaleReveal className="h-full" initialScale={1.07}>
                <Image
                  data-scale-target
                  src={article.asset.src}
                  alt={article.asset.alt}
                  width={article.asset.width}
                  height={article.asset.height}
                  className="w-full h-[280px] sm:h-[360px] lg:h-full lg:min-h-[420px] object-cover block transition-transform duration-image-reveal ease-image-reveal group-hover:scale-[1.04]"
                />
              </ImageScaleReveal>
            </div>

            <div className="min-w-0 lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2 font-label text-label-sm text-secondary-text">
                  <span>{article.category}</span>
                  <span className="tabular-nums">
                    {article.date} • {article.readTime}
                  </span>
                </div>

                <h2 className="font-display text-headline-lg-mobile md:text-headline-md text-on-surface text-balance transition-colors duration-state-change group-hover:text-primary">
                  {article.title}
                </h2>

                <p className="font-body text-body-md text-secondary-text text-pretty">
                  {article.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {article.tags.map((tag) => (
                    <Badge key={tag} variant="limeCompact">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-outline flex items-center justify-between gap-4">
                <span className="font-label text-label-sm text-secondary-text">
                  {article.author}
                </span>
                <span className="inline-flex items-center gap-2 font-label text-label-md text-on-surface">
                  <span>Read perspective</span>
                  <NorthEastArrow className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          </Link>
        </RevealUp>
      </PageContainer>
    </section>
  );
}
