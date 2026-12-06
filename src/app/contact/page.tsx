import type { Metadata } from "next";
import HeroSection from "@/components/common/HeroSection";
import PageSection from "@/components/common/PageSection";
import MarkdownContent from "@/components/markdown/MarkdownContent";
import { renderMarkdown } from "@/libs/markdown";
import { getPage } from "@/libs/pages";

type ContactFrontmatter = {
  title: string;
  description?: string;
  links?: { label: string; value: string; href: string }[];
};

export function generateMetadata(): Metadata {
  const { data } = getPage<ContactFrontmatter>("contact");
  return {
    title: "Contact",
    description: data.description,
    alternates: { canonical: "/contact" },
  };
}

export default async function ContactPage() {
  const { data, body } = getPage<ContactFrontmatter>("contact");
  const { html } = await renderMarkdown(body);

  return (
    <>
      <HeroSection
        eyebrow="Contact"
        title={data.title}
        description={data.description}
      />
      <PageSection>
        <div className="max-w-2xl">
          <MarkdownContent html={html} />
          {data.links && data.links.length > 0 && (
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {data.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex items-center justify-between rounded-2xl border border-zinc-200 p-5 transition-colors hover:border-zinc-900 dark:border-zinc-800 dark:hover:border-white"
                  >
                    <span>
                      <span className="block text-xs font-semibold uppercase tracking-widest text-zinc-400">
                        {link.label}
                      </span>
                      <span className="mt-1 block font-medium text-zinc-900 dark:text-white">
                        {link.value}
                      </span>
                    </span>
                    <span className="text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-900 dark:group-hover:text-white">
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </PageSection>
    </>
  );
}
