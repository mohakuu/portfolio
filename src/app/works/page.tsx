import type { Metadata } from "next";
import HeroSection from "@/components/common/HeroSection";
import PageSection from "@/components/common/PageSection";
import { getAllWorks } from "@/features/works/api/get-works";
import WorkList from "@/features/works/components/WorkList";

export const metadata: Metadata = {
  title: "Works",
  description: "これまでに制作したプロジェクトの一覧です。",
  alternates: { canonical: "/works" },
};

export default function WorksPage() {
  return (
    <>
      <HeroSection
        eyebrow="Works"
        title="Selected Works"
        description="これまでに制作したプロジェクトの一覧です。"
      />
      <PageSection>
        <WorkList works={getAllWorks()} />
      </PageSection>
    </>
  );
}
