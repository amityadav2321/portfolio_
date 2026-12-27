export type SectionId =
  | "hero"
  | "about"
  | "mindset"
  | "experience"
  | "skills"
  | "projects"
  | "repos"
  | "achievements"
  | "contact";

export interface NavItem {
  id: SectionId;
  index: string;
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  platform: "github" | "linkedin" | "leetcode" | "code360" | "email" | "portfolio";
}

export interface ProfileData {
  name: string;
  shortName: string;
  role: string;
  company: string;
  positioning: string;
  tagline: string;
  summary: string;
  focusAreas: string[];
  email: string | null;
  location: string | null;
  availability: string;
  social: SocialLink[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string | null;
  verified: boolean;
  summary: string;
  highlights: string[];
  technologies: string[];
  confirmationNote?: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
  confirmationNote?: string;
}

export type ProjectSculptureId =
  | "knowledgeos"
  | "connectify"
  | "devpilot"
  | "callnix";

export type RepoCategory =
  | "Featured"
  | "Full-Stack"
  | "Backend"
  | "Frontend"
  | "Practice";

export interface RepoItem {
  name: string;
  description: string;
  language: string | null;
  category: RepoCategory;
  year: string;
  url: string | null;
  liveUrl?: string | null;
  isPrivate?: boolean;
  stars?: number;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  status: string;
  problem: string;
  solution: string;
  contribution: string;
  accuracyNote?: string;
  features: string[];
  engineeringDecisions: string[];
  stack: string[];
  githubUrl: string | null;
  githubBackendUrl?: string | null;
  liveUrl: string | null;
  imageUrl: string | null;
  accentLabel: string;
}
