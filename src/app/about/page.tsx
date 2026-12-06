import type { Metadata } from "next";
import HeroSection from "@/components/common/HeroSection";
import PageSection from "@/components/common/PageSection";
import MarkdownContent from "@/components/markdown/MarkdownContent";
import { renderMarkdown } from "@/libs/markdown";
import { getPage } from "@/libs/pages";

type AboutFrontmatter = {
  title: string;
  description?: string;
  profile?: { label: string; value: string }[];
  skills?: { category: string; items: string[] }[];
};

export function generateMetadata(): Metadata {
  const { data } = getPage<AboutFrontmatter>("about");
  return {
    title: "About",
    description: data.description,
    alternates: { canonical: "/about" },
  };
}

export default async function AboutPage() {
  const { data, body } = getPage<AboutFrontmatter>("about");
  const { html } = await renderMarkdown(body);

  return (
    <>
      <HeroSection
        eyebrow="About"
        title={data.title}
        description={data.description}
      />
      <PageSection>
        <div className="grid gap-12 lg:grid-cols-[1fr_280px] lg:gap-16">
          <MarkdownContent html={html} />

          <aside className="space-y-10 lg:sticky lg:top-24 lg:self-start">
            {data.profile && data.profile.length > 0 && (
              <div className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
                <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  Profile
                </h2>
                <dl className="space-y-3 text-sm">
                  {data.profile.map((item) => (
                    <div key={item.label} className="flex gap-4">
                      <dt className="w-16 shrink-0 text-zinc-500 dark:text-zinc-400">
                        {item.label}
                      </dt>
                      <dd className="font-medium text-zinc-900 dark:text-white">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {data.skills && data.skills.length > 0 && (
              <div className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
                <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  Skills
                </h2>
                <div className="space-y-5">
                  {data.skills.map((group) => (
                    <div key={group.category}>
                      <h3 className="mb-2 text-sm font-medium text-zinc-900 dark:text-white">
                        {group.category}
                      </h3>
                      <ul className="flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <li
                            key={skill}
                            className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </PageSection>
    </>
  );
}
