import Link from "next/link";
import { notFound } from "next/navigation";

import type { Metadata } from "next";
import Chips from "@/components/common/Chips";
import Cover from "@/components/common/Cover";
import PublishedDate from "@/components/common/Date";
import MarkdownContent from "@/components/markdown/MarkdownContent";
import TableOfContents from "@/components/markdown/TableOfContents";
import {
  getAdjacentPosts,
  getAllPosts,
  getPost,
} from "@/features/blog/api/get-posts";
import { renderMarkdown } from "@/libs/markdown";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      images: post.cover ? [post.cover] : undefined,
    },
    alternates: { canonical: `/blog/${slug}` },
  };
}

export default async function PostPage(props: Props) {
  const { slug } = await props.params;
  const post = getPost(slug);
  if (!post) notFound();

  const { html, headings } = await renderMarkdown(post.body);
  const { newer, older } = getAdjacentPosts(slug);

  return (
    <div className="mx-auto max-w-5xl px-5 pt-12 sm:px-8 sm:pt-16 lg:grid lg:grid-cols-[minmax(0,1fr)_12rem] lg:gap-12">
      <article className="mx-auto w-full max-w-3xl lg:mx-0">
        <header>
          <Link
            href="/blog"
            className="text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
          >
            ← Blog
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1">
            <PublishedDate date={post.date} />
            {post.updated && (
              <span className="font-mono text-xs text-zinc-400">
                更新{" "}
                <PublishedDate date={post.updated} className="!text-zinc-400" />
              </span>
            )}
            <span className="text-xs text-zinc-400">
              {post.readingMinutes} min read
            </span>
          </div>
          <h1 className="mt-4 text-3xl font-bold leading-snug tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            {post.title}
          </h1>
          {post.description && (
            <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              {post.description}
            </p>
          )}
          <Chips
            items={post.tags}
            prefix="#"
            hrefFor={(tag) => `/blog/tags/${encodeURIComponent(tag)}`}
            className="mt-6"
          />
        </header>

        {post.cover && (
          <div className="mt-10">
            <div className="relative aspect-[1200/630] overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <Cover
                src={post.cover}
                title={post.title}
                seed={post.slug}
                priority
                sizes="(min-width: 1024px) 768px, 100vw"
              />
            </div>
          </div>
        )}

        <MarkdownContent html={html} className="mt-12" />

        {(newer || older) && (
          <nav
            aria-label="前後の記事"
            className="mt-20 grid gap-4 sm:grid-cols-2"
          >
            {older ? (
              <Link
                href={`/blog/${older.slug}`}
                className="rounded-2xl border border-zinc-200 p-5 transition-colors hover:border-zinc-900 dark:border-zinc-800 dark:hover:border-white"
              >
                <span className="text-xs text-zinc-400">← 前の記事</span>
                <span className="mt-1 block font-medium text-zinc-900 dark:text-white">
                  {older.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {newer && (
              <Link
                href={`/blog/${newer.slug}`}
                className="rounded-2xl border border-zinc-200 p-5 text-right transition-colors hover:border-zinc-900 dark:border-zinc-800 dark:hover:border-white"
              >
                <span className="text-xs text-zinc-400">次の記事 →</span>
                <span className="mt-1 block font-medium text-zinc-900 dark:text-white">
                  {newer.title}
                </span>
              </Link>
            )}
          </nav>
        )}
      </article>
      <aside className="hidden pt-52 lg:block">
        <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
          <TableOfContents headings={headings} />
        </div>
      </aside>
    </div>
  );
}
