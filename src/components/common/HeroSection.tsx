type Props = {
  eyebrow?: string;
  title: string;
  description?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
};

/** 各ページ上部の見出しエリア */
export default function HeroSection({
  eyebrow,
  title,
  description,
  className = "",
  children,
}: Props) {
  return (
    <section
      className={`mx-auto max-w-5xl px-5 pt-16 pb-10 sm:px-8 sm:pt-24 ${className}`}
    >
      {eyebrow && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-indigo-600 dark:text-indigo-400">
          {eyebrow}
        </p>
      )}
      <h1 className="text-4xl font-bold leading-tight tracking-tight text-zinc-900 sm:text-5xl dark:text-white">
        {title}
      </h1>
      {description && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
          {description}
        </p>
      )}
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}
