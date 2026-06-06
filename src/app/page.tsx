import Link from "next/link";

const PHASE_1_PREVIEW = [
  { week: 1, title: "Stir Fry", technique: "Knife Skills", slug: "stir-fry" },
  { week: 2, title: "Chicken Thighs + Pan Sauce", technique: "Heat Control", slug: "chicken-thighs-pan-sauce" },
  { week: 3, title: "Mushroom Pasta", technique: "Maillard Reaction", slug: "mushroom-pasta" },
  { week: 5, title: "Carbonara", technique: "Emulsification", slug: "carbonara" },
  { week: 6, title: "Fried Chicken", technique: "Deep Frying", slug: "fried-chicken" },
  { week: 7, title: "French Omelette", technique: "Egg Mastery", slug: "french-omelette" },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="max-w-4xl mx-auto px-6 pt-24 pb-20">
        <div className="mb-6">
          <span className="font-body text-xs tracking-widest uppercase text-muted">
            A structured culinary education
          </span>
        </div>
        <h1 className="font-display text-7xl md:text-8xl font-light italic text-ink leading-none mb-8">
          L&apos;Ardoise
        </h1>
        <p className="font-body text-xl text-muted max-w-xl leading-relaxed mb-4">
          One session per weekend. One major technique per session. 52 weekends to build
          a complete culinary vocabulary — from knife skills to fermentation to signature dishes.
        </p>
        <p className="font-handwritten text-2xl text-accent/80 mb-12">
          Week by week. Dish by dish.
        </p>
        <div className="flex items-center gap-6">
          <Link
            href="/curriculum"
            className="font-body text-sm tracking-widest uppercase px-6 py-3 bg-ink text-paper hover:bg-accent transition-colors"
          >
            View Curriculum
          </Link>
          <Link
            href="/recipes/stir-fry"
            className="font-body text-sm tracking-widest uppercase text-muted hover:text-ink transition-colors underline underline-offset-4"
          >
            Week 1 →
          </Link>
        </div>
      </div>

      {/* Phase 1 preview */}
      <div className="max-w-4xl mx-auto px-6 pb-24">
        <div className="border-t border-ink/10 pt-12">
          <div className="flex items-baseline justify-between mb-8">
            <div>
              <span className="font-body text-xs tracking-widest uppercase text-muted block mb-2">
                Where we begin
              </span>
              <h2 className="font-display text-4xl italic font-light text-ink">
                Phase 1 — Foundations
              </h2>
            </div>
            <Link
              href="/curriculum"
              className="font-body text-sm text-muted hover:text-ink transition-colors hidden md:block"
            >
              All 4 phases →
            </Link>
          </div>

          <div className="divide-y divide-ink/5">
            {PHASE_1_PREVIEW.map((item) => (
              <Link
                key={item.week}
                href={`/recipes/${item.slug}`}
                className="group flex items-center gap-6 py-4 hover:bg-paper/50 transition-colors -mx-2 px-2"
              >
                <span className="font-body text-xs tracking-widest uppercase text-muted/60 w-12 shrink-0">
                  Wk {item.week}
                </span>
                <span className="font-display text-xl italic text-ink group-hover:text-accent transition-colors flex-1">
                  {item.title}
                </span>
                <span className="font-body text-sm text-muted hidden md:block">
                  {item.technique}
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-ink/5">
            <Link
              href="/curriculum"
              className="font-body text-sm text-muted hover:text-ink transition-colors md:hidden"
            >
              All 4 phases →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
