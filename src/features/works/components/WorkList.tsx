import WorkCard from "./WorkCard";

import type { Work } from "../types";
import EmptyState from "@/components/common/EmptyState";
import { MESSAGES } from "@/libs/constants";

type Props = {
  works: Work[];
};

export default function WorkList({ works }: Props) {
  if (works.length === 0) return <EmptyState message={MESSAGES.EMPTY_WORKS} />;

  return (
    <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {works.map((work) => (
        <WorkCard key={work.slug} work={work} />
      ))}
    </ul>
  );
}
