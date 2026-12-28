import type { MetadataRoute } from "next";
import { projects, siteUrl } from "@/lib/data";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...projects.map((p) => `/projets/${p.slug}/`)].map((path) => ({ url: siteUrl + path }));
}
