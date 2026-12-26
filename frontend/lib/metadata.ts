import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

// Builds complete per-page metadata. Pages that define `openGraph` replace the layout's,
// so og:title / og:url / og:image must be set explicitly to avoid inheriting homepage values.
export function pageMetadata(opts: PageMetadataOptions): Metadata {
  const fullTitle = `${opts.title} | ${SITE_NAME}`;
  const url = `${SITE_URL}${opts.path}`;
  const image = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${SITE_NAME} - Free Online QR Code Generator`,
  };

  const common = {
    locale: "en_US",
    siteName: SITE_NAME,
    title: fullTitle,
    description: opts.description,
    url,
    images: [image],
  };

  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph:
      opts.type === "article"
        ? {
            ...common,
            type: "article",
            publishedTime: opts.publishedTime,
            modifiedTime: opts.modifiedTime ?? opts.publishedTime,
          }
        : { ...common, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: opts.description,
      images: [image.url],
    },
  };
}
