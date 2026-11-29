import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Allow the whole public site; keep the admin and the API out of search results.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
