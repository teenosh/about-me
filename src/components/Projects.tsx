import ProjectCard from "./ProjectCard";
import Section from "./Section";
import { projects } from "@/data/content";

export default function Projects() {
  return (
    <Section title="Проекты" titleAs="h1">
      <div className="grid gap-8 md:grid-cols-2 md:gap-10">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </Section>
  );
}
