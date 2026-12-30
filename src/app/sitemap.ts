import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { APPROACH_PILLARS } from "@/data/approach";
import { COMPANY_INFO } from "@/data/corporate";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = COMPANY_INFO.domain;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, priority: 1.0 },
    { url: `${baseUrl}/services`, priority: 0.9 },
    { url: `${baseUrl}/about`, priority: 0.85 },
    { url: `${baseUrl}/contact`, priority: 0.85 },
    { url: `${baseUrl}/privacy`, priority: 0.5 },
    { url: `${baseUrl}/terms`, priority: 0.5 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    priority: 0.85,
  }));

  const approachRoutes: MetadataRoute.Sitemap = APPROACH_PILLARS.map((item) => ({
    url: `${baseUrl}/approach/${item.slug}`,
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes, ...approachRoutes];
}
