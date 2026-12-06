import type { Metadata } from "next";
import HeroSection from "@/components/common/HeroSection";
import PageSection from "@/components/common/PageSection";
import SearchField from "@/components/common/SearchField";
import { searchPosts } from "@/features/blog/api/get-posts";
import PostList from "@/features/blog/components/PostList";

type Props = {
  searchParams: Promise<{ q?: string }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const q = (await props.searchParams).q?.trim() ?? "";
  return {
    title: q ? `「${q}」の検索結果` : "検索",
    robots: { index: false },
  };
}

export default async function SearchPage(props: Props) {
  const q = (await props.searchParams).q?.trim() ?? "";
  const posts = q ? searchPosts(q) : [];

  return (
    <>
      <HeroSection
        eyebrow="Search"
        title={q ? `「${q}」の検索結果` : "記事を検索"}
        description={q ? `${posts.length} 件見つかりました` : undefined}
      >
        <div className="max-w-md">
          <SearchField defaultValue={q} />
        </div>
      </HeroSection>
      <PageSection>
        {q && (
          <PostList
            posts={posts}
            emptyMessage="該当する記事が見つかりませんでした。"
          />
        )}
      </PageSection>
    </>
  );
}
