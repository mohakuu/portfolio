import PostCard from "./PostCard";

import type { Post } from "../types";
import EmptyState from "@/components/common/EmptyState";
import { MESSAGES } from "@/libs/constants";

type Props = {
  posts: Post[];
  emptyMessage?: string;
};

export default function PostList({
  posts,
  emptyMessage = MESSAGES.EMPTY_ARTICLES,
}: Props) {
  if (posts.length === 0) return <EmptyState message={emptyMessage} />;

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </ul>
  );
}
