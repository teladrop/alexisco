import type { MetadataRoute } from "next";
import { services } from "@/src/data/services";
import { blogPosts, blogCategories } from "@/src/data/blog";
import { jobs } from "@/src/data/jobs";

const BASE = "https://alexisandco.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE, priority: 1.0, changeFrequency: "weekly" as const },
    { url: `${BASE}/services`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${BASE}/about`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/why-us`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/testimonials`, priority: 0.7, changeFrequency: "weekly" as const },
    { url: `${BASE}/faq`, priority: 0.7, changeFrequency: "monthly" as const },
    { url: `${BASE}/contact`, priority: 0.8, changeFrequency: "monthly" as const },
    { url: `${BASE}/book-service`, priority: 0.9, changeFrequency: "weekly" as const },
    { url: `${BASE}/blog`, priority: 0.8, changeFrequency: "weekly" as const },
    { url: `${BASE}/careers`, priority: 0.7, changeFrequency: "weekly" as const },
    { url: `${BASE}/careers/apply`, priority: 0.6, changeFrequency: "monthly" as const },
    { url: `${BASE}/privacy-policy`, priority: 0.3, changeFrequency: "yearly" as const },
    { url: `${BASE}/terms-and-conditions`, priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const servicePages = services.map((s) => ({
    url: `${BASE}/services/${s.slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));

  const blogPages = blogPosts.map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
    lastModified: new Date(p.publishedAt),
  }));

  const categoryPages = blogCategories.map((c) => ({
    url: `${BASE}/blog/category/${c.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    priority: 0.6,
    changeFrequency: "weekly" as const,
  }));

  const jobPages = jobs.map((j) => ({
    url: `${BASE}/careers/${j.slug}`,
    priority: 0.6,
    changeFrequency: "weekly" as const,
  }));

  return [...staticPages, ...servicePages, ...blogPages, ...categoryPages, ...jobPages];
}
