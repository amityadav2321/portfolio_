import type { NavItem, ProfileData } from "@/types/portfolio";

export const NAV_ITEMS: NavItem[] = [
  { id: "hero", index: "00", label: "Home", href: "#hero" },
  { id: "about", index: "01", label: "About", href: "#about" },
  { id: "mindset", index: "02", label: "Mindset", href: "#mindset" },
  { id: "experience", index: "03", label: "Experience", href: "#experience" },
  { id: "skills", index: "04", label: "Skills", href: "#skills" },
  { id: "projects", index: "05", label: "Projects", href: "#projects" },
  { id: "contact", index: "06", label: "Contact", href: "#contact" },
];

export const PROFILE: ProfileData = {
  name: "Amit Yadav",
  shortName: "AY",
  role: "Software Engineer Intern",
  company: "Thoughtsketch Technologies",
  positioning: "Full-Stack Developer | Backend Engineer",
  tagline:
    "I build scalable applications and turn complex ideas into practical software.",
  summary:
    "I am Amit Yadav, a Computer Engineering student (9.40/10 CGPA, 280+ DSA problems solved on LeetCode and Code360) and Software Engineer Intern at Thoughtsketch Technologies. My primary strength is building end-to-end full-stack applications with the MERN stack (MongoDB, Express.js, React.js, Node.js), followed by robust backend engineering in Java and Spring Boot — backed by PostgreSQL, Docker, AWS EC2, CI/CD, and real-time systems using Socket.IO and WebRTC.",
  focusAreas: [
    "MERN Stack Full-Stack Engineering",
    "Java & Spring Boot Backend Systems",
    "REST APIs, JWT Auth & RBAC",
    "MongoDB, PostgreSQL & pgvector",
    "Docker, AWS EC2 & GitHub Actions CI/CD",
    "Real-Time Apps (Socket.IO & WebRTC)",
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
    {
      label: "LeetCode",
      href: "https://leetcode.com/u/amit2123_/",
      handle: "leetcode.com/u/amit2123_",
      platform: "leetcode",
    },
    {
      label: "Code360",
      href: "https://www.naukri.com/code360/profile/cbcdbe26-87aa-4aaa-91db-3a30be976e04",
      handle: "naukri.com/code360",
      platform: "code360",
    },
  ],
};

export const PROFILE_METRICS = [
  { label: "Core Stack", value: "MERN", detail: "+ Spring Boot & Docker" },
  { label: "CGPA", value: "9.40 / 10", detail: "6th Sem SGPA: 9.71" },
  { label: "DSA Solved", value: "280+", detail: "LeetCode & Code360" },
  { label: "Location", value: "Pune, IN", detail: "B.Tech Expected 2027" },
];
