import Image from "next/image";
import { site } from "@/data/site";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-zinc-900 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-12 text-sm font-medium uppercase tracking-widest text-cyan-400">
          About
        </h2>
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:items-start">
          <div className="space-y-5 text-lg leading-relaxed text-zinc-300">
            {site.bio.map((p, i) => (
              <p key={i} className={i === site.bio.length - 1 ? "text-cyan-300" : undefined}>
                {p}
              </p>
            ))}
          </div>
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">
            <Image
              src="/profile.jpg"
              alt={`Portrait of ${site.name}`}
              fill
              sizes="(min-width: 768px) 36vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
