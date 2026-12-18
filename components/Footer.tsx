import { profile } from "@/lib/data";
import Wave from "@/components/ui/Wave";

export default function Footer() {
  return (
    <footer className="relative bg-sea-deep text-white/70">
      <Wave className="text-sea-deep" />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/10 px-5 py-8 text-sm sm:flex-row sm:px-8">
        <p>© 2026 {profile.name}</p>
        <div className="flex gap-5">
          <a href={`mailto:${profile.email}`} className="transition hover:text-white">
            Email
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-white"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
