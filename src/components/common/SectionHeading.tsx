import Link from "next/link";

type Props = {
  title: string;
  href?: string;
  linkLabel?: string;
};

export default function SectionHeading({ title, href, linkLabel }: Props) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-white">
        {title}
      </h2>
      {href && (
        <Link
          href={href}
          className="group text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        >
          {linkLabel}
          <span className="ml-1 inline-block transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </Link>
      )}
    </div>
  );
}
