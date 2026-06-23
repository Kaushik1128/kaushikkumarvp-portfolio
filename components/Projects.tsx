import { projects, type Project } from "@/data/projects";
import { ExternalLinkIcon, GitHubIcon, YouTubeIcon } from "./Icons";

const statusLabel: Record<Project["status"], string> = {
  live: "Live demo",
  "open-source": "Open source",
  "demo-only": "Video demo",
  private: "Private code",
};

const statusClass: Record<Project["status"], string> = {
  live: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  "open-source": "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  "demo-only": "bg-violet-500/15 text-violet-300 border-violet-500/30",
  private: "bg-zinc-500/15 text-zinc-300 border-zinc-500/30",
};

function linkIcon(url: string) {
  if (url.includes("github.com")) return <GitHubIcon className="size-4" />;
  if (url.includes("youtube.com") || url.includes("youtu.be"))
    return <YouTubeIcon className="size-4" />;
  return <ExternalLinkIcon className="size-4" />;
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-colors hover:border-zinc-700 hover:bg-zinc-900/70">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-zinc-100">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-zinc-500">{project.period}</p>
        </div>
        <span
          className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-medium ${statusClass[project.status]}`}
        >
          {statusLabel[project.status]}
        </span>
      </div>

      <p className="mb-4 text-sm font-medium text-cyan-300">{project.tagline}</p>

      <p className="mb-5 text-[15px] leading-relaxed text-zinc-300">
        {project.summary}
      </p>

      {project.highlights && project.highlights.length > 0 && (
        <ul className="mb-5 space-y-1.5 text-sm text-zinc-400">
          {project.highlights.map((h, i) => (
            <li key={i} className="flex gap-2">
              <span aria-hidden className="mt-1.5 inline-block size-1 shrink-0 rounded-full bg-cyan-400" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mb-5 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-xs text-zinc-400"
          >
            {s}
          </span>
        ))}
      </div>

      {project.links.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener"
              className={
                link.primary
                  ? "inline-flex items-center gap-2 rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-300"
                  : "inline-flex items-center gap-2 rounded-full border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-100 transition-colors hover:border-zinc-500 hover:bg-zinc-800/60"
              }
            >
              {linkIcon(link.url)}
              {link.label}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-20 border-t border-zinc-900 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-3 text-sm font-medium uppercase tracking-widest text-cyan-400">
          Projects
        </h2>
        <p className="mb-12 max-w-2xl text-zinc-400">
          Seven projects across agentic RAG, production MLOps, computer vision,
          tabular ML, time-series forecasting, applied AI, and embedded ML — each
          shipped as a working system, not just a model.
        </p>
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
