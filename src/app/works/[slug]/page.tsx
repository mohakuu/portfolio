import Link from "next/link";
import { notFound } from "next/navigation";

import type { Metadata } from "next";
import Cover from "@/components/common/Cover";
import PageSection from "@/components/common/PageSection";
import MarkdownContent from "@/components/markdown/MarkdownContent";
import { getAllWorks, getWork } from "@/features/works/api/get-works";
import { renderMarkdown } from "@/libs/markdown";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllWorks().map((work) => ({ slug: work.slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { slug } = await props.params;
  const work = getWork(slug);
  if (!work) return {};
  return {
    title: work.title,
    description: work.description,
    openGraph: {
      title: work.title,
      description: work.description,
      images: work.cover ? [work.cover] : undefined,
    },
    alternates: { canonical: `/works/${slug}` },
  };
}

export default async function WorkPage(props: Props) {
  const { slug } = await props.params;
  const work = getWork(slug);
  if (!work) notFound();
  const { html } = await renderMarkdown(work.body);

  const meta = [
    { label: "Year", value: work.date.slice(0, 4) },
    work.role ? { label: "Role", value: work.role } : null,
  ].filter((m) => m !== null);

  return (
    <article>
      <PageSection className="pt-12 sm:pt-16">
        <Link
          href="/works"
          className="text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        >
          ← Works
        </Link>
        <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-5xl dark:text-white">
          {work.title}
        </h1>
        {work.description && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            {work.description}
          </p>
        )}

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-3xl border border-zinc-200 dark:border-zinc-800">
          <Cover
            src={work.cover}
            title={work.title}
            seed={work.slug}
            priority
            sizes="(min-width: 1024px) 960px, 100vw"
          />
        </div>
      </PageSection>

      <PageSection className="mt-12">
        <div className="grid gap-12 lg:grid-cols-[220px_1fr] lg:gap-16">
          <aside className="space-y-6 text-sm lg:sticky lg:top-24 lg:self-start">
            {meta.map((m) => (
              <div key={m.label}>
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  {m.label}
                </p>
                <p className="mt-1 text-zinc-900 dark:text-white">{m.value}</p>
              </div>
            ))}
            {work.technologies.length > 0 && (
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  Stack
                </p>
                <ul className="mt-1 space-y-0.5 text-zinc-900 dark:text-white">
                  {work.technologies.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            )}
            {(work.url || work.github) && (
              <div className="flex flex-col gap-2 pt-2">
                {work.url && (
                  <a
                    href={work.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-zinc-900 px-4 py-2 text-center font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    サイトを見る ↗
                  </a>
                )}
                {work.github && (
                  <a
                    href={work.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-zinc-300 px-4 py-2 text-center font-medium text-zinc-700 hover:border-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-white"
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
            )}
          </aside>
          <MarkdownContent html={html} className="max-w-3xl" />
        </div>
      </PageSection>
    </article>
  );
}
