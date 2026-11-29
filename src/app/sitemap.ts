import type { MetadataRoute } from "next";
import { listEvents } from "@/lib/db";
import { abs, lastModified } from "@/lib/seo";

export const dynamic = "force-dynamic";

// Every public page. /admin, /api and the old /menu URL (redirects to /order) are deliberately not listed.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastMod = lastModified();
  const pages: [string, number, MetadataRoute.Sitemap[number]["changeFrequency"]][] = [
    ["/", 1, "weekly"],
    ["/events", 0.9, "weekly"],
    ["/order", 0.9, "weekly"],
    ["/reserve", 0.9, "monthly"],
    ["/gallery", 0.7, "weekly"],
    ["/archive", 0.7, "weekly"],
    ["/contact", 0.8, "yearly"],
  ];
  const events = listEvents().map((e): [string, number, "weekly"] => [`/events/${e.slug}`, 0.8, "weekly"]);
  return [...pages, ...events].map(([path, priority, changeFrequency]) => ({ url: abs(path), lastModified: lastMod, changeFrequency, priority }));
}
