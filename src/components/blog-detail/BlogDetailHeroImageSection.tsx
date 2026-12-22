"use client";

import * as React from "react";
import Image from "next/image";
import type { BlogArticleItem } from "@/types/blog";
import { ImageScaleReveal, RevealUp } from "@/components/global/MotionPrimitives";
import { PageContainer } from "@/components/global/PageContainer";

interface BlogDetailHeroImageSectionProps {
  article: BlogArticleItem;
}

export function BlogDetailHeroImageSection({
  article,
}: BlogDetailHeroImageSectionProps) {
  return (
    <section className="bg-surface pb-16">
      <PageContainer>
        <RevealUp y={20}>
          <div className="rounded-lg overflow-hidden border border-outline bg-forest">
            <ImageScaleReveal initialScale={1.08} scrubParallax>
              <Image
                data-scale-target
                src={article.asset.src}
                alt={article.asset.alt}
                width={article.asset.width}
                height={article.asset.height}
                priority
                className="w-full h-[260px] sm:h-[400px] lg:h-[540px] object-cover block"
              />
            </ImageScaleReveal>
          </div>
        </RevealUp>
      </PageContainer>
    </section>
  );
}
