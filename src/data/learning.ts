export type LearningCategory = {
  label: string;
  index: string;
  topics: string[];
};

/**
 * Topics in active study — a snapshot of current learning.
 * These are subjects, not completed credentials.
 */
export const learningCategories: LearningCategory[] = [
  {
    label: "Full-Stack Development",
    index: "01",
    topics: [
      "Advanced React patterns",
      "Server-side rendering & APIs",
      "Backend design & databases",
      "Web performance optimization",
    ],
  },
  {
    label: "Artificial Intelligence",
    index: "02",
    topics: [
      "AI fundamentals",
      "Neural networks",
      "Natural language processing",
    ],
  },
  {
    label: "Machine Learning",
    index: "03",
    topics: [
      "Classical ML algorithms",
      "Data preparation & modeling",
      "Model evaluation & interpretation",
    ],
  },
  {
    label: "Software Engineering",
    index: "04",
    topics: [
      "System design principles",
      "Testing & CI/CD",
      "Clean, maintainable architecture",
    ],
  },
];