import Section from "./Section";
import { stack } from "@/data/content";

export default function Stack() {
  return (
    <Section title="Чем работаю">
      <dl className="grid gap-8 sm:grid-cols-2">
        {stack.map((g) => (
          <div key={g.group}>
            <dt className="font-display text-sm font-semibold text-flag">
              {g.group}
            </dt>
            <dd className="mt-3 flex flex-wrap gap-2">
              {g.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border-2 border-space px-3 py-1 text-sm font-medium"
                >
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
