import { getRecipeBySlug, getRecipeSlugs } from "@/lib/recipes";
import { MDXRemote } from "next-mdx-remote/rsc";
import { RecipeHero } from "@/components/recipe/RecipeHero";
import { RecipeStats } from "@/components/recipe/RecipeStats";
import { RecipeSkills } from "@/components/recipe/RecipeSkills";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getRecipeSlugs().map((slug) => ({ slug }));
}

export default async function RecipePage({ params }: Props) {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);

  if (!recipe) notFound();

  return (
    <article className="min-h-screen bg-background">
      <RecipeHero recipe={recipe} />
      <RecipeStats recipe={recipe} />
      <RecipeSkills skills={recipe.skills} techniques={recipe.techniques} />

      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="prose prose-stone prose-lg max-w-none
          prose-headings:font-display prose-headings:font-light
          prose-h2:not-italic prose-h3:not-italic
          prose-p:font-body prose-p:text-ink/80 prose-p:leading-relaxed
          prose-strong:text-ink prose-strong:font-medium
          prose-li:font-body prose-li:text-ink/80
          prose-h2:text-3xl prose-h2:text-ink prose-h2:mt-12 prose-h2:mb-4
          prose-h3:text-xl prose-h3:text-ink/90 prose-h3:mt-8">
          <MDXRemote source={recipe.content} />
        </div>
      </div>
    </article>
  );
}
