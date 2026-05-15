import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-zinc-900 py-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {site.shortName}.</p>
        <p>
          Built with Next.js & Tailwind ·{" "}
          <a
            href="https://github.com/Kaushik1128/kaushikkumarvp-portfolio"
            target="_blank"
            rel="noopener"
            className="underline-offset-4 hover:text-zinc-300 hover:underline"
          >
            Source on GitHub
          </a>
        </p>
      </div>
    </footer>
  );
}
