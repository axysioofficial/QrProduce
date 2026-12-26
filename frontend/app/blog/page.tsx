import Link from "next/link";
import React from "react";
import { PageShell } from "@/components/PageShell";
import { BLOG_POSTS } from "@/lib/blogPosts";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbSchema, graph, webPageSchema } from "@/lib/schema";
import { PAGE_DATES, SITE_URL } from "@/lib/site";

const TITLE = "Blog";
const DESCRIPTION =
  "Practical guides on creating, designing and printing QR codes: file formats, size, contrast, error correction and static vs dynamic codes.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/blog" });

const structuredData = graph(
  webPageSchema({
    name: "QrProduce Blog",
    description: DESCRIPTION,
    path: "/blog",
    type: "CollectionPage",
    dateModified: PAGE_DATES.blog,
  }),
  breadcrumbSchema([{ name: TITLE, path: "/blog" }]),
  {
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    name: "QrProduce Blog",
    url: `${SITE_URL}/blog`,
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${SITE_URL}/blog/${post.slug}`,
      datePublished: post.publishedAt,
    })),
  },
);

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

export default function BlogPage() {
  return (
    <PageShell
      title="QrProduce Blog"
      intro="Guides for creating QR codes that look good and scan every time."
      schema={structuredData}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="group relative flex flex-col rounded-2xl border border-brand-border bg-brand-card p-6 transition hover:border-brand-primary/60"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-secondary">
              {post.category}
            </span>
            <h2 className="mt-2 text-lg font-semibold leading-snug text-brand-text">
              <Link
                href={`/blog/${post.slug}`}
                className="after:absolute after:inset-0 after:content-[''] focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-brand-primary focus-visible:after:rounded-2xl"
              >
                {post.title}
              </Link>
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-muted">{post.excerpt}</p>
            <span className="mt-4 inline-flex items-center text-sm font-semibold text-brand-text group-hover:underline">
              Read article →
            </span>
            <div className="mt-3 flex items-center justify-between text-xs text-brand-muted">
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <span>{post.readTime}</span>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}
