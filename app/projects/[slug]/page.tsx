import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Section from "@/components/ui/Section";
import { projects } from "@/lib/data";

export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <Section tone="lagoon" wave={false} tint="blue" bubbles={7} seed={9} className="pb-32 pt-12 sm:pt-16">
      <article className="mx-auto max-w-3xl">
        <Link href="/projects" className="text-sm font-medium text-sea-ink/60 transition hover:text-sea-ink">
          ← Semua project
        </Link>
        <p className="mt-6 text-sm font-medium text-sea-ink/55">{project.period}</p>
        <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">{project.title}</h1>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-sea-blue-dark">
              {t}
            </span>
          ))}
        </div>

        <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl border border-white/80 bg-gradient-to-br from-sky-100 to-indigo-100 shadow-[0_14px_34px_-16px_rgba(40,90,170,0.35)]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>

        <p className="mt-8 leading-relaxed text-sea-ink/80">{project.description}</p>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block rounded-full bg-sea-blue px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sea-blue/25 transition hover:-translate-y-0.5 hover:bg-sea-blue-dark"
          >
            Kunjungi project ↗
          </a>
        )}
      </article>
    </Section>
  );
}
