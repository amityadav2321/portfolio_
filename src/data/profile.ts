import type { NavItem, ProfileData } from "@/types/portfolio";

export const NAV_ITEMS: NavItem[] = [
  { id: "hero", index: "00", label: "Overview", href: "#hero" },
  { id: "about", index: "01", label: "About", href: "#about" },
  { id: "experience", index: "02", label: "Experience", href: "#experience" },
  { id: "skills", index: "03", label: "Skills", href: "#skills" },
  { id: "projects", index: "04", label: "Projects", href: "#projects" },
  { id: "contact", index: "05", label: "Contact", href: "#contact" },
];

export const PROFILE: ProfileData = {
  name: "Amit Yadav",
  shortName: "AY",
  role: "Software Engineer Intern",
  company: "Thoughtsketch Technologies",
  positioning: "Full-Stack Developer | Backend Engineer",
  tagline:
    "Engineering resilient backend systems, real-time apps, and sharp full-stack interfaces.",
  summary:
    "Computer Engineering student (9.40/10 CGPA, 280+ DSA problems solved on LeetCode and Code360) and Software Engineer Intern at Thoughtsketch Technologies. I build full-stack web applications and backend systems with Java, Spring Boot, Node.js, React, Next.js, relational and document databases, Docker, and real-time protocols.",
  focusAreas: [
    "Full-Stack Application Development",
    "Backend Engineering & REST APIs",
    "Database Design & ORM Modeling",
    "Authentication & Role-Based Access",
    "Real-Time Apps (WebRTC & Socket.IO)",
    "Docker, CI/CD & Cloud Deployment",
  ],
  email: "itsamityadav2307@gmail.com",
  location: "Pune, India",
  availability: "Software Engineer Intern @ Thoughtsketch Technologies",
  social: [
    {
      label: "GitHub",
      href: "https://github.com/amityadav2321",
      handle: "github.com/amityadav2321",
      platform: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/amit-yadav-23/",
      handle: "linkedin.com/in/amit-yadav-23",
      platform: "linkedin",
    },
  ],
};

export const PROFILE_METRICS = [
  { label: "CGPA", value: "9.40 / 10", detail: "6th Sem SGPA: 9.71" },
  { label: "DSA Solved", value: "280+", detail: "LeetCode & Code360" },
  { label: "Location", value: "Pune, IN", detail: "B.Tech Expected 2027" },
  { label: "Recognition", value: "Cummins", detail: "Scholarship 2025–2027" },
];
