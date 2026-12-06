import Link from "next/link";

type Props = {
  totalPages: number;
  current?: number;
  /** n ページ目の URL を返す */
  hrefFor: (page: number) => string;
};

export default function Pagination({
  totalPages,
  current = 1,
  hrefFor,
}: Props) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="ページ送り" className="mt-12 flex justify-center">
      <ul className="flex items-center gap-1.5">
        {pages.map((p) => (
          <li key={p}>
            {p === current ? (
              <span
                aria-current="page"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900 text-sm font-medium text-white dark:bg-white dark:text-zinc-900"
              >
                {p}
              </span>
            ) : (
              <Link
                href={hrefFor(p)}
                className="flex h-9 w-9 items-center justify-center rounded-full text-sm text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800"
              >
                {p}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
