import type { MetadataRoute } from "next";
import { getAllPosts, getAllTags } from "@/features/blog/api/get-posts";
import { getAllWorks } from "@/features/works/api/get-works";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/works", "/blog", "/contact"].map((path) => ({
    url: `${BASE_URL}${path}`,
  }));
  const works = getAllWorks().map((w) => ({
    url: `${BASE_URL}/works/${w.slug}`,
    lastModified: w.date,
  }));
  const posts = getAllPosts().map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}`,
    lastModified: p.updated ?? p.date,
  }));
  const tags = getAllTags().map(({ tag }) => ({
    url: `${BASE_URL}/blog/tags/${encodeURIComponent(tag)}`,
  }));
  return [...pages, ...works, ...posts, ...tags];
}
