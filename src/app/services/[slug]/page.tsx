import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { getApproachBySlug } from "@/data/approach";
import { InnerFooter } from "@/components/layout/InnerFooter";

const WebsiteShowcase = dynamic(() =>
  import("@/components/services/WebsiteShowcase").then(
    (mod) => mod.WebsiteShowcase
  )
);
const MobileAppShowcase = dynamic(() =>
  import("@/components/services/MobileAppShowcase").then(
    (mod) => mod.MobileAppShowcase
  )
);
const AutomationCanvasExperience = dynamic(() =>
  import("@/components/services/AutomationCanvasExperience").then(
    (mod) => mod.AutomationCanvasExperience
  )
);
const HostingConsoleExperience = dynamic(() =>
  import("@/components/services/HostingConsoleExperience").then(
    (mod) => mod.HostingConsoleExperience
  )
);
const SeoWorkbenchExperience = dynamic(() =>
  import("@/components/services/SeoWorkbenchExperience").then(
    (mod) => mod.SeoWorkbenchExperience
  )
);
const MaintenanceRefreshExperience = dynamic(() =>
  import("@/components/services/MaintenanceRefreshExperience").then(
    (mod) => mod.MaintenanceRefreshExperience
  )
);

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  if (service.slug === "website") {
    return <WebsiteShowcase service={service} />;
  }

  const relatedApproach = getApproachBySlug(service.relatedApproachSlug);

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col">
      <div className="flex-1">
        {service.slug === "android" && (
          <MobileAppShowcase
            service={service}
            relatedApproach={relatedApproach}
          />
        )}
        {service.slug === "automation" && (
          <AutomationCanvasExperience
            service={service}
            relatedApproach={relatedApproach}
          />
        )}
        {service.slug === "hosting" && (
          <HostingConsoleExperience
            service={service}
            relatedApproach={relatedApproach}
          />
        )}
        {service.slug === "seo" && (
          <SeoWorkbenchExperience
            service={service}
            relatedApproach={relatedApproach}
          />
        )}
        {service.slug === "maintenance" && (
          <MaintenanceRefreshExperience
            service={service}
            relatedApproach={relatedApproach}
          />
        )}
      </div>
      <InnerFooter />
    </div>
  );
}
