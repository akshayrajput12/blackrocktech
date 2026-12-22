import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  BLOG_ARTICLES,
  getAdjacentBlogArticles,
  getBlogArticleBySlug,
  getRelatedBlogArticles,
} from "@/data/blog";
import { PageContainer } from "@/components/global/PageContainer";
import { BlogDetail } from "@/components/blog-detail/BlogDetail";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found — BLACKROCK TECH",
    };
  }

  return {
    title: `${article.title} — BLACKROCK TECH | BioClinPharm`,
    description: article.excerpt,
  };
}

function BlogDetailSkeleton() {
  return (
    <section className="bg-surface pt-14 pb-section">
      <PageContainer>
        <div className="max-w-4xl flex flex-col gap-6 animate-pulse">
          <div className="flex items-center gap-3">
            <span className="h-8 w-36 rounded-full bg-lime/60" />
            <span className="h-8 w-28 rounded-full bg-surface-alt border border-outline" />
          </div>
          <div className="h-14 w-full rounded-lg bg-surface-alt" />
          <div className="h-14 w-3/4 rounded-lg bg-surface-alt" />
          <div className="h-6 w-2/3 rounded bg-surface-alt" />
        </div>
        <div className="mt-12 h-[380px] sm:h-[460px] lg:h-[540px] w-full rounded-lg border border-outline bg-surface-alt animate-pulse" />
      </PageContainer>
    </section>
  );
}

async function BlogDetailContent({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedBlogArticles(slug, 3);
  const { prev, next } = getAdjacentBlogArticles(slug);

  return (
    <BlogDetail
      article={article}
      relatedArticles={relatedArticles}
      prevArticle={prev}
      nextArticle={next}
    />
  );
}

export default function BlogDetailPage({ params }: BlogDetailPageProps) {
  return (
    <Suspense fallback={<BlogDetailSkeleton />}>
      <BlogDetailContent params={params} />
    </Suspense>
  );
}
