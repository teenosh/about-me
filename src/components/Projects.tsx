import Section from "./Section";
import { projects } from "@/data/content";

export default function Projects() {
  return (
    <Section title="Проекты" titleAs="h1">
      <div className="grid gap-8 md:grid-cols-2 md:gap-10">
        {projects.map((p) => (
          <article
            key={p.title}
            className="flex flex-col rounded-2xl border-2 border-space bg-white/40 p-6 shadow-[6px_6px_0_0_#c1121f] sm:p-7"
          >
            <h2 className="font-display text-lg font-semibold leading-snug sm:text-xl">
              {p.title}
            </h2>
            {p.status && (
              <p className="mt-3 w-fit rounded-full bg-steel px-3 py-1 text-sm font-medium text-space">
                {p.status}
              </p>
            )}
            <p className="mt-4 leading-relaxed">{p.description}</p>
            <p className="mt-4 text-sm font-medium text-lava">{p.role}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li
                  key={s}
                  className="rounded-full bg-space px-3 py-1 text-sm text-papaya"
                >
                  {s}
                </li>
              ))}
            </ul>
            {p.links && (
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-fit border-b-2 border-flag pb-0.5 font-semibold text-flag transition-colors hover:text-lava"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
