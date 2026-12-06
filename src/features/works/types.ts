// content/works/*.md の frontmatter
export type WorkFrontmatter = {
  title: string;
  description?: string;
  date: string | Date;
  cover?: string;
  technologies?: string[];
  role?: string;
  url?: string;
  github?: string;
  featured?: boolean;
  draft?: boolean;
};

export type Work = {
  slug: string;
  title: string;
  description: string;
  date: string;
  cover?: string;
  technologies: string[];
  role?: string;
  url?: string;
  github?: string;
  featured: boolean;
  body: string;
};
