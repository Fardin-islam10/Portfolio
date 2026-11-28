export type LearningStatus = "in-progress" | "next";

export type LearningCategory = {
  label: string;
  index: string;
  status: LearningStatus;
  topics: string[];
};

/**
 * Backend roadmap — the path from frontend into backend engineering.
 * These are study topics, not completed credentials.
 */
export const learningCategories: LearningCategory[] = [
  {
    label: "Node.js + Express",
    index: "01",
    status: "in-progress",
    topics: ["Routing", "Middleware", "Error handling"],
  },
  {
    label: "REST API design",
    index: "02",
    status: "in-progress",
    topics: ["Resource modelling", "Validation with zod", "Status codes & pagination"],
  },
  {
    label: "PostgreSQL & data modelling",
    index: "03",
    status: "next",
    topics: ["Schema design", "SQL joins & indexes", "ORM (Prisma)"],
  },
  {
    label: "Authentication",
    index: "04",
    status: "next",
    topics: ["Sessions vs JWT", "Password hashing", "OAuth basics"],
  },
  {
    label: "Testing & CI",
    index: "05",
    status: "next",
    topics: ["Unit & integration tests", "GitHub Actions"],
  },
  {
    label: "Deployment",
    index: "06",
    status: "next",
    topics: ["Docker basics", "Env config", "Hosting & monitoring"],
  },
];
