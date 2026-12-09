import type { MetadataRoute } from "next";
import { origin } from "./metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${origin}/` }, { url: `${origin}/docs/` }];
}
