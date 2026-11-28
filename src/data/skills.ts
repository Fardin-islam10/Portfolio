export type SkillCategory = "frontend" | "backend" | "tools";

export type Skill = {
  name: string;
  glyph: string;
  note: string;
};

export type SkillGroup = {
  category: SkillCategory;
  label: string;
  index: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "frontend",
    label: "Frontend",
    index: "01",
    skills: [
      {
        name: "TypeScript",
        glyph: "typescript",
        note: "Typed components and data models that catch bugs before the browser does.",
      },
      {
        name: "JavaScript",
        glyph: "javascript",
        note: "Core language of the web. Powers the interactivity in everything I build.",
      },
      {
        name: "React",
        glyph: "react",
        note: "Component-driven UI: composable, state-aware and easy to maintain.",
      },
      {
        name: "Next.js",
        glyph: "next",
        note: "App Router, server components and fast, SEO-friendly pages. This site runs on it.",
      },
      {
        name: "Tailwind CSS",
        glyph: "tailwind",
        note: "Utility-first styling with design tokens for consistent, responsive layouts.",
      },
      {
        name: "HTML & CSS",
        glyph: "html",
        note: "Semantic, accessible markup and modern layout: grid, flexbox and fluid type.",
      },
    ],
  },
  {
    category: "backend",
    label: "Backend · learning",
    index: "02",
    skills: [
      {
        name: "Node.js",
        glyph: "node",
        note: "Server-side JavaScript. Building small services and route handlers with it.",
      },
      {
        name: "REST APIs",
        glyph: "api",
        note: "Designing clear endpoints, status codes and validation, from both sides of the wire.",
      },
      {
        name: "SQL / PostgreSQL",
        glyph: "postgres",
        note: "Relational modelling, joins and queries. Learning to design schemas that scale.",
      },
    ],
  },
  {
    category: "tools",
    label: "Tools",
    index: "03",
    skills: [
      {
        name: "Git",
        glyph: "git",
        note: "Version control fundamentals — branching, merging and clean commit history.",
      },
      {
        name: "GitHub",
        glyph: "github",
        note: "Collaboration, open-source contribution and portfolio engineering in public.",
      },
    ],
  },
];

export const alsoComfortable = ["Python", "C++"];

export const skillMarquee = [
  "REACT",
  "NEXT.JS",
  "TYPESCRIPT",
  "ACCESSIBILITY",
  "PERFORMANCE",
  "DESIGN SYSTEMS",
  "NODE.JS",
  "FRONTEND → BACKEND",
];
