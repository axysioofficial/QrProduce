import type { Metadata } from "next";
import { notFound } from "next/navigation";
import React from "react";
import { PageShell } from "@/components/PageShell";
import { SectionLink } from "@/components/SectionLink";
import { BLOG_POSTS, getBlogPost } from "@/lib/blogPosts";
import { pageMetadata } from "@/lib/metadata";
import { blogPostingSchema, breadcrumbSchema, graph } from "@/lib/schema";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

// Only known slugs are rendered; anything else is a real 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.seoTitle,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const structuredData = graph(
    blogPostingSchema({
      title: post.title,
      description: post.excerpt,
      path,
      publishedAt: post.publishedAt,
      updatedAt: post.updatedAt,
    }),
    breadcrumbSchema([
      { name: "Blog", path: "/blog" },
      { name: post.title, path },
    ]),
  );

  return (
    <PageShell
      title={post.title}
      eyebrow={post.category}
      intro={post.excerpt}
      backHref="/blog"
      backLabel="← All articles"
      schema={structuredData}
      maxWidth="3xl"
    >
      <p className="mb-8 text-xs text-brand-muted">
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time> · {post.readTime}
      </p>

      <article className="space-y-8">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-xl font-semibold tracking-tight text-brand-text">
              {section.heading}
            </h2>
            {section.paragraphs?.map((text) => (
              <p key={text} className="mt-3 text-[15px] leading-relaxed text-brand-muted">
                {text}
              </p>
            ))}
            {section.bullets ? (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-brand-muted">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </article>

      <aside className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand-border bg-brand-card p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-semibold text-brand-text">Ready to make your own?</h2>
          <p className="mt-1 text-sm text-brand-muted">
            Create a free QR code in seconds. No sign-up, nothing stored.
          </p>
        </div>
        <SectionLink
          href="/#generator"
          className="inline-flex shrink-0 rounded-xl bg-brand-primary px-5 py-3 text-sm font-semibold text-brand-onprimary transition hover:bg-brand-secondary"
        >
          Open the generator
        </SectionLink>
      </aside>
    </PageShell>
  );
}
