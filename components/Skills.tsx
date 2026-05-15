import { skills } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-zinc-900 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="mb-12 text-sm font-medium uppercase tracking-widest text-cyan-400">
          Skills
        </h2>
        <div className="space-y-7">
          {skills.map((group) => (
            <div
              key={group.category}
              className="grid gap-4 md:grid-cols-[220px_1fr] md:items-baseline"
            >
              <h3 className="text-sm font-medium text-zinc-200">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-zinc-800 bg-zinc-900/60 px-2.5 py-1 text-sm text-zinc-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
