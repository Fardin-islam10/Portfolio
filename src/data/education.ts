export type EducationRow = {
  label: string;
  value: string;
};

export type EducationItem = {
  institution: string;
  degree: string;
  period: string;
  rows?: EducationRow[];
  detail?: string;
  extras?: string[];
};

export const educationItems: EducationItem[] = [
  {
    institution: "American International University-Bangladesh (AIUB)",
    degree: "BSc in Computer Science & Engineering",
    period: "2024 — Expected 2027",
    rows: [
      { label: "Program", value: "Computer Science & Engineering" },
      { label: "CGPA", value: "3.76 / 4.00 (after 8th semester)" },
      { label: "Activities", value: "Volunteer, AIUB Computer Club" },
    ],
    detail:
      "Key coursework behind the frontend work I ship and the backend skills I'm building — data structures, databases and software engineering practice.",
    extras: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "C#",
      "Database Management",
      "Software Engineering",
      "Artificial Intelligence",
      "Web Technologies",
    ],
  },
  {
    institution: "Govt. Ananda Mohan College, Mymensingh",
    degree: "Higher Secondary Certificate (HSC) — Science",
    period: "2022",
    rows: [
      { label: "Board", value: "Mymensingh" },
      { label: "Group", value: "Science" },
      { label: "GPA", value: "5.00 / 5.00" },
    ],
  },
  {
    institution: "Abdul Hakim Smriti Model High School",
    degree: "Secondary School Certificate (SSC) — Science",
    period: "2020",
    rows: [
      { label: "Board", value: "Mymensingh" },
      { label: "Group", value: "Science" },
      { label: "GPA", value: "5.00 / 5.00" },
    ],
  },
];
