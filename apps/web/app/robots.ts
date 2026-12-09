import type { MetadataRoute } from "next";
import { origin } from "./metadata";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/app/", "/admin/", "/api/"],
    },
    sitemap: `${origin}/sitemap.xml`,
  };
}
