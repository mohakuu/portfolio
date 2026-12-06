import matter from "gray-matter";

import fs from "node:fs";
import path from "node:path";

/** Markdown コンテンツを置くルートディレクトリ */
export const CONTENT_DIR = path.join(process.cwd(), "content");

export type MarkdownFile<T> = {
  slug: string;
  data: T;
  body: string;
};

/**
 * `content/<dir>` 以下の .md ファイルをすべて読み込む。
 * ファイル名（拡張子なし）が slug になる。`_` で始まるファイルは無視（テンプレート用）。
 */
export function readCollection<T>(dir: string): MarkdownFile<T>[] {
  const fullDir = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(fullDir)) return [];

  return fs
    .readdirSync(fullDir)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(fullDir, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: file.replace(/\.md$/, ""),
        data: data as T,
        body: content,
      };
    });
}

/** `content/<dir>/<slug>.md` を 1 件読み込む。なければ null */
export function readMarkdownFile<T>(
  dir: string,
  slug: string,
): MarkdownFile<T> | null {
  const filePath = path.join(CONTENT_DIR, dir, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const { data, content } = matter(fs.readFileSync(filePath, "utf8"));
  return { slug, data: data as T, body: content };
}

/** 下書き（draft: true）を本番ビルドでは非表示にする */
export const isVisible = (draft?: boolean) =>
  !draft || process.env.NODE_ENV !== "production";

/** gray-matter は YAML の日付を Date に変換するので、文字列に揃える */
export const toDateString = (value: unknown): string => {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string") return value;
  return new Date(0).toISOString();
};
