import { getAllRecipes } from "@/lib/recipes";
import { RecipeCard } from "@/components/recipe/RecipeCard";

type Props = {
  searchParams: Promise<{ phase?: string }>;
};

const PHASES = [
  { value: "", label: "All" },
  { value: "1", label: "Phase 1 · Foundations" },
  { value: "2", label: "Phase 2 · Systems" },
  { value: "3", label: "Phase 3 · Precision" },
  { value: "4", label: "Phase 4 · Creativity" },
];

export default async function RecipesPage({ searchParams }: Props) {
  const { phase } = await searchParams;
  const allRecipes = getAllRecipes();
  const filtered = phase
    ? allRecipes.filter((r) => r.phase === parseInt(phase))
    : allRecipes;

  return (
    <main className="min-h-screen">
      {/* Header */}
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-12">
        <p className="font-body text-xs tracking-widest uppercase text-muted mb-6">
          The Kitchen
        </p>
        <h1 className="font-display text-7xl md:text-8xl italic font-light text-ink leading-none mb-6">
          Recipes
        </h1>
        <p className="font-body text-lg text-muted max-w-2xl leading-relaxed">
          Every dish, every technique, every weekend. Organised by phase — from foundations
          through creativity.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="max-w-6xl mx-auto px-6 mb-12">
        <div className="flex flex-wrap gap-2 border-b border-ink/10 pb-4">
          {PHASES.map((p) => {
            const isActive = (phase ?? "") === p.value;
            return (
              <a
                key={p.value}
                href={p.value ? `/recipes?phase=${p.value}` : "/recipes"}
                className={`font-body text-sm px-4 py-2 transition-colors ${
                  isActive
                    ? "bg-ink text-paper"
                    : "text-muted hover:text-ink border border-ink/20 hover:border-ink/60"
                }`}
              >
                {p.label}
              </a>
            );
          })}
        </div>
      </div>

      {/* Count */}
      <div className="max-w-6xl mx-auto px-6 mb-8">
        <p className="font-body text-sm text-muted">
          {filtered.length} {filtered.length === 1 ? "recipe" : "recipes"}
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-6 pb-24">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
            {filtered.map((recipe) => (
              <RecipeCard key={recipe.slug} recipe={recipe} />
            ))}
          </div>
        ) : (
          <p className="font-display text-2xl italic text-muted">No recipes found.</p>
        )}
      </div>
    </main>
  );
}
