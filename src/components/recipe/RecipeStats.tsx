import { RecipeFrontmatter } from "@/lib/types";

type Props = { recipe: RecipeFrontmatter };

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-body text-xs tracking-widest uppercase text-muted">{label}</span>
      <span className="font-display text-2xl text-ink capitalize">{value}</span>
    </div>
  );
}

export function RecipeStats({ recipe }: Props) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-8 border-y border-ink/10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <Stat label="Prep" value={recipe.prepTime} />
        <Stat label="Cook" value={recipe.cookTime} />
        <Stat label="Serves" value={recipe.servings} />
        <Stat label="Difficulty" value={recipe.difficulty} />
      </div>
    </div>
  );
}
