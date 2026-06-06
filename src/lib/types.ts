export type Difficulty = "beginner" | "intermediate" | "advanced";
export type RecipeType = "main" | "dessert";

export type Ingredient = {
  amount: string;
  unit: string;
  item: string;
  note?: string;
};

export type RecipeFrontmatter = {
  title: string;
  slug: string;
  phase: number;
  week: number;
  type: RecipeType;
  difficulty: Difficulty;
  prepTime: string;
  cookTime: string;
  servings: number;
  skills: string[];
  techniques: string[];
  image: string;
  cuisine?: string;
  summary: string;
};

export type Recipe = RecipeFrontmatter & { content: string };

export type ChallengeWeek = {
  phase: number;
  week: number;
  title: string;
  anchor: string;
  objectives: string[];
  prompt: string;
};

export type PhaseInfo = {
  number: number;
  name: string;
  months: string;
  goal: string;
  weeks: number[];
};
