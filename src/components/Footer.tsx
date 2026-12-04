import { aiNote } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-space text-steel">
      <div className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8">
        <p className="max-w-2xl text-sm leading-relaxed">{aiNote}</p>
      </div>
    </footer>
  );
}
