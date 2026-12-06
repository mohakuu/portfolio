import Link from "next/link";

import type { Post } from "../types";
import Chips from "@/components/common/Chips";
import Cover from "@/components/common/Cover";
import PublishedDate from "@/components/common/Date";

type Props = {
  post: Post;
};

export default function PostCard({ post }: Props) {
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-900/5 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700">
      <div className="relative aspect-[1200/630] overflow-hidden">
        <Cover
          src={post.cover}
          title={post.title}
          seed={post.slug}
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-3">
          <PublishedDate date={post.date} />
          <span className="text-xs text-zinc-400">
            {post.readingMinutes} min read
          </span>
        </div>
        <h3 className="text-lg font-semibold leading-snug text-zinc-900 dark:text-white">
          <Link
            href={`/blog/${post.slug}`}
            className="after:absolute after:inset-0"
          >
            {post.title}
          </Link>
        </h3>
        {post.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {post.description}
          </p>
        )}
        <Chips items={post.tags} prefix="#" max={3} className="mt-auto pt-4" />
      </div>
    </li>
  );
}
