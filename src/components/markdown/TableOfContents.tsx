import type { Heading } from "@/libs/markdown";

type Props = {
  headings: Heading[];
};

export default function TableOfContents({ headings }: Props) {
  if (headings.length < 2) return null;

  return (
    <nav aria-label="目次" className="text-sm">
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-400">
        Contents
      </p>
      <ul className="space-y-2 border-l border-zinc-200 dark:border-zinc-800">
        {headings.map((h) => (
          <li key={h.id} className={h.level === 3 ? "pl-7" : "pl-4"}>
            <a
              href={`#${h.id}`}
              className="-ml-px block border-l border-transparent pl-0 leading-snug text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
