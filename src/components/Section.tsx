type Props = {
  title: string;
  children: React.ReactNode;
  className?: string;
  titleAs?: "h1" | "h2";
};

export default function Section({
  title,
  children,
  className = "",
  titleAs: Heading = "h2",
}: Props) {
  return (
    <section className={className}>
      <div className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <Heading className="font-display text-2xl font-semibold sm:text-3xl">
          {title}
        </Heading>
        <div className="mt-8 sm:mt-12">{children}</div>
      </div>
    </section>
  );
}
