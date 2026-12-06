import Image from "next/image";

type Props = {
  src?: string;
  title: string;
  /** 画像がないときのグラデーションを決める文字列（slug など） */
  seed: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

const GRADIENTS = [
  "from-indigo-500 via-violet-500 to-fuchsia-500",
  "from-sky-500 via-cyan-500 to-emerald-400",
  "from-amber-400 via-orange-500 to-rose-500",
  "from-emerald-500 via-teal-500 to-sky-500",
  "from-rose-500 via-pink-500 to-violet-500",
  "from-zinc-700 via-zinc-800 to-zinc-900",
];

const hash = (s: string) =>
  [...s].reduce((acc, c) => (acc * 31 + c.charCodeAt(0)) >>> 0, 7);

/**
 * サムネイル画像。frontmatter の cover が無い場合は、タイトルの 1 文字目を大きく入れたグラデーションを表示する。
 * 親要素で aspect ratio を指定して使う。
 */
export default function Cover({
  src,
  title,
  seed,
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 480px, 100vw",
}: Props) {
  if (src) {
    return (
      <Image
        src={src}
        alt=""
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover ${className}`}
      />
    );
  }

  const gradient = GRADIENTS[hash(seed) % GRADIENTS.length];
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden bg-gradient-to-br ${gradient} ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(255,255,255,0.4),transparent_45%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <span className="absolute -bottom-[0.18em] left-4 text-[7rem] leading-none font-black text-white/25 select-none">
        {[...title][0]}
      </span>
    </div>
  );
}
