import { profile } from "@/lib/data";

// Ajakan menghubungi, dipakai di section gelap (laut dalam).
export default function ContactCTA() {
  return (
    <div className="mx-auto flex min-h-[420px] max-w-2xl flex-col items-center justify-center py-16 text-center text-white">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">Contact</p>
      <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
        Let's talk and create something neat.
      </h2>
      <p className="mt-5 max-w-md text-base leading-relaxed text-white/75">
        Open to internship, job, or collaboration opportunities. Send an email, and I usually respond
        within one to two days.
      </p>

      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-sea-deep transition hover:-translate-y-0.5 hover:bg-sky-50"
        >
          {profile.email}
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-white/35 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
        >
          LinkedIn
        </a>
        <a
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-white/35 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
        >
          Download CV
        </a>
      </div>
    </div>
  );
}
