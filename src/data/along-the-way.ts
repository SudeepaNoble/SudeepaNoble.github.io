export type AlongTheWaySection =
  | "Products"
  | "Recipes"
  | "Perspectives"
  | "Small Things";

export const alongTheWaySections: Record<
  AlongTheWaySection,
  { description: string; items: Array<{ title: string; description: string; href?: string; action?: string }> }
> = {
  Products: {
    description:
      "What I'm learning from building products and noticing how other people build theirs.",
    items: [],
  },
  Recipes: {
    description:
      "High-protein, low-calorie recipes with easy ingredients and enough flavor to make you want to cook them again.",
    items: [],
  },
  Perspectives: {
    description:
      "Ideas from essays, podcasts, books, and conversations that changed how I think about ordinary things.",
    items: [],
  },
  "Small Things": {
    description:
      "Small acts of kindness, easy fixes, and practical choices that make a day or a life feel a little better.",
    items: [],
  },
};
