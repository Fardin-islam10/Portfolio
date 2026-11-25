export const researchInterests = [
  "Artificial Intelligence",
  "Machine Learning",
  "Intelligent Systems",
  "Software Engineering",
  "Web Technologies",
];

export type ResearchEntry = {
  title: string;
  description: string;
  status: string;
  methods: string[];
  paperUrl?: string;
};

/**
 * Research entries are added as directions mature into formal work.
 * Until a topic has real substance, it stays below as an interest.
 * Never fabricate published work — entries render only when present.
 */
export const research: ResearchEntry[] = [];