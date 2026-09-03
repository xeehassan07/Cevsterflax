import type { Metadata } from "next";
import { site, meta, platform } from "@/lib/content";

/**
 * Per-page metadata builder.
 * Ensures every route carries its own title, description, canonical,
 * Open Graph and Twitter tags instead of inheriting the homepage's.
 */
export function pageMetadata(opts: {
  path: string; // route path, e.g. "/product"
  title: string;
  description: string;
}): Metadata {
  const { path, title, description } = opts;
  const url = new URL(path, site.url).toString();

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      type: "website",
      images: [
        {
          url: meta.ogImage,
          width: platform.image.width,
          height: platform.image.height,
          alt: platform.image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [meta.ogImage],
    },
  };
}
