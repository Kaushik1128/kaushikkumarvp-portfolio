import { education } from "@/data/education";

export function Education() {
  return (
    <section id="education" className="scroll-mt-20 border-t border-zinc-900 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-12 text-sm font-medium uppercase tracking-widest text-cyan-400">
          Education
        </h2>
        <ul className="space-y-8">
          {education.map((e) => (
            <li
              key={e.degree + e.institution}
              className="grid gap-2 border-l border-zinc-800 pl-6 md:grid-cols-[200px_1fr] md:gap-8"
            >
              <p className="font-mono text-sm text-zinc-500">{e.period}</p>
              <div>
                <h3 className="text-lg font-semibold text-zinc-100">{e.degree}</h3>
                <p className="mt-0.5 text-sm text-cyan-300">
                  {e.institution} <span className="text-zinc-500">· {e.location}</span>
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">
                  {e.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
