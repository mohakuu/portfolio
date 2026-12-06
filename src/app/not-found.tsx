import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center px-5 py-32 text-center sm:px-8">
      <p className="font-mono text-sm text-indigo-600 dark:text-indigo-400">
        404
      </p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
        ページが見つかりません
      </h1>
      <p className="mt-4 text-zinc-600 dark:text-zinc-400">
        お探しのページは移動または削除された可能性があります。
      </p>
      <Link
        href="/"
        className="mt-10 rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
      >
        トップへ戻る
      </Link>
    </div>
  );
}
