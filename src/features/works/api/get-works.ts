import type { Work, WorkFrontmatter } from "../types";
import {
  isVisible,
  readCollection,
  readMarkdownFile,
  toDateString,
} from "@/libs/content";

const DIR = "works";

const toWork = (slug: string, data: WorkFrontmatter, body: string): Work => ({
  slug,
  title: data.title ?? slug,
  description: data.description ?? "",
  date: toDateString(data.date),
  cover: data.cover,
  technologies: data.technologies ?? [],
  role: data.role,
  url: data.url,
  github: data.github,
  featured: data.featured ?? false,
  body,
});

/** 制作実績を新しい順にすべて取得 */
export function getAllWorks(): Work[] {
  return readCollection<WorkFrontmatter>(DIR)
    .filter(({ data }) => isVisible(data.draft))
    .map(({ slug, data, body }) => toWork(slug, data, body))
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** トップページ用：featured を優先して n 件 */
export function getFeaturedWorks(n = 3): Work[] {
  const works = getAllWorks();
  return [
    ...works.filter((w) => w.featured),
    ...works.filter((w) => !w.featured),
  ].slice(0, n);
}

export function getWork(slug: string): Work | null {
  const file = readMarkdownFile<WorkFrontmatter>(DIR, slug);
  if (!file || !isVisible(file.data.draft)) return null;
  return toWork(file.slug, file.data, file.body);
}
