// content/blog/*.md の frontmatter
export type PostFrontmatter = {
  title: string;
  description?: string;
  date: string | Date;
  updated?: string | Date;
  tags?: string[];
  cover?: string;
  draft?: boolean;
};

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated?: string;
  tags: string[];
  cover?: string;
  readingMinutes: number;
  body: string;
};
