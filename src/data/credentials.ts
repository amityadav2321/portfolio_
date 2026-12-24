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

export type CertificateGroup =
  | "Featured"
  | "NPTEL"
  | "IIT Bombay"
  | "MongoDB";

export type CertificateTheme =
  | "copyright"
  | "cummins"
  | "fullstack"
  | "java"
  | "iitb"
  | "nptel-gold"
  | "nptel-silver"
  | "infosys"
  | "mongodb";

export interface CertificateRecord {
  id: string;
  title: string;
  issuer: string;
  date: string;
  group: CertificateGroup;
  theme: CertificateTheme;
  badge?: string;
  score?: string;
  credentialId?: string;
  subtitle?: string;
  imageUrl?: string;
  /** Optional safe public metadata (no private home/street addresses). */
  notes?: string;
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
      "Official Copyright registration (LD-20260201462) from Copyright Office, Government of India.",
  },
  {
    title: "Cummins Scholarship Program",
    meta: "AY 2025 — 2026",
    description:
      "Awarded the 'Nurturing Brilliance Scholarship' by Cummins India Foundation.",
  },
  {
    title: "Smart India Hackathon",
    meta: "Internal Qualifier",
    description:
      "Qualified through college-level internal selection among 150+ participating teams.",
  },
];

// Accurate scores verified directly against Amit's official uploaded certificates.
export const CERTIFICATIONS: CertificationItem[] = [
  { title: "0–100 Full Stack Web Development", issuer: "100xDevs" },
  { title: "Complete Java", issuer: "KnowledgeGate", score: "96%" },
  { title: "Advanced C++ Training", issuer: "IIT Bombay", score: "95%" },
  { title: "Python 3.4.3 Training", issuer: "IIT Bombay", score: "90%" },
  { title: "Sustainable Happiness (Top 1%)", issuer: "NPTEL · IIT Kharagpur", score: "99%" },
  { title: "Enhancing Soft Skills & Personality", issuer: "NPTEL · IIT Kanpur", score: "82%" },
  { title: "Effective Writing", issuer: "NPTEL · IIT Roorkee", score: "81%" },
  { title: "Introduction to Data Science", issuer: "Infosys Springboard" },
  { title: "MongoDB University (5 Verified + 7 More)", issuer: "MongoDB, Inc." },
];

export const CERTIFICATE_RECORDS: CertificateRecord[] = [
  {
    id: "knowledgeos-copyright",
    title: "KnowledgeOS Copyright Certificate",
    subtitle: "An AI-Assisted Enterprise Knowledge Intelligence and Workflow Automation Platform",
    issuer: "Copyright Office, Govt. of India",
    date: "Issued 18 Nov 2026",
    group: "Featured",
    theme: "copyright",
    badge: "GOVT. REGISTERED",
    credentialId: "LD-20260201462",
    imageUrl: "/certificates/knowledgeos-copyright.jpg",
    notes: "Application No: LD-36024/2026-CO · Filed 31/07/2026 · Rule 70, Copyright Act 1957",
  },
  {
    id: "cummins-scholarship",
    title: "Nurturing Brilliance Scholarship",
    subtitle: "AY 2025–2026 Certificate of Achievement",
    issuer: "Cummins India Foundation",
    date: "AY 2025–2026",
    group: "Featured",
    theme: "cummins",
    badge: "SCHOLARSHIP",
    imageUrl: "/certificates/cummins-scholarship.jpg",
  },
  {
    id: "100xdevs-fullstack",
    title: "0–100 Full Stack Web Development",
    subtitle: "Certificate of Achievement",
    issuer: "100xDevs",
    date: "Completed 6 Mar 2026",
    group: "Featured",
    theme: "fullstack",
    badge: "FULL STACK",
    credentialId: "05WC14AC",
    imageUrl: "/certificates/100xdevs-fullstack.jpg",
  },
  {
    id: "nptel-sustainable-happiness",
    title: "Sustainable Happiness",
    subtitle: "8-Week Online Certification · Top 1% Topper",
    issuer: "NPTEL · IIT Kharagpur",
    date: "Jul–Sep 2026",
    group: "NPTEL",
    theme: "nptel-gold",
    badge: "ELITE · TOP 1%",
    score: "99%",
    credentialId: "NPTEL26HS161S466202184",
    imageUrl: "/certificates/nptel-sustainable-happiness.jpg",
    notes: "Assignments: 24.58/25 · Proctored Exam: 73.5/75 · 5,482 certified",
  },
  {
    id: "knowledgegate-java",
    title: "Complete Java",
    subtitle: "Comprehensive Java Programming",
    issuer: "KnowledgeGate",
    date: "31 May 2026",
    group: "Featured",
    theme: "java",
    badge: "CORE JAVA",
    score: "96%",
    credentialId: "CERT-1780245945607-641A9149",
    imageUrl: "/certificates/knowledgegate-java.jpg",
  },
  {
    id: "iitb-cpp",
    title: "Advanced C++ Training",
    subtitle: "Spoken Tutorial Project",
    issuer: "IIT Bombay",
    date: "7 Oct 2024",
    group: "IIT Bombay",
    theme: "iitb",
    badge: "1 CREDIT",
    score: "95.00%",
    credentialId: "38905052ZS",
    imageUrl: "/certificates/iitb-cpp.jpg",
  },
  {
    id: "iitb-python",
    title: "Python 3.4.3 Training",
    subtitle: "Spoken Tutorial Project",
    issuer: "IIT Bombay",
    date: "7 Oct 2024",
    group: "IIT Bombay",
    theme: "iitb",
    badge: "4 CREDITS",
    score: "90.00%",
    credentialId: "3890505TGX",
    imageUrl: "/certificates/iitb-python.jpg",
  },
  {
    id: "nptel-soft-skills",
    title: "Enhancing Soft Skills & Personality",
    subtitle: "8-Week Online Certification",
    issuer: "NPTEL · IIT Kanpur",
    date: "Feb–Apr 2026",
    group: "NPTEL",
    theme: "nptel-silver",
    badge: "ELITE",
    score: "82%",
    credentialId: "NPTEL26HS47S1651802906",
    imageUrl: "/certificates/nptel-soft-skills.jpg",
    notes: "Assignments: 24.46/25 · Proctored Exam: 57.44/75",
  },
  {
    id: "nptel-effective-writing",
    title: "Effective Writing",
    subtitle: "8-Week Online Certification",
    issuer: "NPTEL · IIT Roorkee",
    date: "Jan–Mar 2025",
    group: "NPTEL",
    theme: "nptel-silver",
    badge: "ELITE",
    score: "81%",
    credentialId: "NPTEL25HS14S540600133",
    imageUrl: "/certificates/nptel-effective-writing.jpg",
    notes: "Assignments: 24.58/25 · Proctored Exam: 56.25/75",
  },
  {
    id: "infosys-data-science",
    title: "Introduction to Data Science",
    subtitle: "Course Completion Certificate",
    issuer: "Infosys Springboard",
    date: "30 May 2025",
    group: "Featured",
    theme: "infosys",
    badge: "VERIFIED",
    imageUrl: "/certificates/infosys-data-science.jpg",
  },
  {
    id: "mongodb-transactions",
    title: "MongoDB Transactions",
    subtitle: "Proof of Completion",
    issuer: "MongoDB University",
    date: "25 Jun 2025",
    group: "MongoDB",
    theme: "mongodb",
    badge: "MONGODB",
    credentialId: "MDBgpcubfh5iq",
    imageUrl: "/certificates/mongodb-transactions.jpg",
  },
  {
    id: "mongodb-aggregation",
    title: "MongoDB Aggregation",
    subtitle: "Proof of Completion",
    issuer: "MongoDB University",
    date: "25 Jun 2025",
    group: "MongoDB",
    theme: "mongodb",
    badge: "MONGODB",
    credentialId: "MDBi1o5b7ghi3",
    imageUrl: "/certificates/mongodb-aggregation.jpg",
  },
  {
    id: "mongodb-atlas-search",
    title: "MongoDB Atlas Search",
    subtitle: "Proof of Completion",
    issuer: "MongoDB University",
    date: "25 Jun 2025",
    group: "MongoDB",
    theme: "mongodb",
    badge: "MONGODB",
    credentialId: "MDB3iqs14rexu",
    imageUrl: "/certificates/mongodb-atlas-search.jpg",
  },
  {
    id: "mongodb-data-modeling",
    title: "MongoDB Data Modeling Intro",
    subtitle: "Proof of Completion",
    issuer: "MongoDB University",
    date: "25 Jun 2025",
    group: "MongoDB",
    theme: "mongodb",
    badge: "MONGODB",
    credentialId: "MDBv9regxs1xp",
    imageUrl: "/certificates/mongodb-data-modeling.jpg",
  },
  {
    id: "mongodb-indexes",
    title: "MongoDB Indexes",
    subtitle: "Proof of Completion",
    issuer: "MongoDB University",
    date: "25 Jun 2025",
    group: "MongoDB",
    theme: "mongodb",
    badge: "MONGODB",
    credentialId: "MDBuc46mv75yx",
    imageUrl: "/certificates/mongodb-indexes.jpg",
  },
];
