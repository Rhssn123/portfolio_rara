import Link from "next/link";
import Image from "next/image";
import TiltCard from "@/components/ui/TiltCard";

type Props = {
  slug: string;
  title: string;
  period: string;
  summary: string;
  tags: string[];
  image: string;
};

export default function ProjectCard({ slug, title, period, summary, tags, image }: Props) {
  return (
    <TiltCard className="h-full">
      <Link
        href={`/projects/${slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/80 bg-white/75 shadow-[0_14px_34px_-16px_rgba(40,90,170,0.35)] backdrop-blur"
      >
        <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-sky-100 to-indigo-100">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(min-width: 768px) 480px, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <p className="text-xs font-medium text-sea-ink/55">{period}</p>
          <h3 className="mt-1 text-lg font-bold leading-snug transition group-hover:text-sea-blue-dark">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-sea-ink/70">{summary}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded-full bg-sea-sky px-3 py-1 text-xs font-medium text-sea-blue-dark"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}
