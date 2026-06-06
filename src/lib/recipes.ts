import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { RecipeFrontmatter, Recipe } from "./types";

const RECIPES_DIR = path.join(process.cwd(), "src/content/recipes");

export function getRecipeSlugs(): string[] {
  if (!fs.existsSync(RECIPES_DIR)) return [];
  return fs
    .readdirSync(RECIPES_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getRecipeBySlug(slug: string): Recipe | null {
  const filePath = path.join(RECIPES_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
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
    .filter((r): r is Recipe => r !== null)
    .sort((a, b) => {
      if (a.phase !== b.phase) return a.phase - b.phase;
      return a.week - b.week;
    });
}

export function getRecipesByPhase(phase: number): Recipe[] {
  return getAllRecipes().filter((r) => r.phase === phase);
}

export function getRecipesBySession(session: number): Recipe[] {
  return getAllRecipes().filter((r) => r.week === session);
}
