import Link from "next/link";
import { FaAward, FaLocationDot, FaTrophy } from "react-icons/fa6";
import Section from "@/components/ui/Section";
import Clouds from "@/components/ui/Clouds";
import TiltCard from "@/components/ui/TiltCard";
import ProjectCard from "@/components/ProjectCard-s";
import SkillIcons from "@/components/SkillIcons";
import ContactCTA from "@/components/ContactCTA";
import WhaleSceneLoader from "@/components/ocean/WhaleSceneLoader";
import SkillShore from "@/components/SkillShore"; 
import BeachDecor from "@/components/ui/BeachDecor";
import DepthDecor from "@/components/ui/DepthDecor";
import DiveCard from "@/components/DiveCard";
import TwilightDecor from "@/components/ui/TwilightDecor";
import ExperienceBubbles from "@/components/ExperienceBubbles";
import DepthGauge from "@/components/motion/DepthGauge";
import {
  profile,
  hardSkills,
  education,
  experiences,
  certificates,
  achievements,
  projects,
} from "@/lib/data";

const btnPrimary =
  "rounded-full bg-sea-blue px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sea-blue/25 transition hover:-translate-y-0.5 hover:bg-sea-blue-dark";
const btnGhost =
  "rounded-full border border-sea-ink/15 bg-white/70 px-6 py-3 text-sm font-semibold text-sea-ink backdrop-blur transition hover:-translate-y-0.5 hover:bg-white";

function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-sea-blue-dark">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>
    </>
  );
}

export default function Home() {
  const stats = [
    { value: experiences.length, label: "Experience Working" },
    { value: projects.length, label: "Project" },
    { value: certificates.length + achievements.length, label: "Certificates & Achievements" },
  ];

  return (
    <>
      {/* HERO: langit */}
      <Section
        id="home"
        tone="sky"
        wave={false}
        bubbles={7}
        seed={2}
        decor={<Clouds />}
        className="pb-28 pt-8 sm:pt-12"
      >
        <div className="grid items-center gap-4 md:min-h-[calc(100svh-9rem)] md:grid-cols-[1.05fr_1fr] md:gap-10">
          <div>
            <p className="fade-up inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-sea-blue-dark backdrop-blur">
              <FaLocationDot /> {profile.location}
            </p>
            <h1 className="fade-up delay-1 mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>
            <p className="fade-up delay-2 mt-3 text-lg font-semibold text-sea-blue-dark sm:text-xl">
              {profile.role}
            </p>
            <p className="fade-up delay-2 mt-5 max-w-md text-base leading-relaxed text-sea-ink/75">
              {profile.tagline}
            </p>
            <div className="fade-up delay-3 mt-8 flex flex-wrap gap-3">
              <Link href="/projects" className={btnPrimary}>
                Project
              </Link>
              <a href={profile.resume} target="_blank" rel="noreferrer" className={btnGhost}>
                Download CV
              </a>
              <Link href="/contact" className={btnGhost}>
                Contact Me
              </Link>
            </div>
          </div>

          <div className="relative h-[340px] sm:h-[460px] md:h-[560px]">
            <WhaleSceneLoader />
            <p className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-sea-ink/65 backdrop-blur">
              Try click the whale
            </p>
          </div>
        </div>
      </Section>

      {/* TENTANG & SKILL: air dangkal */}
      <Section id="tentang" tone="beach" decor={<BeachDecor />} bubbles={6} seed={3} className="pb-28 pt-20 sm:pt-28">
        <div className="grid gap-12 md:grid-cols-[1fr_1.15fr] md:items-start">
          <div>
            <Heading eyebrow="About" title="About Me" />
            <p className="mt-5 leading-relaxed text-sea-ink/75">{profile.about}</p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/80 bg-white/70 p-4 text-center backdrop-blur"
                >
                  <p className="text-2xl font-extrabold text-sea-blue-dark">{s.value}</p>
                  <p className="mt-1 text-xs font-medium leading-tight text-sea-ink/60">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-sea-ink/55">
              Tech & tools
            </h3>
            {/* <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {hardSkills.map((s) => (
                <TiltCard
                  key={s.name}
                  className="rounded-2xl border border-white/80 bg-white/75 p-5 shadow-[0_12px_30px_-16px_rgba(30,120,100,0.35)] backdrop-blur"
                >
                  <SkillIcons name={s.name} />
                  <p className="mt-4 text-sm font-semibold">{s.name}</p>
                </TiltCard>
              ))}
            </div> */}
            <div className="mt-4">
                <SkillShore skills={hardSkills} />
            </div>
          </div>
        </div>
      </Section>

      {/* PENGALAMAN & PENDIDIKAN: pasir pantai */}
      <Section id="Experience" tone="foam" tint="mint" decor={<DepthDecor />} bubbles={6} seed={5} className="pb-28 pt-20 sm:pt-28">
        <Heading eyebrow="Experience" title="Work Experience" />
        <ExperienceBubbles items={experiences} />

        <div className="mt-16">
            <Heading eyebrow="Education" title="Education" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {education.map((e) => (
                <TiltCard
                key={e.institution}
                className="rounded-2xl border border-white/80 bg-white/75 p-6 shadow-[0_12px_30px_-18px_rgba(30,90,120,0.4)] backdrop-blur"
                >
                <h3 className="text-lg font-bold">{e.institution}</h3>
                <p className="mt-1 text-sm text-sea-ink/75">{e.degree}</p>
                <p className="mt-3 text-sm font-semibold text-sea-blue-dark">{e.note}</p>
                <p className="mt-1 text-xs font-medium text-sea-ink/55">{e.period}</p>
                </TiltCard>
            ))}
            </div>
        </div>
        </Section>
      {/* <Section id="Experience" tone="sand" tint="pink" bubbles={8} seed={5} className="pb-28 pt-20 sm:pt-28">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr]">
          <div>
            <Heading eyebrow="Experience" title="Work Experience" />
            <div className="mt-8 space-y-6 border-l-2 border-sea-blue/25 pl-6 sm:pl-8">
              {experiences.map((e) => (
                <div key={e.company} className="relative">
                  <span className="absolute -left-[33px] top-6 h-3 w-3 rounded-full bg-sea-blue ring-4 ring-sea-sand sm:-left-[41px]" />
                  <div className="rounded-2xl border border-white/80 bg-white/75 p-6 shadow-[0_12px_30px_-18px_rgba(180,110,40,0.4)] backdrop-blur">
                    <h3 className="text-lg font-bold">{e.role}</h3>
                    <p className="mt-1 text-sm font-medium text-sea-ink/55">
                      {e.company} · {e.period}
                    </p>
                    <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-sea-ink/75">
                      {e.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Heading eyebrow="Education" title="College Years" />
            <div className="mt-8 space-y-4">
              {education.map((e) => (
                <TiltCard
                  key={e.institution}
                  className="rounded-2xl border border-white/80 bg-white/75 p-6 shadow-[0_12px_30px_-18px_rgba(180,110,40,0.4)] backdrop-blur"
                >
                  <h3 className="text-lg font-bold">{e.institution}</h3>
                  <p className="mt-1 text-sm text-sea-ink/75">{e.degree}</p>
                  <p className="mt-3 text-sm font-semibold text-sea-blue-dark">{e.note}</p>
                  <p className="mt-1 text-xs font-medium text-sea-ink/55">{e.period}</p>
                </TiltCard>
              ))}
            </div>
          </div>
        </div>
      </Section> */}

      {/* PROJECT: laguna */}
      {/* <Section id="project" tone="lagoon" tint="blue" bubbles={9} seed={6} className="pb-28 pt-20 sm:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Heading eyebrow="Karya" title="Projects" />
          </div>
          <Link href="/projects" className="text-sm font-semibold text-sea-blue-dark hover:underline">
            Detail Project →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {projects.slice(0, 4).map((p) => (
            <ProjectCard key={p.slug} {...p} />
          ))}
        </div>
      </Section> */}

      <Section id="project" tone="twilight" decor={<TwilightDecor />} bubbles={5} seed={6} className="pb-28 pt-20 sm:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200">Karya</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Projects</h2>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-cyan-200/25 bg-white/5 px-3 py-1 text-xs font-medium text-cyan-100">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 motion-safe:animate-pulse" />
                Gerakkan kursor sebagai senter penyelam
            </p>
            </div>
            <Link href="/projects" className="text-sm font-semibold text-cyan-200 hover:underline">
            Detail Project →
            </Link>
        </div>
        <div className="mt-12 grid gap-7 sm:grid-cols-2">
            {projects.slice(0, 4).map((p, i) => (
            <DiveCard key={p.slug} {...p} index={i} />
            ))}
        </div>
        </Section>

      {/* SERTIFIKAT & achievements: terumbu karang */}
      <Section id="achievements" tone="coral" tint="pink" bubbles={8} seed={8} className="pb-28 pt-20 sm:pt-28">
        <Heading eyebrow="Pencapaian" title="Achievements & Certificates" />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {[
            ...achievements.map((a) => ({ ...a, kind: "achievements" as const })),
            ...certificates.map((c) => ({ ...c, kind: "certificates" as const })),
          ].map((c) => (
            <TiltCard key={c.title} max={5}>
              <a
                // href={c.file}
                target="_blank"
                rel="noreferrer"
                className="flex h-full items-start gap-4 rounded-2xl border border-white/80 bg-white/75 p-5 shadow-[0_12px_30px_-18px_rgba(200,70,110,0.4)] backdrop-blur"
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-lg ${
                    c.kind === "achievements" ? "bg-amber-100 text-amber-600" : "bg-sky-100 text-sky-600"
                  }`}
                >
                  {c.kind === "achievements" ? <FaTrophy /> : <FaAward />}
                </span>
                <span>
                  <span className="block text-sm font-semibold leading-snug">{c.title}</span>
                  <span className="mt-1 block text-xs text-sea-ink/60">
                    {c.issuer} · {c.period}
                  </span>
                </span>
              </a>
            </TiltCard>
          ))}
        </div>
      </Section>

      {/* KONTAK: laut dalam */}
      <Section id="kontak" tone="deep" tint="blue" stars bubbles={7} seed={10} className="pb-10 pt-16 sm:pt-24">
        <ContactCTA />
      </Section>
    </>
  );
}
