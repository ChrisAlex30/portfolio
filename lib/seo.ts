import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./site-config";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  publishedTime?: string;
};

// Next.js merges metadata shallowly, so a page that sets `openGraph` or
// `twitter` replaces the layout's whole object. Building both here keeps
// canonical URL, siteName, locale and card type consistent on every page.
export function pageMetadata({
  title,
  description,
  path,
  publishedTime,
}: PageMetadataInput): Metadata {
  const images = [
    { url: "/opengraph-image", width: 1200, height: 630, alt: SITE_NAME },
  ];
  const shared = { title, description, url: path, siteName: SITE_NAME, locale: "en_US", images };

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: publishedTime
      ? { ...shared, type: "article", publishedTime, authors: [SITE_NAME] }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
