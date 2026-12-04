import Section from "./Section";
import { interests } from "@/data/content";

export default function Interests() {
  return (
    <Section title="Что меня драйвит" className="bg-flag text-papaya">
      <div className="max-w-3xl space-y-5 text-xl leading-snug sm:text-2xl">
        {interests.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </Section>
  );
}
