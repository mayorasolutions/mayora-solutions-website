import type { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/data/corporate";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${COMPANY_INFO.domain}/sitemap.xml`,
  };
}
