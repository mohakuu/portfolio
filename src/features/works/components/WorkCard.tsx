import Link from "next/link";

import type { Work } from "../types";
import Chips from "@/components/common/Chips";
import Cover from "@/components/common/Cover";

type Props = {
  work: Work;
};

export default function WorkCard({ work }: Props) {
  return (
    <li className="group relative">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <Cover
          src={work.cover}
          title={work.title}
          seed={work.slug}
          className="transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
            <Link
              href={`/works/${work.slug}`}
              className="after:absolute after:inset-0"
            >
              {work.title}
            </Link>
          </h3>
          <span className="shrink-0 font-mono text-xs text-zinc-400">
            {work.date.slice(0, 4)}
          </span>
        </div>
        {work.description && (
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {work.description}
          </p>
        )}
        <Chips items={work.technologies} max={4} className="mt-3" />
      </div>
    </li>
  );
}
