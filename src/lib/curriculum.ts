import { ChallengeWeek, PhaseInfo } from "./types";

export const PHASES: PhaseInfo[] = [
  {
    number: 1,
    name: "Foundations",
    months: "Months 1–2",
    goal: "Learn fundamental techniques: knife skills, heat control, Maillard reaction, emulsions, deep frying, egg mastery.",
    weeks: [1, 2, 3, 4, 5, 6, 7, 8],
  },
  {
    number: 2,
    name: "Systems",
    months: "Months 3–4",
    goal: "Build systems thinking: extraction, starch management, flavour balance, dough, folding, dry heat.",
    weeks: [9, 10, 11, 12, 13, 14, 15, 16],
  },
  {
    number: 3,
    name: "Precision",
    months: "Months 5–6",
    goal: "Develop precision: delicate proteins, layering, fermentation, wok hei, compound broths, enriched doughs.",
    weeks: [17, 18, 19, 20, 21, 22, 23, 24],
  },
  {
    number: 4,
    name: "Creativity",
    months: "Months 7–12",
    goal: "Express personal cooking: Indian mastery, global cuisines, signature dish development, dinner party hosting.",
    weeks: [25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52],
  },
];

export const CHALLENGE_WEEKS: ChallengeWeek[] = [
  {
    phase: 1,
    week: 4,
    title: "Challenge Week 1",
    anchor: "Simple 3-component dinner",
    objectives: ["Knife precision", "Browning control", "Heat management"],
    prompt: "Cook a simple 3-component dinner: sautéed vegetables + pan-seared protein + sauce. No recipe — just your skills. Both of you touch every component.",
  },
  {
    phase: 1,
    week: 8,
    title: "Challenge Week 2",
    anchor: "Brunch for a guest",
    objectives: ["Egg mastery", "Sauce construction", "Baked component"],
    prompt: "Design and cook brunch for one guest: eggs (any style), a sauce, and one baked item. Plan the menu before you cook. Time everything to land together.",
  },
  {
    phase: 2,
    week: 12,
    title: "Challenge Week 3",
    anchor: "3-course stock-based meal",
    objectives: ["Stock as base", "Starch management", "Flavour balance"],
    prompt: "Build a 3-course meal where stock is a base component in at least two courses. Starter, main, dessert. Plan on paper first.",
  },
  {
    phase: 2,
    week: 16,
    title: "Challenge Week 4",
    anchor: "Host 2–4 people",
    objectives: ["Timing", "Hosting", "Systems integration"],
    prompt: "Cook a 2-course meal for 2–4 guests using Phase 2 techniques. The challenge is timing — everything must land hot and together. Plan your mise en place.",
  },
  {
    phase: 3,
    week: 24,
    title: "Challenge Week 5",
    anchor: "Restaurant-style plated dish",
    objectives: ["Precision plating", "Component balance", "Refinement"],
    prompt: "Cook one restaurant-style plated dish: protein + sauce + starch + vegetable component. Focus on plating. Take a photo before eating.",
  },
  {
    phase: 4,
    week: 28,
    title: "Challenge Week 6",
    anchor: "Best Indian spread under ₹1,000",
    objectives: ["Technique without recipe", "Budget mastery", "Indian cuisine"],
    prompt: "Cook the best 3-dish Indian spread you can for under ₹1,000. No recipe allowed. Use only what you know. Aditya's father judges.",
  },
  {
    phase: 4,
    week: 32,
    title: "Challenge Week 7",
    anchor: "International dinner party",
    objectives: ["Global technique", "3-course hosting", "Dinner for 4"],
    prompt: "Cook a 3-course international dinner party for 4 people. Choose your own cuisine(s). Write a menu card. Plate properly.",
  },
  {
    phase: 4,
    week: 36,
    title: "Grand Finale",
    anchor: "4-course dinner with written menu",
    objectives: ["Signature cooking", "Full hosting", "Personal expression"],
    prompt: "Cook a 4-course dinner party with a written menu. At least one course must be your own signature dish. This is the end of Year 1.",
  },
];

type SessionEntry = {
  session: number;
  phase: number;
  week: number;
  isChallenge: boolean;
  main?: { title: string; slug: string; technique: string; cuisine?: string };
  dessert?: { title: string; slug: string; technique: string };
  challenge?: ChallengeWeek;
};

export const SESSIONS: SessionEntry[] = [
  // Phase 1 — Foundations
  {
    session: 1, phase: 1, week: 1, isChallenge: false,
    main: { title: "Stir Fry", slug: "stir-fry", technique: "Knife Skills", cuisine: "Chinese" },
    dessert: { title: "Chocolate Chip Cookies", slug: "chocolate-chip-cookies", technique: "Creaming Method" },
  },
  {
    session: 2, phase: 1, week: 2, isChallenge: false,
    main: { title: "Chicken Thighs + Pan Sauce", slug: "chicken-thighs-pan-sauce", technique: "Heat Control & Deglazing", cuisine: "French" },
    dessert: { title: "Muffins", slug: "muffins", technique: "Muffin Method" },
  },
  {
    session: 3, phase: 1, week: 3, isChallenge: false,
    main: { title: "Mushroom Pasta", slug: "mushroom-pasta", technique: "Maillard Reaction", cuisine: "Italian" },
    dessert: { title: "Brownies", slug: "brownies", technique: "Texture Control" },
  },
  {
    session: 4, phase: 1, week: 4, isChallenge: true,
    challenge: CHALLENGE_WEEKS[0],
  },
  {
    session: 5, phase: 1, week: 5, isChallenge: false,
    main: { title: "Carbonara", slug: "carbonara", technique: "Emulsification", cuisine: "Italian" },
    dessert: { title: "Panna Cotta", slug: "panna-cotta", technique: "Gelatin Setting" },
  },
  {
    session: 6, phase: 1, week: 6, isChallenge: false,
    main: { title: "Fried Chicken", slug: "fried-chicken", technique: "Deep Frying", cuisine: "Japanese" },
    dessert: { title: "Donuts", slug: "donuts", technique: "Enriched Dough" },
  },
  {
    session: 7, phase: 1, week: 7, isChallenge: false,
    main: { title: "French Omelette", slug: "french-omelette", technique: "Egg Mastery", cuisine: "French" },
    dessert: { title: "Lemon Bars", slug: "lemon-bars", technique: "Custard Basics" },
  },
  {
    session: 8, phase: 1, week: 8, isChallenge: true,
    challenge: CHALLENGE_WEEKS[1],
  },
  // Phase 2 — Systems
  {
    session: 9, phase: 2, week: 9, isChallenge: false,
    main: { title: "Chicken Stock + Noodle Soup", slug: "chicken-stock-soup", technique: "Extraction", cuisine: "French" },
    dessert: { title: "Cheesecake", slug: "cheesecake", technique: "Water Bath Baking" },
  },
  {
    session: 10, phase: 2, week: 10, isChallenge: false,
    main: { title: "Risotto", slug: "risotto", technique: "Starch Management", cuisine: "Italian" },
    dessert: { title: "Tiramisu", slug: "tiramisu", technique: "Layered Assembly" },
  },
  {
    session: 11, phase: 2, week: 11, isChallenge: false,
    main: { title: "Thai Green Curry", slug: "thai-green-curry", technique: "Flavour Balance", cuisine: "Thai" },
    dessert: { title: "Coconut Panna Cotta", slug: "coconut-panna-cotta", technique: "Gelatin & Coconut Fat" },
  },
  {
    session: 12, phase: 2, week: 12, isChallenge: true,
    challenge: CHALLENGE_WEEKS[2],
  },
  {
    session: 13, phase: 2, week: 13, isChallenge: false,
    main: { title: "Handmade Pasta", slug: "handmade-pasta", technique: "Dough & Gluten", cuisine: "Italian" },
    dessert: { title: "Fruit Tart", slug: "fruit-tart", technique: "Shortcrust & Pastry Cream" },
  },
  {
    session: 14, phase: 2, week: 14, isChallenge: false,
    main: { title: "Momos", slug: "momos", technique: "Folding & Filling", cuisine: "Tibetan" },
    dessert: { title: "Steamed Sponge Cake", slug: "steamed-sponge-cake", technique: "Aeration & Steam" },
  },
  {
    session: 15, phase: 2, week: 15, isChallenge: false,
    main: { title: "Roast Chicken", slug: "roast-chicken", technique: "Dry Heat Roasting", cuisine: "French" },
    dessert: { title: "Apple Crumble", slug: "apple-crumble", technique: "Texture Contrast" },
  },
  {
    session: 16, phase: 2, week: 16, isChallenge: true,
    challenge: CHALLENGE_WEEKS[3],
  },
  // Phase 3 — Precision
  {
    session: 17, phase: 3, week: 17, isChallenge: false,
    main: { title: "Pan-Fried Pomfret", slug: "fish-cookery", technique: "Delicate Proteins", cuisine: "Indian" },
    dessert: { title: "Crème Brûlée", slug: "creme-brulee", technique: "Custard & Brûlée" },
  },
  {
    session: 18, phase: 3, week: 18, isChallenge: false,
    main: { title: "Biryani", slug: "biryani", technique: "Dum Layering", cuisine: "Indian" },
    dessert: { title: "Shahi Tukda", slug: "shahi-tukda", technique: "Syrups & Rabri" },
  },
  {
    session: 19, phase: 3, week: 19, isChallenge: false,
    main: { title: "Neapolitan Pizza", slug: "pizza", technique: "Fermentation", cuisine: "Italian" },
    dessert: { title: "Gelato", slug: "gelato", technique: "Frozen Desserts" },
  },
  {
    session: 20, phase: 3, week: 20, isChallenge: false,
    main: { title: "Wok Stir Fry Masterclass", slug: "wok-stir-fry", technique: "Wok Hei & Velveting", cuisine: "Chinese" },
    dessert: { title: "Chocolate Soufflé", slug: "souffle", technique: "Egg Structure" },
  },
  {
    session: 21, phase: 3, week: 21, isChallenge: false,
    main: { title: "Ramen from Scratch", slug: "ramen", technique: "Compound Broth", cuisine: "Japanese" },
    dessert: { title: "Miso Caramel Tart", slug: "miso-caramel-tart", technique: "Caramel & Fat Emulsion" },
  },
  {
    session: 22, phase: 3, week: 22, isChallenge: false,
    main: { title: "Gua Bao", slug: "bao", technique: "Enriched Fermented Dough", cuisine: "Taiwanese" },
    dessert: { title: "Opera Cake", slug: "opera-cake", technique: "Layered Precision Assembly" },
  },
  {
    session: 23, phase: 3, week: 23, isChallenge: false,
    main: { title: "Korean Fried Chicken", slug: "korean-fried-chicken", technique: "Double-Fry Science", cuisine: "Korean" },
    dessert: { title: "Hotteok", slug: "hotteok", technique: "Filled Dough & Pan-Fry" },
  },
  {
    session: 24, phase: 3, week: 24, isChallenge: true,
    challenge: CHALLENGE_WEEKS[4],
  },
  // Phase 4 — Creativity (Weeks 25–36 have dishes; 37–52 are open calendar)
  {
    session: 25, phase: 4, week: 25, isChallenge: false,
    main: { title: "Dal Makhani", slug: "dal-makhani", technique: "Pressure Cooker & Slow Cook", cuisine: "Indian" },
    dessert: { title: "Gulab Jamun", slug: "gulab-jamun", technique: "Dough & Syrup" },
  },
  {
    session: 26, phase: 4, week: 26, isChallenge: false,
    main: { title: "Rogan Josh", slug: "rogan-josh", technique: "Long Braise & Spice Evolution", cuisine: "Indian" },
    dessert: { title: "Kulfi", slug: "kulfi", technique: "Frozen Dessert Without Churn" },
  },
  {
    session: 27, phase: 4, week: 27, isChallenge: false,
    main: { title: "Chole Bhature", slug: "chole-bhature", technique: "Dough & Tempering", cuisine: "Indian" },
    dessert: { title: "Suji Halwa", slug: "halwa", technique: "Dry Roast & Syrup" },
  },
  {
    session: 28, phase: 4, week: 28, isChallenge: true,
    challenge: CHALLENGE_WEEKS[5],
  },
  {
    session: 29, phase: 4, week: 29, isChallenge: false,
    main: { title: "Lebanese Mezze", slug: "lebanese-mezze", technique: "Blending & Acid Balance", cuisine: "Lebanese" },
    dessert: { title: "Baklava", slug: "baklava", technique: "Phyllo & Syrup" },
  },
  {
    session: 30, phase: 4, week: 30, isChallenge: false,
    main: { title: "Pad Thai", slug: "pad-thai", technique: "Wok Balance of Flavours", cuisine: "Thai" },
    dessert: { title: "Mango Sticky Rice", slug: "mango-sticky-rice", technique: "Coconut Rice Technique" },
  },
  {
    session: 31, phase: 4, week: 31, isChallenge: false,
    main: { title: "Butter Chicken", slug: "butter-chicken", technique: "Complex Sauce Reduction", cuisine: "Indian" },
    dessert: { title: "Churros", slug: "churros", technique: "Choux & Frying" },
  },
  {
    session: 32, phase: 4, week: 32, isChallenge: true,
    challenge: CHALLENGE_WEEKS[6],
  },
  {
    session: 33, phase: 4, week: 33, isChallenge: false,
    main: { title: "Lamb Nihari", slug: "lamb-nihari", technique: "Deep Braise & Long Cook", cuisine: "Indian" },
    dessert: { title: "Madeleines", slug: "madeleines", technique: "Brown Butter & Sponge" },
  },
  {
    session: 34, phase: 4, week: 34, isChallenge: false,
    main: { title: "Ceviche", slug: "ceviche", technique: "Acid Cookery", cuisine: "Peruvian" },
    dessert: { title: "Tres Leches Cake", slug: "tres-leches", technique: "Milk-Soaked Sponge" },
  },
  {
    session: 35, phase: 4, week: 35, isChallenge: false,
    main: { title: "Signature Dish", slug: "stir-fry", technique: "Free Cooking", cuisine: undefined },
  },
  {
    session: 36, phase: 4, week: 36, isChallenge: true,
    challenge: CHALLENGE_WEEKS[7],
  },
  // Weeks 37–52: Open Calendar
  ...Array.from({ length: 16 }, (_, i) => ({
    session: 37 + i,
    phase: 4,
    week: 37 + i,
    isChallenge: false,
  })),
];
