import Link from "next/link";
import { contacts, profile } from "@/data/content";

const base =
  "rounded-full px-6 py-3 font-semibold transition-colors";
const primary = `${base} bg-flag text-papaya hover:bg-lava`;
const outline = `${base} border-2 border-steel text-papaya hover:bg-steel hover:text-space`;

export default function Hero() {
  return (
    <section className="bg-space text-papaya">
      <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-28">
        <h1 className="font-display text-4xl font-bold leading-[1.1] sm:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-4 font-display text-lg text-steel sm:text-2xl">
          @{profile.nick}
        </p>

        <div className="mt-10 max-w-2xl border-l-4 border-flag pl-5 sm:mt-14">
          <p className="text-lg font-medium sm:text-xl">{profile.study}</p>
          <p className="mt-3 text-base leading-relaxed text-papaya/85 sm:text-lg">
            {profile.intro}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3 sm:mt-14">
          {contacts.map((c) =>
            c.href.startsWith("/") && !c.href.endsWith(".pdf") ? (
              <Link key={c.label} href={c.href} className={primary}>
                {c.label}
              </Link>
            ) : (
              <a
                key={c.label}
                href={c.href}
                {...(c.href.startsWith("http") || c.href.endsWith(".pdf")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className={outline}
              >
                {c.label}
              </a>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
