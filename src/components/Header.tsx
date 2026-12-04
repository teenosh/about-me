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
                  className={`group relative block py-3.5 font-medium transition-all duration-200 motion-reduce:transition-none ${
                    active
                      ? "text-papaya"
                      : "text-steel hover:-translate-y-0.5 hover:text-papaya motion-reduce:hover:translate-y-0"
                  }`}
                >
                  {l.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-1 origin-left transition-transform duration-300 ease-out motion-reduce:transition-none ${
                      active
                        ? "scale-x-100 bg-flag"
                        : "scale-x-0 bg-steel group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
