import Link from "next/link";

type Props = {
  items: string[];
  /** 指定するとリンクになる（例: tag => `/blog/tags/${tag}`） */
  hrefFor?: (item: string) => string;
  prefix?: string;
  max?: number;
  className?: string;
};

const chipClass =
  "inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400";

/** 技術スタックやタグを小さなラベルで並べる */
export default function Chips({
  items,
  hrefFor,
  prefix = "",
  max,
  className = "",
}: Props) {
  if (items.length === 0) return null;
  const visible = max ? items.slice(0, max) : items;
  const rest = items.length - visible.length;

  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {visible.map((item) => (
        <li key={item}>
          {hrefFor ? (
            <Link
              href={hrefFor(item)}
              className={`${chipClass} transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:hover:border-indigo-700 dark:hover:text-indigo-400`}
            >
              {prefix}
              {item}
            </Link>
          ) : (
            <span className={chipClass}>
              {prefix}
              {item}
            </span>
          )}
        </li>
      ))}
      {rest > 0 && (
        <li>
          <span className={chipClass}>+{rest}</span>
        </li>
      )}
    </ul>
  );
}
