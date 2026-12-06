import Link from "next/link";

import PageSection from "@/components/common/PageSection";
import SectionHeading from "@/components/common/SectionHeading";
import { getAllPosts } from "@/features/blog/api/get-posts";
import PostList from "@/features/blog/components/PostList";
import { getFeaturedWorks } from "@/features/works/api/get-works";
import WorkList from "@/features/works/components/WorkList";
import { MESSAGES } from "@/libs/constants";
import { getPage } from "@/libs/pages";

type HomeFrontmatter = {
  title: string;
  eyebrow?: string;
  lead?: string;
};

export default function HomePage() {
  const { data } = getPage<HomeFrontmatter>("home");
  const works = getFeaturedWorks(3);
  const posts = getAllPosts().slice(0, 3);

  return (
    <>
      {/* ヒーロー */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[880px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-200/60 via-sky-100/40 to-fuchsia-200/50 blur-3xl dark:from-indigo-900/30 dark:via-sky-900/10 dark:to-fuchsia-900/20"
        />
        <div className="relative mx-auto max-w-5xl px-5 pt-24 pb-16 sm:px-8 sm:pt-36 sm:pb-20">
          {data.eyebrow && (
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-indigo-600 dark:text-indigo-400">
              {data.eyebrow}
            </p>
          )}
          <h1 className="max-w-3xl text-4xl font-bold leading-[1.25] tracking-tight whitespace-pre-line text-zinc-900 sm:text-6xl dark:text-white">
            {data.title}
          </h1>
          {data.lead && (
            <p className="mt-8 max-w-2xl text-base leading-loose whitespace-pre-line text-zinc-600 sm:text-lg dark:text-zinc-400">
              {data.lead}
            </p>
          )}
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/works"
              className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              制作実績を見る
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-900 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-white dark:hover:text-white"
            >
              About
            </Link>
          </div>
        </div>
      </section>

      <PageSection className="py-12">
        <SectionHeading
          title="Works"
          href="/works"
          linkLabel={MESSAGES.VIEW_ALL}
        />
        <WorkList works={works} />
      </PageSection>

      <PageSection className="py-12">
        <SectionHeading
          title="Latest Posts"
          href="/blog"
          linkLabel={MESSAGES.VIEW_ALL}
        />
        <PostList posts={posts} />
      </PageSection>
    </>
  );
}
