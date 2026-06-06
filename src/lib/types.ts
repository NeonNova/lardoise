export type Difficulty = "beginner" | "intermediate" | "advanced";

export type RecipeFrontmatter = {
  title: string;
  slug: string;
  phase: number;
  week: number;
  difficulty: Difficulty;
  prepTime: string;
  cookTime: string;
  servings: number;
  skills: string[];
  techniques: string[];
  heroImage?: string;
  summary: string;
};

export type Recipe = RecipeFrontmatter & {
  content: string;
};
