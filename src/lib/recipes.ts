import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { RecipeFrontmatter, Recipe } from "./types";

const RECIPES_DIR = path.join(process.cwd(), "src/content/recipes");

export function getRecipeSlugs(): string[] {
  return fs
    .readdirSync(RECIPES_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getRecipeBySlug(slug: string): Recipe {
  const filePath = path.join(RECIPES_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return {
    ...(data as RecipeFrontmatter),
    content,
  };
}

export function getAllRecipes(): Recipe[] {
  return getRecipeSlugs()
    .map((slug) => getRecipeBySlug(slug))
    .sort((a, b) => {
      if (a.phase !== b.phase) return a.phase - b.phase;
      return a.week - b.week;
    });
}
