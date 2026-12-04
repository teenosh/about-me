import type { Metadata } from "next";
import Projects from "@/components/Projects";

export const metadata: Metadata = {
  title: "Проекты | Болат Бекжан",
  description:
    "Бэкенд на Java Spring Boot и NestJS, дипломный проект с ИИ для eVTOL и игры на Unity.",
};

export default function ProjectsPage() {
  return <Projects />;
}
