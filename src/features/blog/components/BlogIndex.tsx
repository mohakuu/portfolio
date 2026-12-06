import { getAllPosts, getAllTags, paginate } from "../api/get-posts";
import PostList from "./PostList";

import Chips from "@/components/common/Chips";
import HeroSection from "@/components/common/HeroSection";
import PageSection from "@/components/common/PageSection";
import Pagination from "@/components/common/Pagination";
import SearchField from "@/components/common/SearchField";

type Props = {
  page: number;
};

/** /blog と /blog/p/[current] で共通の一覧画面 */
export default function BlogIndex({ page }: Props) {
  const { items, totalPages } = paginate(getAllPosts(), page);
  const tags = getAllTags().map((t) => t.tag);

  return (
    <>
      <HeroSection
        eyebrow="Blog"
        title="Notes & Articles"
        description="開発のメモや学んだことを書いています。"
      >
        <div className="max-w-md">
          <SearchField />
        </div>
        <Chips
          items={tags}
          prefix="#"
          hrefFor={(tag) => `/blog/tags/${encodeURIComponent(tag)}`}
          className="mt-5"
        />
      </HeroSection>
      <PageSection>
        <PostList posts={items} />
        <Pagination
          totalPages={totalPages}
          current={page}
          hrefFor={(p) => (p === 1 ? "/blog" : `/blog/p/${p}`)}
        />
      </PageSection>
    </>
  );
}
