import Section from "@/components/ui/Section";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/data";

export const metadata = { title: "Projects | Raudina Hibati Sani" };

export default function ProjectsPage() {
  return (
    <Section tone="lagoon" wave={false} tint="blue" bubbles={9} seed={4} className="pb-32 pt-14 sm:pt-20">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-sea-blue-dark">Karya</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Semua project</h1>
      <p className="mt-3 max-w-xl text-sea-ink/70">
        Kumpulan project kuliah dan latihan, dari aplikasi web sampai analisis data.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={p.slug} {...p} />
        ))}
      </div>
    </Section>
  );
}
