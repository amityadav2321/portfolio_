export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  detail: string;
}

export interface AchievementItem {
  title: string;
  meta: string;
  description: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  score?: string;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Technology — Computer Engineering (SPPU)",
    institution: "G H Raisoni College of Engineering and Management",
    location: "Pune, Maharashtra",
    period: "Aug 2023 — May 2027 (Expected)",
    score: "CGPA: 9.40 / 10",
    detail: "6th Sem SGPA: 9.71",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: "KnowledgeOS — Copyright Registered Project",
    meta: "Project Lead & Primary Developer",
    description:
      "Led the team while actively driving core development and implementation of the platform.",
  },
  {
    title: "Cummins Scholarship Program",
    meta: "2025 — 2027",
    description: "Selected as a Cummins Scholarship recipient.",
  },
  {
    title: "Smart India Hackathon",
    meta: "Internal Qualifier",
    description:
      "Qualified through college-level internal selection among 150+ participating teams.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: "Full Stack Development", issuer: "100xDevs" },
  { title: "Python", issuer: "IIT Bombay", score: "95%" },
  { title: "C++", issuer: "IIT Bombay", score: "90%" },
  { title: "Core Java", issuer: "KnowledgeGate" },
  { title: "Enhancing Soft Skills and Personality", issuer: "NPTEL", score: "82%" },
  { title: "12 Course Completion Certificates", issuer: "MongoDB University" },
];
