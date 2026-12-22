"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import type { BlogArticleItem } from "@/types/blog";
import { BLOG_DETAIL_DATA } from "@/data/blog";
import {
  MagneticWrap,
  NorthEastArrow,
  RevealUp,
  ScrollWordReveal,
} from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface BlogDetailRelatedSectionProps {
  relatedArticles: BlogArticleItem[];
}

export function BlogDetailRelatedSection({
  relatedArticles,
}: BlogDetailRelatedSectionProps) {
  return (
    <>
      {/* Related Perspectives Strip */}
      <section className="bg-surface-alt py-16 border-b border-outline">
        <PageContainer>
          <RevealUp y={12}>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-outline">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md text-on-surface">
                  {BLOG_DETAIL_DATA.relatedEyebrow}
                </span>
                <h2 className="font-display text-headline-lg-mobile md:text-headline-lg text-on-surface">
                  {BLOG_DETAIL_DATA.relatedHeading}
                </h2>
              </div>

              <Button variant="linkUnderline" className="group/cta" asChild>
                <Link href="/blog">
                  <span>View all insights</span>
                  <NorthEastArrow className="h-4 w-4 transition-transform duration-state-change group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                </Link>
              </Button>
            </div>
          </RevealUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedArticles.map((article, idx) => (
              <RevealUp key={article.id} delay={idx * 0.05} y={18}>
                <Link
                  href={`/blog/${article.slug}`}
                  data-cursor="Read"
                  className="group relative h-full overflow-hidden rounded-lg bg-surface border border-outline flex flex-col justify-between transition-[border-color,box-shadow] duration-state-change ease-state-change hover:border-primary/40 hover:shadow-md"
                >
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
                        <span>Read perspective</span>
                        <NorthEastArrow className="h-4 w-4 transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              </RevealUp>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* Dark Forest Collaboration CTA */}
      <section className="bg-forest text-on-forest py-section border-b border-outline-dark">
        <PageContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="min-w-0 lg:col-span-8 flex flex-col gap-5">
              <RevealUp y={12}>
                <span className="font-label text-label-md text-lime">
                  {BLOG_DETAIL_DATA.ctaEyebrow}
                </span>
              </RevealUp>
              <ScrollWordReveal
                as="h2"
                text={BLOG_DETAIL_DATA.ctaHeading}
                className="font-display text-display-lg-mobile lg:text-display-lg text-lime text-balance"
              />
              <RevealUp delay={0.08} y={14}>
                <p className="font-body text-body-lg text-on-forest opacity-85 max-w-2xl text-pretty">
                  {BLOG_DETAIL_DATA.ctaDescription}
                </p>
              </RevealUp>
            </div>

            <div className="min-w-0 lg:col-span-4 flex flex-wrap lg:justify-end gap-4">
              <MagneticWrap strength={0.18}>
                <Button
                  variant="lime"
                  className="group/cta"
                  asChild
                  data-cursor="Enquire"
                >
                  <Link href="/#contact">
                    <span>{BLOG_DETAIL_DATA.ctaButtonLabel}</span>
                    <NorthEastArrow className="h-4 w-4 transition-transform duration-state-change group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                  </Link>
                </Button>
              </MagneticWrap>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
