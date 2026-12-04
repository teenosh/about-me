import Link from "next/link";

const button =
  "rounded-full px-6 py-3 font-semibold transition-colors";

export default function NotFound() {
  return (
    <section className="mx-auto w-full max-w-5xl px-5 py-20 sm:px-8 sm:py-32">
      <p className="font-display text-7xl font-bold text-flag sm:text-9xl">
        404
      </p>
      <h1 className="mt-6 font-display text-2xl font-semibold sm:text-3xl">
        Такой страницы нет
      </h1>
      <p className="mt-4 max-w-md text-lg leading-relaxed">
        Возможно, ссылка устарела или в адресе опечатка.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className={`${button} bg-flag text-papaya hover:bg-lava`}
        >
          На главную
        </Link>
        <Link
          href="/projects"
          className={`${button} border-2 border-space hover:bg-space hover:text-papaya`}
        >
          К проектам
        </Link>
      </div>
    </section>
  );
}
