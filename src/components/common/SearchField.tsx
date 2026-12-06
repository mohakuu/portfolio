type Props = {
  defaultValue?: string;
};

/** ブログ検索フォーム（JavaScript なしで動く通常のフォーム） */
export default function SearchField({ defaultValue = "" }: Props) {
  return (
    <form action="/blog/search" method="get" role="search" className="relative">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-zinc-400"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        viewBox="0 0 24 24"
      >
        <circle cx="11" cy="11" r="7" />
        <path strokeLinecap="round" d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder="記事を検索"
        aria-label="記事を検索"
        className="w-full rounded-full border border-zinc-200 bg-white py-2.5 pr-4 pl-11 text-sm text-zinc-900 placeholder-zinc-400 transition-shadow focus:border-indigo-400 focus:ring-4 focus:ring-indigo-500/15 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-white"
      />
    </form>
  );
}
