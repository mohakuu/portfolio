import Link from "next/link";

import type { Metadata } from "next";
import HeroSection from "@/components/common/HeroSection";
import PageSection from "@/components/common/PageSection";
import { getAllTags, getPostsByTag } from "@/features/blog/api/get-posts";
import PostList from "@/features/blog/components/PostList";

type Props = {
  params: Promise<{ tag: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTags().map(({ tag }) => ({ tag }));
}

const decode = (tag: string) => decodeURIComponent(tag);

export async function generateMetadata(props: Props): Promise<Metadata> {
  const tag = decode((await props.params).tag);
  return {
    title: `#${tag}`,
    description: `「${tag}」タグの記事一覧`,
    alternates: { canonical: `/blog/tags/${encodeURIComponent(tag)}` },
  };
}

export default async function TagPage(props: Props) {
  const tag = decode((await props.params).tag);
  const posts = getPostsByTag(tag);

  return (
    <>
      <HeroSection
        eyebrow="Tag"
        title={`#${tag}`}
        description={`${posts.length} 件の記事`}
      >
        <Link
          href="/blog"
          className="text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        >
          ← すべての記事
        </Link>
      </HeroSection>
      <PageSection>
        <PostList posts={posts} />
      </PageSection>
    </>
  );
}
