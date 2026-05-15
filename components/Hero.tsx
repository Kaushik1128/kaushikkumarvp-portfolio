import Link from "next/link";
import { site } from "@/data/site";
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  DownloadIcon,
} from "./Icons";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-65px)] items-center overflow-hidden"
    >
      {/* Subtle radial accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 30% 30%, rgba(34,211,238,0.10), transparent 60%), radial-gradient(ellipse 50% 40% at 80% 70%, rgba(99,102,241,0.08), transparent 60%)",
        }}
      />
      <div className="mx-auto w-full max-w-5xl px-6 py-24">
        <p className="mb-5 text-sm font-medium tracking-widest text-cyan-400 uppercase">
          {site.title}
        </p>
        <h1 className="text-balance text-5xl font-semibold tracking-tight text-zinc-50 sm:text-6xl md:text-7xl">
          {site.name}
        </h1>
        <p className="mt-6 flex items-center gap-2 text-sm text-zinc-400">
          <MapPinIcon className="size-4" />
          {site.location}
        </p>
        <p className="mt-8 max-w-2xl text-balance text-lg leading-relaxed text-zinc-300 sm:text-xl">
          {site.tagline}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="#projects"
            className="rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-300"
          >
            View projects
          </Link>
          <a
            href={site.resume}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/40 px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800/60"
          >
            <DownloadIcon className="size-4" />
            Resume
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener"
            aria-label="GitHub"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/40 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800/60"
          >
            <GitHubIcon className="size-4" />
            GitHub
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/40 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800/60"
          >
            <LinkedInIcon className="size-4" />
            LinkedIn
          </a>
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/40 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800/60"
          >
            <MailIcon className="size-4" />
            Email
          </a>
        </div>
      </div>
    </section>
  );
}
