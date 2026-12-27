import type { RepoItem } from "@/types/portfolio";

/**
 * Complete GitHub Repository Index for github.com/amityadav2321.
 * - Public repos include verified direct GitHub links (and liveUrl where deployed).
 * - Private repos: set `isPrivate: true` and `url: null` so only the repo name,
 *   description, language, and a PRIVATE badge are rendered with NO outbound link.
 *
 * Example private repo entry (uncomment and fill in real details if needed):
 * {
 *   name: "private-repo-name",
 *   description: "Short non-confidential description of what it does.",
 *   language: "TypeScript",
 *   category: "Backend",
 *   year: "2026",
 *   url: null,
 *   isPrivate: true,
 * },
 */
export const REPOSITORIES: RepoItem[] = [
  // --- Flagship & Featured ---
  {
    name: "KnowledgeOS",
    description:
      "Enterprise knowledge intelligence and dynamic workflow automation platform with document discovery, RBAC, and audit trails. Amit built the frontend and backend layers paired with a separate AI/RAG service.",
    language: "Python",
    category: "Featured",
    year: "2026",
    url: "https://github.com/amityadav2321/KnowledgeOS",
  },
  {
    name: "devPilot",
    description:
      "AI-assisted developer workspace for repository understanding, code/file indexing, chat sessions, and backend service workflows.",
    language: "TypeScript",
    category: "Featured",
    year: "2026",
    url: "https://github.com/amityadav2321/devPilot",
  },
  {
    name: "callnix",
    description:
      "Room-based real-time audio and video communication web app built with WebRTC signaling and TypeScript.",
    language: "TypeScript",
    category: "Featured",
    year: "2026",
    url: "https://github.com/amityadav2321/callnix",
    liveUrl: "https://callnix.vercel.app/",
  },
  {
    name: "Connectify-Backend",
    description:
      "Backend REST API and real-time messaging server powering Connectify's authentication, profiles, connections, and chat workflows.",
    language: "JavaScript",
    category: "Featured",
    year: "2025",
    url: "https://github.com/amityadav2321/Connectify-Backend",
    stars: 1,
  },
  {
    name: "Connectify-Frontend",
    description:
      "Frontend web client for Connectify supporting user profiles, connection discovery, authentication, and real-time messaging.",
    language: "JavaScript",
    category: "Featured",
    year: "2025",
    url: "https://github.com/amityadav2321/Connectify-Frontend",
    liveUrl: "https://getconnectify.vercel.app/",
    stars: 1,
  },
  {
    name: "portfolio_",
    description:
      "This immersive 3D developer portfolio built with Next.js, TypeScript, Tailwind CSS, Three.js / React Three Fiber, GSAP, and Motion.",
    language: "TypeScript",
    category: "Featured",
    year: "2026",
    url: "https://github.com/amityadav2321/portfolio_",
    liveUrl: "https://portfolio-two-iota-cw15yl0qxt.vercel.app/",
  },

  // --- Full-Stack & Web Applications ---
  {
    name: "placement-tracker-ai",
    description:
      "TypeScript web application for tracking campus placement applications and preparation workflows.",
    language: "TypeScript",
    category: "Full-Stack",
    year: "2026",
    url: "https://github.com/amityadav2321/placement-tracker-ai",
    liveUrl: "https://placement-tracker-ai.vercel.app/",
  },
  {
    name: "Phadki-Foundation",
    description:
      "TypeScript web application built for Phadki Foundation.",
    language: "TypeScript",
    category: "Full-Stack",
    year: "2026",
    url: "https://github.com/amityadav2321/Phadki-Foundation",
  },
  {
    name: "icd11-namaste-sync",
    description:
      "TypeScript application exploring synchronization between ICD-11 and NAMASTE medical terminology records.",
    language: "TypeScript",
    category: "Full-Stack",
    year: "2025",
    url: "https://github.com/amityadav2321/icd11-namaste-sync",
    liveUrl: "https://icd11-namaste.vercel.app/",
  },
  {
    name: "integra-health",
    description:
      "JavaScript healthcare web application deployed on Vercel.",
    language: "JavaScript",
    category: "Full-Stack",
    year: "2025",
    url: "https://github.com/amityadav2321/integra-health",
    liveUrl: "https://integra-health.vercel.app/",
  },
  {
    name: "student-management-system",
    description:
      "Student management web project for organizing academic records.",
    language: "CSS",
    category: "Full-Stack",
    year: "2026",
    url: "https://github.com/amityadav2321/student-management-system",
  },
  {
    name: "Paytm",
    description:
      "Payments-style JavaScript application implementing wallet and transaction flows.",
    language: "JavaScript",
    category: "Full-Stack",
    year: "2025",
    url: "https://github.com/amityadav2321/Paytm",
  },
  {
    name: "Medium-clone",
    description:
      "TypeScript blogging platform clone modeled after Medium's reading and publishing experience.",
    language: "TypeScript",
    category: "Full-Stack",
    year: "2025",
    url: "https://github.com/amityadav2321/Medium-clone",
  },
  {
    name: "FlixGPT",
    description:
      "JavaScript movie browsing and recommendation web app deployed on Vercel.",
    language: "JavaScript",
    category: "Full-Stack",
    year: "2025",
    url: "https://github.com/amityadav2321/FlixGPT",
    liveUrl: "https://getflixgpt.vercel.app/",
  },
  {
    name: "Quickbite",
    description:
      "JavaScript food-ordering style web project.",
    language: "JavaScript",
    category: "Full-Stack",
    year: "2025",
    url: "https://github.com/amityadav2321/Quickbite",
    stars: 1,
  },

  // --- Backend, Auth & Technical Tests ---
  {
    name: "nextauth",
    description:
      "Authentication setup and exploration using TypeScript and NextAuth.",
    language: "TypeScript",
    category: "Backend",
    year: "2025",
    url: "https://github.com/amityadav2321/nextauth",
  },
  {
    name: "learnlynk-tech-test",
    description:
      "TypeScript technical assessment repository.",
    language: "TypeScript",
    category: "Backend",
    year: "2025",
    url: "https://github.com/amityadav2321/learnlynk-tech-test",
  },
  {
    name: "WeatherApp",
    description:
      "Java-based weather lookup application project.",
    language: "Java",
    category: "Backend",
    year: "2025",
    url: "https://github.com/amityadav2321/WeatherApp",
  },

  // --- Frontend & UI Clones ---
  {
    name: "Youtube-UI-clone",
    description:
      "TypeScript interface clone recreating the YouTube browsing layout.",
    language: "TypeScript",
    category: "Frontend",
    year: "2025",
    url: "https://github.com/amityadav2321/Youtube-UI-clone",
    stars: 1,
  },
  {
    name: "Spotify-Clone",
    description:
      "Spotify user interface clone built with HTML and CSS to replicate the music streaming layout.",
    language: "HTML",
    category: "Frontend",
    year: "2025",
    url: "https://github.com/amityadav2321/Spotify-Clone",
    stars: 1,
  },
  {
    name: "zerodha",
    description:
      "HTML/CSS landing interface clone inspired by Zerodha.",
    language: "HTML",
    category: "Frontend",
    year: "2025",
    url: "https://github.com/amityadav2321/zerodha",
  },
  {
    name: "portfolio",
    description:
      "Earlier static HTML personal portfolio website (superseded by AMIT.EXE).",
    language: "HTML",
    category: "Frontend",
    year: "2025",
    url: "https://github.com/amityadav2321/portfolio",
  },

  // --- Practice & Learning ---
  {
    name: "learning_python",
    description:
      "Jupyter notebooks documenting Python fundamentals and hands-on practice.",
    language: "Jupyter Notebook",
    category: "Practice",
    year: "2026",
    url: "https://github.com/amityadav2321/learning_python",
  },
  {
    name: "Hamburger-Button",
    description:
      "Hamburger menu button/icon interaction built purely with HTML and CSS.",
    language: "HTML",
    category: "Practice",
    year: "2025",
    url: "https://github.com/amityadav2321/Hamburger-Button",
  },
];
