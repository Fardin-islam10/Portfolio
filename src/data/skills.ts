export type SkillCategory = "languages" | "framework" | "tools";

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
    category: "languages",
    label: "Languages",
    index: "01",
    skills: [
      {
        name: "Python",
        glyph: "python",
        note: "Used for scripting, automation and exploratory data work — the language I'm building my AI/ML foundation on.",
      },
      {
        name: "C++",
        glyph: "cpp",
        note: "Strong fundamentals in C++ — algorithms, data structures and system-level thinking.",
      },
      {
        name: "JavaScript",
        glyph: "javascript",
        note: "Core language of the modern web. Powers the interactivity in everything I build.",
      },
      {
        name: "HTML",
        glyph: "html",
        note: "Semantics-first markup — accessible, structured and meaningful by default.",
      },
      {
        name: "CSS",
        glyph: "css",
        note: "Modern styling — layout systems, responsive design and precise visual control.",
      },
    ],
  },
  {
    category: "framework",
    label: "Framework / Development",
    index: "02",
    skills: [
      {
        name: "React",
        glyph: "react",
        note: "Component-driven UI development for fast, maintainable web applications.",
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

export const skillMarquee = [
  "FULL-STACK",
  "AI / ML",
  "PYTHON",
  "REACT",
  "C++",
  "JAVASCRIPT",
  "BUILD → LEARN → CREATE",
  "WEB ENGINEERING",
];