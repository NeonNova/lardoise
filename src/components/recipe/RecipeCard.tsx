import Image from "next/image";
import Link from "next/link";
import { Recipe } from "@/lib/types";

type Props = { recipe: Recipe };

export function RecipeCard({ recipe }: Props) {
  return (
    <Link href={`/recipes/${recipe.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden mb-4 bg-paper">
        {recipe.image ? (
          <Image
            src={recipe.image}
            alt={recipe.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-display italic text-muted text-lg">
              {recipe.title}
            </span>
          </div>
        )}
        <div className="absolute top-3 left-3">
          <span className="font-body text-xs tracking-widest uppercase bg-background/80 backdrop-blur-sm px-2 py-1 text-ink">
            {recipe.type === "dessert" ? "Dessert" : "Main"}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2 mb-2">
        <span className="font-body text-xs tracking-widest uppercase text-muted">
          Phase {recipe.phase} · Week {recipe.week}
        </span>
        {recipe.cuisine && (
          <span className="font-body text-xs text-muted/60">· {recipe.cuisine}</span>
        )}
      </div>
      <h3 className="font-display text-2xl italic text-ink group-hover:text-accent transition-colors leading-tight mb-1">
        {recipe.title}
      </h3>
      {recipe.techniques[0] && (
        <p className="font-body text-sm text-muted">{recipe.techniques[0]}</p>
      )}
    </Link>
  );
}
