import type { MetadataRoute } from "next";
import { serviceGroups, SITE_URL } from "@/lib/site";

// Change this date when the text on the pages changes.
const updated = "2026-12-31";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/product",
    "/product/presenza",
    "/product/quanbit",
    "/services",
    ...serviceGroups.map((group) => `/services/${group.slug}`),
    "/guides/stop-proxy-attendance",
    "/contact",
    "/privacy",
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path}`, lastModified: updated }));
}
