import { site } from "@/data/site";
import {
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "./Icons";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-zinc-900 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-6 text-sm font-medium uppercase tracking-widest text-cyan-400">
          Contact
        </h2>
        <p className="mb-10 max-w-xl text-balance text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
          Open to ML / AI Engineer roles. The fastest way to reach me is email.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-300"
          >
            <MailIcon className="size-4" />
            {site.email}
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800/60"
          >
            <LinkedInIcon className="size-4" />
            LinkedIn
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800/60"
          >
            <GitHubIcon className="size-4" />
            GitHub
          </a>
          <a
            href={site.resume}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800/60"
          >
            <DownloadIcon className="size-4" />
            Download résumé
          </a>
        </div>
      </div>
    </section>
  );
}
