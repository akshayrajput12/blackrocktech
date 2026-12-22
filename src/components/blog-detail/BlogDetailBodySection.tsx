"use client";

import * as React from "react";
import Link from "next/link";
import type { BlogArticleItem } from "@/types/blog";
import { BLOG_DETAIL_DATA } from "@/data/blog";
import { NorthEastArrow, RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";
import { useSmoothScroll } from "@/components/global/SmoothScrollProvider";
import { Badge } from "@/components/ui/badge";

interface BlogDetailBodySectionProps {
  article: BlogArticleItem;
  prevArticle: BlogArticleItem | null;
  nextArticle: BlogArticleItem | null;
}

export function BlogDetailBodySection({
  article,
  prevArticle,
  nextArticle,
}: BlogDetailBodySectionProps) {
  const { scrollTo } = useSmoothScroll();

  return (
    <section className="bg-surface pb-section border-b border-outline">
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Sidebar: Metadata & In-Article Navigation */}
          <aside className="min-w-0 lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-6">
            <RevealUp y={16}>
              <div className="rounded-lg bg-surface-alt border border-outline p-6 flex flex-col gap-5">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-outline">
                  <span className="font-label text-label-sm text-secondary-text">
                    Perspective {article.number}
                  </span>
                  <span className="font-label text-label-sm text-on-surface tabular-nums">
                    {article.date}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="font-title text-title-md text-on-surface">
                    {article.author}
                  </span>
                  <span className="font-body text-body-md text-secondary-text">
                    {article.authorRole}
                  </span>
                </div>

                <div className="flex flex-col gap-2.5 pt-2 border-t border-outline">
                  <span className="font-label text-label-sm text-secondary-text">
                    {BLOG_DETAIL_DATA.tagsHeading}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((tag) => (
                      <Badge key={tag} variant="limeCompact">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </RevealUp>

            <RevealUp delay={0.05} y={16}>
              <nav
                aria-label="Article table of contents"
                className="rounded-lg bg-surface border border-outline p-6 flex flex-col gap-3"
              >
                <span className="font-label text-label-md text-on-surface pb-2 border-b border-outline">
                  • {BLOG_DETAIL_DATA.tocHeading}
                </span>
                <ul className="flex flex-col gap-1.5">
                  {article.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollTo(`#${section.id}`);
                        }}
                        className="group relative flex items-center justify-between gap-3 overflow-hidden rounded-sm px-3 py-2.5 font-label text-label-md text-secondary-text hover:text-on-lime transition-colors duration-state-change"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-lime origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                        />
                        <span className="relative z-10 text-pretty">
                          {section.heading}
                        </span>
                        <NorthEastArrow className="relative z-10 h-3.5 w-3.5 shrink-0 opacity-50 transition-transform duration-state-change group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </RevealUp>
          </aside>

          {/* Right Reading Column */}
          <article className="min-w-0 lg:col-span-8 flex flex-col gap-10">
            <RevealUp y={16}>
              <div className="rounded-lg bg-lime text-on-lime border border-outline p-6 sm:p-8 flex flex-col gap-4">
                <span className="font-label text-label-md text-on-lime">
                  • {BLOG_DETAIL_DATA.takeawaysHeading}
                </span>
                <ul className="flex flex-col gap-3">
                  {article.takeaways.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 font-body text-body-md text-on-lime text-pretty"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealUp>

            <div className="flex flex-col gap-12">
              {article.sections.map((section, idx) => (
                <RevealUp key={section.id} delay={idx * 0.04} y={18}>
                  <section
                    id={section.id}
                    className="scroll-mt-28 flex flex-col gap-4 pb-10 border-b border-outline last:border-b-0 last:pb-0"
                  >
                    <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-on-surface text-balance">
                      {section.heading}
                    </h2>

                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className="font-body text-body-lg text-secondary-text leading-relaxed text-pretty"
                      >
                        {paragraph}
                      </p>
                    ))}

                    {section.highlight ? (
                      <blockquote className="mt-2 rounded-r-lg border-l-4 border-primary bg-surface-alt p-6 font-title text-title-md text-on-surface text-pretty">
                        {section.highlight}
                      </blockquote>
                    ) : null}
                  </section>
                </RevealUp>
              ))}
            </div>

            {/* Previous / Next Article Switcher */}
            {(prevArticle || nextArticle) && (
              <RevealUp y={14}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-outline">
                  {prevArticle ? (
                    <Link
                      href={`/blog/${prevArticle.slug}`}
                      data-cursor="Prev"
                      className="group relative overflow-hidden rounded-lg bg-surface-alt border border-outline p-5 flex flex-col gap-2 transition-colors duration-state-change hover:border-primary/40"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-primary origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                      />
                      <span className="font-label text-label-sm text-secondary-text">
                        ← Previous perspective
                      </span>
                      <span className="font-title text-title-md text-on-surface group-hover:text-primary transition-colors duration-state-change line-clamp-2">
                        {prevArticle.title}
                      </span>
                    </Link>
                  ) : (
                    <div className="hidden sm:block" aria-hidden="true" />
                  )}

                  {nextArticle ? (
                    <Link
                      href={`/blog/${nextArticle.slug}`}
                      data-cursor="Next"
                      className="group relative overflow-hidden rounded-lg bg-surface-alt border border-outline p-5 flex flex-col gap-2 text-left sm:text-right transition-colors duration-state-change hover:border-primary/40"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-primary origin-left scale-x-0 transition-transform duration-sweep ease-accordion-expand group-hover:scale-x-100"
                      />
                      <span className="font-label text-label-sm text-secondary-text">
                        Next perspective →
                      </span>
                      <span className="font-title text-title-md text-on-surface group-hover:text-primary transition-colors duration-state-change line-clamp-2">
                        {nextArticle.title}
                      </span>
                    </Link>
                  ) : null}
                </div>
              </RevealUp>
            )}
          </article>
        </div>
      </PageContainer>
    </section>
  );
}
