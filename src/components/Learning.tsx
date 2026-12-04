import Section from "./Section";
import { goals } from "@/data/content";

export default function Learning() {
  return (
    <Section title="Чему хочу научиться">
      <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {goals.map((g) => (
          <li key={g.title} className="border-l-4 border-steel pl-5">
            <h3 className="font-display text-base font-semibold sm:text-lg">
              {g.title}
            </h3>
            <p className="mt-2 leading-relaxed">{g.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
