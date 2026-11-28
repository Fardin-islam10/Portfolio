export const profile = {
  name: "S M Fardin Islam",
  shortName: "Fardin",
  monogram: "SF",
  title: "Frontend Engineer",
  tagline: "Frontend Engineer. Crafting fast, accessible interfaces. Growing into backend.",
  heroLabel: "CSE / AIUB / 2027",
  summary:
    "I build fast, accessible interfaces with React, Next.js and TypeScript — components that are clean to read, pleasant to use and built to last. Now I'm growing into the backend: APIs, databases and the systems behind the UI, so I can own features end to end.",
  university: "American International University-Bangladesh (AIUB)",
  department: "Computer Science & Engineering",
  graduation: "2027",
  basedIn: "Bangladesh",
  email: "s.m.fardin75@gmail.com",
  github: "https://github.com/Fardin-islam10",
  linkedin: "https://www.linkedin.com/in/smfardinislam/",
  githubHandle: "Fardin-islam10",
  resumePath: "/resume/Fardin-Islam-CV.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://fardin-portfolio-nine.vercel.app",
} as const;

export const profileTitle = `${profile.name} | Frontend Engineer`;
export const profileDescription =
  "Portfolio of S M Fardin Islam, a frontend engineer and Computer Science & Engineering student at AIUB building with React, Next.js and TypeScript, and growing into backend development.";