import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { WorkExplorer } from "@/components/work/WorkExplorer";
import { getAllTags, getAllWorkMeta } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected product, brand, and experience design case studies by Harshil Malakar.",
};

export default function WorkPage() {
  const work = getAllWorkMeta();
  const tags = getAllTags();

  return (
    <Container className="py-20 md:py-28">
      <header className="mb-12 max-w-3xl">
        <p className="pill rise mb-6">Work</p>
        <h1 className="rise-text font-display text-5xl text-ink" style={{ "--d": "80ms" } as React.CSSProperties}>
          Case studies in product, brand & <em>experience.</em>
        </h1>
        <p className="mt-6 text-lg text-ink-soft">
          A mix of deep product work and the visual craft around it. Each study
          covers the problem, my role, the process, and what shipped.
        </p>
      </header>

      <WorkExplorer work={work} tags={tags} />
    </Container>
  );
}
