import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";

/** Title, description, address and share picture for one page. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `${SITE_URL}${path}`;
  const shareTitle = title.includes("Reversun") ? title : `${title} | Reversun`;
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Reversun: Real problems. Simple software." }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: shareTitle, description, url, siteName: "Reversun", locale: "en_IN", type: "website", images },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
  };
}

/** Tells search engines where a page sits, such as Home > Products > PRESENZA. */
export function breadcrumbs(...steps: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", ""], ...steps].map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}
