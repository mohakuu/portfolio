type Props = {
  message: string;
  className?: string;
};

export default function EmptyState({ message, className = "" }: Props) {
  return (
    <p
      className={`rounded-2xl border border-dashed border-zinc-300 py-16 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400 ${className}`}
    >
      {message}
    </p>
  );
}
