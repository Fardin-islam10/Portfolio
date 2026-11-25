export type EducationItem = {
  institution: string;
  degree: string;
  period: string;
  detail: string;
  extras?: string[];
};

export const educationItems: EducationItem[] = [
  {
    institution: "American International University-Bangladesh (AIUB)",
    degree: "BSc in Computer Science & Engineering",
    period: "Expected Graduation — 2027",
    detail:
      "Pursuing a Computer Science & Engineering degree with a focus on full-stack development and a growing specialization in artificial intelligence and machine learning.",
    extras: [
      "Full-stack web development",
      "Data structures & algorithms",
      "Foundations of AI & ML",
      "Software engineering practice",
    ],
  },
];

export const educationExtrasPlaceholder = [
  "Relevant coursework, achievements and activities are added here as they happen.",
];