import Link from "next/link";
import { getAllRecipes } from "@/lib/recipes";
import { Recipe } from "@/lib/types";

type TechniqueGroup = {
  technique: string;
  recipes: Recipe[];
};

export default function TechniquesPage() {
  const allRecipes = getAllRecipes();

  // Build technique → recipes map
  const techniqueMap = new Map<string, Recipe[]>();
  for (const recipe of allRecipes) {
    for (const technique of recipe.techniques) {
      const existing = techniqueMap.get(technique) ?? [];
      techniqueMap.set(technique, [...existing, recipe]);
    }
  }

  // Sort alphabetically
  const groups: TechniqueGroup[] = Array.from(techniqueMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([technique, recipes]) => ({ technique, recipes }));

  // Group by first letter
  const byLetter = groups.reduce<Record<string, TechniqueGroup[]>>((acc, group) => {
    const letter = group.technique[0].toUpperCase();
    acc[letter] = [...(acc[letter] ?? []), group];
    return acc;
  }, {});

  const letters = Object.keys(byLetter).sort();

  return (
    <main className="min-h-screen">
      <div className="max-w-5xl mx-auto px-6 pt-20 pb-12">
        <p className="font-body text-xs tracking-widest uppercase text-muted mb-6">Reference</p>
        <h1 className="font-display text-7xl md:text-8xl italic font-light text-ink leading-none mb-6">
          Techniques
        </h1>
        <p className="font-body text-lg text-muted max-w-2xl leading-relaxed">
          Every technique in the curriculum, cross-referenced to the recipes that teach it.
          A living index of what you are learning to do.
        </p>
      </div>

      {/* Letter index */}
      <div className="max-w-5xl mx-auto px-6 mb-12">
        <div className="flex flex-wrap gap-3">
          {letters.map((letter) => (
            <a
              key={letter}
              href={`#letter-${letter}`}
              className="font-display text-lg italic text-muted hover:text-accent transition-colors"
            >
              {letter}
            </a>
          ))}
        </div>
      </div>

      {/* Techniques list */}
      <div className="max-w-5xl mx-auto px-6 pb-24">
        {letters.map((letter) => (
          <section key={letter} id={`letter-${letter}`} className="mb-16">
            <div className="border-b border-ink/10 mb-8 pb-2">
              <span className="font-display text-5xl italic font-light text-ink/30">{letter}</span>
            </div>
            <div className="space-y-10">
              {byLetter[letter].map((group) => (
                <div key={group.technique}>
                  <h2 className="font-display text-3xl italic font-light text-ink mb-4">
                    {group.technique}
                  </h2>
                  <div className="flex flex-wrap gap-3">
                    {group.recipes.map((recipe) => (
                      <Link
                        key={recipe.slug}
                        href={`/recipes/${recipe.slug}`}
                        className="group flex items-center gap-2"
                      >
                        <span className="font-body text-xs tracking-widest uppercase text-muted/60 group-hover:text-accent transition-colors">
                          P{recipe.phase} W{recipe.week}
                        </span>
                        <span className="font-body text-sm text-ink group-hover:text-accent transition-colors">
                          {recipe.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
