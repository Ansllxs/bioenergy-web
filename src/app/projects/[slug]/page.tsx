import { Suspense } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Project",
};

export default function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  return (
    <main>
      <Suspense fallback={<h1>Project</h1>}>
        <ProjectTitle params={params} />
      </Suspense>
    </main>
  );
}

async function ProjectTitle({
  params,
}: Pick<PageProps<"/projects/[slug]">, "params">) {
  const { slug } = await params;

  return <h1>{slug}</h1>;
}
