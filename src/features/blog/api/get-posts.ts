import type { Post, PostFrontmatter } from "../types";
import { LIMIT } from "@/libs/constants";
import {
  isVisible,
  readCollection,
  readMarkdownFile,
  toDateString,
} from "@/libs/content";
import { readingMinutes } from "@/libs/utils";

const DIR = "blog";

const toPost = (slug: string, data: PostFrontmatter, body: string): Post => ({
  slug,
  title: data.title ?? slug,
  description: data.description ?? "",
  date: toDateString(data.date),
  updated: data.updated ? toDateString(data.updated) : undefined,
  tags: data.tags ?? [],
  cover: data.cover,
  readingMinutes: readingMinutes(body),
  body,
});

/** 公開済みの記事を新しい順にすべて取得 */
export function getAllPosts(): Post[] {
  return readCollection<PostFrontmatter>(DIR)
    .filter(({ data }) => isVisible(data.draft))
    .map(({ slug, data, body }) => toPost(slug, data, body))
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** slug を指定して記事を 1 件取得 */
export function getPost(slug: string): Post | null {
  const file = readMarkdownFile<PostFrontmatter>(DIR, slug);
  if (!file || !isVisible(file.data.draft)) return null;
  return toPost(file.slug, file.data, file.body);
}

/** 前後の記事（一覧の並び順で） */
export function getAdjacentPosts(slug: string) {
  const posts = getAllPosts();
  const index = posts.findIndex((p) => p.slug === slug);
  return {
    newer: index > 0 ? posts[index - 1] : null,
    older: index >= 0 && index < posts.length - 1 ? posts[index + 1] : null,
  };
}

/** タイトル・説明・タグ・本文を対象にキーワード検索（スペース区切りで AND） */
export function searchPosts(q: string): Post[] {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  return getAllPosts().filter((post) => {
    const haystack = [
      post.title,
      post.description,
      post.tags.join(" "),
      post.body,
    ]
      .join("\n")
      .toLowerCase();
    return words.every((w) => haystack.includes(w));
  });
}

/** タグごとの記事数（多い順） */
export function getAllTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function getPostsByTag(tag: string): Post[] {
  return getAllPosts().filter((post) => post.tags.includes(tag));
}

/** 配列をページ単位に切り出す（page は 1 始まり） */
export function paginate<T>(items: T[], page: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / LIMIT));
  return {
    items: items.slice(LIMIT * (page - 1), LIMIT * page),
    totalPages,
  };
}
