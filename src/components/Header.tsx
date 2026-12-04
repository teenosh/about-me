"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Обо мне" },
  { href: "/projects", label: "Проекты" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <div className="sticky top-0 z-10 border-b-2 border-flag bg-space text-papaya">
      <nav
        aria-label="Навигация по сайту"
        className="mx-auto w-full max-w-5xl px-5 sm:px-8"
      >
        <ul className="flex gap-6 sm:gap-8">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={`block border-b-4 py-3.5 font-medium transition-colors ${
                    active
                      ? "border-flag"
                      : "border-transparent text-steel hover:text-papaya"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
