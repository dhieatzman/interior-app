import type { ProjectId } from "../../../packages/shared/src";

interface ProjectPageProps {
  params: {
    id: ProjectId;
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight">Project {params.id}</h1>
      <p className="text-slate-600">Placeholder project board view.</p>
    </section>
  );
}
