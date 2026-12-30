import { Globe, Smartphone, Workflow, Server, Search, Wrench } from "lucide-react";
import type { ServiceSlug } from "@/data/services";

interface ServiceIconProps {
  slug: ServiceSlug;
  className?: string;
}

/**
 * Maps each service slug to a clean monochrome Lucide icon.
 */
export function ServiceIcon({ slug, className = "h-5 w-5" }: ServiceIconProps) {
  switch (slug) {
    case "website":
      return <Globe className={className} />;
    case "android":
      return <Smartphone className={className} />;
    case "automation":
      return <Workflow className={className} />;
    case "hosting":
      return <Server className={className} />;
    case "seo":
      return <Search className={className} />;
    case "maintenance":
      return <Wrench className={className} />;
  }
}
