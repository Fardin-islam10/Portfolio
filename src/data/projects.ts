export type CaseStudy = {
  problem?: string;
  goal?: string;
  solution?: string;
  architecture?: string;
  development?: string[];
  challenges?: string[];
  results?: string[];
  lessons?: string[];
  technologies?: string[];
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  caseStudy?: CaseStudy;
  featured?: boolean;
};

/**
 * Projects are added here as they are built.
 * Each entry maps 1:1 to a card — drop in a project, and it appears
 * on the home page and /projects automatically. Adding `caseStudy`
 * enables the /projects/[slug] page. No component changes needed.
 *
 * Example:
 * {
 *   slug: "project-name",
 *   title: "Project Name",
 *   description: "One or two sentences describing the problem, stack and result.",
 *   technologies: ["React", "Python", "PostgreSQL"],
 *   image: "/images/projects/project-name.png",
 *   githubUrl: "https://github.com/...",
 *   liveUrl: "https://...",
 *   caseStudy: {
 *     problem: "What problem it solves.",
 *     goal: "What success looked like.",
 *     solution: "How it was built and why the stack was chosen.",
 *     architecture: "A plain-language diagram of the system.",
 *     development: ["How the work was structured."],
 *     challenges: ["The hard parts."],
 *     results: ["Measurable outcomes."],
 *     lessons: ["What I'd do differently next time."],
 *   },
 * },
 */
export const projects: Project[] = [];