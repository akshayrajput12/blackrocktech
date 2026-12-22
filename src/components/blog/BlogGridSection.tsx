"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { BlogArticleItem, BlogCategory } from "@/types/blog";
import {
  NorthEastArrow,
  RevealUp,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";

const CARD_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface BlogGridSectionProps {
  articles: BlogArticleItem[];
  activeCategory: BlogCategory;
}

export function BlogGridSection({
  articles,
  activeCategory,
}: BlogGridSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-surface py-section border-b border-outline">
      <PageContainer>
        <RevealUp y={12}>
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-outline">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface">
                • All perspectives ({articles.length})
              </span>
              <span className="font-body text-body-md text-secondary-text">
                Showing: {activeCategory}
              </span>
            </div>
            <span className="font-label text-label-sm text-secondary-text">
              Select any card to read the full article
            </span>
          </div>
        </RevealUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {articles.map((article, idx) => (
              <motion.div
                key={article.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.04,
                  ease: CARD_EASE,
                }}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                className="flex"
              >
                <Link
                  href={`/blog/${article.slug}`}
                  data-cursor="Read"
                  className="group relative w-full overflow-hidden rounded-lg bg-surface-alt border border-outline flex flex-col justify-between transition-[border-color,box-shadow] duration-state-change ease-state-change hover:border-primary/40 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {/* Top Left-to-Right Lime Sweep Bar */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-primary origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                  />

                  <div>
                    <div className="overflow-hidden bg-forest aspect-[16/10]">
                      <Image
                        src={article.asset.src}
                        alt={article.asset.alt}
                        width={article.asset.width}
                        height={article.asset.height}
                        className="w-full h-full object-cover block transition-transform duration-image-reveal ease-image-reveal group-hover:scale-[1.06]"
                      />
                    </div>

                    <div className="p-6 flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2 font-label text-label-sm text-secondary-text">
                        <span className="truncate">{article.category}</span>
                        <span className="shrink-0 tabular-nums">
                          {article.number} • {article.readTime}
                        </span>
                      </div>

                      <h3 className="font-title text-title-lg text-on-surface text-balance transition-colors duration-state-change group-hover:text-primary">
                        {article.title}
                      </h3>

                      <p className="font-body text-body-md text-secondary-text text-pretty line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 flex flex-col gap-4">
                    <div className="flex flex-wrap gap-2">
                      {article.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="limeCompact">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-outline flex items-center justify-between gap-4">
                      <span className="font-label text-label-sm text-secondary-text">
                        {article.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface">
                        <span>Read</span>
                        <NorthEastArrow className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </PageContainer>
    </section>
  );
}
