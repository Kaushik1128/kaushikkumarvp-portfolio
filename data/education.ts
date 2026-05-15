export type Education = {
  degree: string;
  institution: string;
  location: string;
  period: string;
  detail: string;
};

export const education: Education[] = [
  {
    degree: "MSc Game Development (Programming)",
    institution: "Kingston University",
    location: "London, United Kingdom",
    period: "2024 — 2025",
    detail:
      "Key modules: Advanced Game Programming, Real-Time Graphics, AI / Gameplay Systems, Tools & Pipelines, Machine Learning Algorithms.",
  },
  {
    degree: "BE Computer Science Engineering",
    institution: "St. Joseph's College of Engineering",
    location: "India",
    period: "2020 — 2024",
    detail:
      "Key modules: Data Structures & Algorithms, DBMS (SQL), Operating Systems, Computer Networks, OOP (Java / C++), Software Engineering.",
  },
];
