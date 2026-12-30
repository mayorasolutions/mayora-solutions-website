import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { SERVICES, getServiceBySlug } from "@/data/services";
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

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col">
      <div className="flex-1">
        {service.slug === "android" && (
          <MobileAppShowcase service={service} />
        )}
        {service.slug === "automation" && (
          <AutomationCanvasExperience service={service} />
        )}
        {service.slug === "hosting" && (
          <HostingConsoleExperience service={service} />
        )}
        {service.slug === "seo" && (
          <SeoWorkbenchExperience service={service} />
        )}
        {service.slug === "maintenance" && (
          <MaintenanceRefreshExperience service={service} />
        )}
      </div>
      <InnerFooter />
    </div>
  );
}
