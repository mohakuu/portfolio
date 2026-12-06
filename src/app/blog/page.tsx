import type { Metadata } from "next";
import BlogIndex from "@/features/blog/components/BlogIndex";

export const metadata: Metadata = {
  title: "Blog",
  description: "開発のメモや学んだことを書いています。",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return <BlogIndex page={1} />;
}
