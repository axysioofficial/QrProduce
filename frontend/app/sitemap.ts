import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/blogPosts";
import { PAGE_DATES, SITE_URL } from "@/lib/site";

// lastModified must reflect real content changes (see PAGE_DATES in lib/site.ts and blog post dates);
// a value that changes on every request is ignored by Google.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: PAGE_DATES.home, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/blog`, lastModified: PAGE_DATES.blog, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/faq`, lastModified: PAGE_DATES.faq, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/about`, lastModified: PAGE_DATES.about, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/contact`, lastModified: PAGE_DATES.contact, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/privacy`, lastModified: PAGE_DATES.privacy, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/terms`, lastModified: PAGE_DATES.terms, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/disclaimer`, lastModified: PAGE_DATES.disclaimer, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/cookie-policy`, lastModified: PAGE_DATES.cookiePolicy, changeFrequency: "yearly", priority: 0.4 },
  ];

  const posts: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...pages, ...posts];
}
