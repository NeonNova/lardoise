import Link from "next/link";

export default function HomePage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <div className="mb-6">
        <span className="font-body text-xs tracking-widest uppercase text-muted">
          A structured culinary education
        </span>
      </div>
      <h1 className="font-display text-7xl md:text-8xl font-light italic text-ink leading-none mb-8">
        L&apos;Ardoise
      </h1>
      <p className="font-body text-xl text-muted max-w-xl leading-relaxed mb-12">
        One meal a week. Every weekend. 52 dishes. A complete culinary education
        built from the ground up.
      </p>
      <div className="flex items-center gap-6">
        <Link
          href="/curriculum"
          className="font-body text-sm tracking-widest uppercase px-6 py-3 bg-ink text-paper hover:bg-accent transition-colors"
        >
          View Curriculum
        </Link>
        <Link
          href="/recipes/roast-chicken"
          className="font-body text-sm tracking-widest uppercase text-muted hover:text-ink transition-colors underline underline-offset-4"
        >
          First Dish →
        </Link>
      </div>
    </div>
  );
}
