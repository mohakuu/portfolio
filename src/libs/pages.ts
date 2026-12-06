import { notFound } from "next/navigation";

import { readMarkdownFile } from "./content";

/**
 * content/pages/<name>.md を読み込む（About・Contact など固定ページ用）。
 * frontmatter の型はページごとに指定する。
 */
export function getPage<T extends { title: string; description?: string }>(
  name: string,
) {
  const page = readMarkdownFile<T>("pages", name);
  if (!page) notFound();
  return page;
}
