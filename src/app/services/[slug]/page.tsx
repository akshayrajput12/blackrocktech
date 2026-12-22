import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  SERVICES_DETAIL_DATA,
  getRelatedServices,
  getServiceBySlug,
} from "@/data/services";
import { PageContainer } from "@/components/global/PageContainer";
import { ServiceDetail } from "@/components/service-detail/ServiceDetail";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES_DETAIL_DATA.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found — BLACKROCK TECH",
    };
  }

  return {
    title: `${service.title} — BLACKROCK TECH | BioClinPharm`,
    description: service.summary,
  };
}

function ServiceDetailSkeleton() {
  return (
    <section className="bg-surface pt-16 pb-section">
      <PageContainer>
        <div className="max-w-4xl flex flex-col gap-6 animate-pulse">
          <div className="flex items-center gap-3">
            <span className="h-6 w-40 rounded-full bg-lime/60" />
            <span className="h-6 w-48 rounded-full bg-surface-alt border border-outline" />
          </div>
          <div className="h-14 w-full rounded-lg bg-surface-alt" />
          <div className="h-14 w-3/4 rounded-lg bg-surface-alt" />
          <div className="h-6 w-2/3 rounded bg-surface-alt" />
        </div>
        <div className="mt-12 h-[360px] sm:h-[440px] lg:h-[500px] w-full rounded-lg border border-outline bg-surface-alt animate-pulse" />
      </PageContainer>
    </section>
  );
}

async function ServiceDetailContent({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(service);

  return (
    <ServiceDetail
      key={service.slug}
      service={service}
      relatedServices={relatedServices}
    />
  );
}

export default function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  return (
    <Suspense fallback={<ServiceDetailSkeleton />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
