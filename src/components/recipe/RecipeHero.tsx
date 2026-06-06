import { RecipeFrontmatter } from "@/lib/types";

type Props = { recipe: RecipeFrontmatter };

export function RecipeHero({ recipe }: Props) {
  return (
    <div className="max-w-4xl mx-auto px-6 pt-16 pb-12">
      <div className="mb-4 flex items-center gap-3">
        <span className="font-body text-xs tracking-widest uppercase text-muted">
          Phase {recipe.phase}
        </span>
        <span className="text-muted/40">·</span>
        <span className="font-body text-xs tracking-widest uppercase text-muted">
          Week {recipe.week}
        </span>
        <span className="text-muted/40">·</span>
        <span className="font-body text-xs tracking-widest uppercase text-accent capitalize">
          {recipe.difficulty}
        </span>
      </div>
      <h1 className="font-display text-6xl md:text-7xl font-light italic text-ink leading-none mb-6">
        {recipe.title}
      </h1>
      <p className="font-body text-lg text-muted max-w-2xl leading-relaxed">
        {recipe.summary}
      </p>
    </div>
  );
}
