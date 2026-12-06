import { formatDate } from "@/libs/utils";

type Props = {
  date: string;
  className?: string;
};

export default function PublishedDate({ date, className = "" }: Props) {
  return (
    <time
      dateTime={date}
      className={`font-mono text-xs tabular-nums text-zinc-500 dark:text-zinc-400 ${className}`}
    >
      {formatDate(date)}
    </time>
  );
}
