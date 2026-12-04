"use client";

import { useRef } from "react";
import type { Project } from "@/data/content";

// Максимальный наклон карточки в градусах
const MAX_TILT = 7;

export default function ProjectCard({ project: p }: { project: Project }) {
  const ref = useRef<HTMLElement>(null);

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    const el = ref.current;
    // Наклон только для мыши и только если пользователь не отключил анимации
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width; // 0 слева, 1 справа
    const y = (e.clientY - rect.top) / rect.height; // 0 сверху, 1 снизу

    // Край карточки под курсором слегка «вдавливается»
    const rotateY = (x - 0.5) * 2 * MAX_TILT;
    const rotateX = (0.5 - y) * 2 * MAX_TILT;

    el.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  }

  function handlePointerLeave() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <article
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="flex flex-col rounded-2xl border-2 border-space bg-white/40 p-6 shadow-[6px_6px_0_0_#c1121f] transition-transform duration-200 ease-out will-change-transform sm:p-7"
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
  );
}
