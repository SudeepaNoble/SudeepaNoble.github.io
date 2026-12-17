export type AlongTheWaySection =
  | "Newsletter"
  | "Recipes"
  | "Perspectives"
  | "Small Things";

export const alongTheWaySections: Record<
  AlongTheWaySection,
  { description: string; items: Array<{ title: string; description: string; href?: string; action?: string }> }
> = {
  Newsletter: {
    description:
      "A small newsletter about ordinary moments, useful ideas, good food, and the questions that stay with us.",
    items: [
      {
        title: "I Thought I Had More Time in Boise",
        description:
          "A reflection on postponed plans, ordinary evenings, and making room for the people and experiences that matter.",
        href: "/writing/i-thought-i-had-more-time-in-boise",
        action: "Read →",
      },
    ],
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
