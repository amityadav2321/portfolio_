import type { ProjectItem } from "@/types/portfolio";

export const PROJECTS: ProjectItem[] = [
  {
    slug: "knowledgeos",
    index: "01",
    title: "KnowledgeOS",
    subtitle: "Enterprise Knowledge Intelligence & Workflow Automation Platform",
    status: "Copyright Registered Project",
    problem:
      "Organizations struggle to centralize scattered internal knowledge and automate policy-driven employee requests with proper access control and traceability.",
    solution:
      "An enterprise platform that turns organizational knowledge into a centralized, searchable system paired with a dynamic, policy-driven workflow engine supporting department routing, approvals, request processing, tracking, RBAC, and audit trails.",
    contribution:
      "Project Lead & Primary Developer — led the team and built the frontend, backend APIs, and dynamic policy-driven workflow engine (routing, approvals, RBAC, and audit trails).",
    accuracyNote:
      "Scope note: Amit developed the frontend and backend portions and did not personally implement the standalone AI/RAG service itself.",
    features: [
      "Centralized enterprise knowledge portal & document search interface",
      "Dynamic policy-driven workflow engine with department routing & approvals",
      "Role-based access control (RBAC) and request audit trails",
      "Integrated with FastAPI/Ollama-based document retrieval & request intelligence services",
    ],
    engineeringDecisions: [
      "Separated core Node.js/Express application services and workflow orchestration from the Python/FastAPI AI service boundary.",
      "Modeled policy-driven approvals with role-based access control and audit trails for enterprise traceability.",
      "Registered as a Copyright Registered Project with Amit serving as Project Lead & Primary Developer.",
    ],
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "MongoDB",
      "Ollama",
      "RAG",
    ],
    githubUrl: "https://github.com/amityadav2321/KnowledgeOS",
    liveUrl: null,
    imageUrl: "/projects/knowledgeos.jpg",
    accentLabel: "ENTERPRISE / WORKFLOW",
  },
  {
    slug: "devpilot",
    index: "02",
    title: "DevPilot",
    subtitle: "AI-Powered GitHub Codebase Assistant",
    status: "Full-Stack Backend & AI Tooling",
    problem:
      "Navigating unfamiliar repositories and tracing answers back to real source code across sessions slows down developer onboarding and debugging.",
    solution:
      "A GitHub codebase assistant featuring GitHub OAuth, repository synchronization, source-code indexing, chunking and vector embeddings in PostgreSQL with pgvector, and a streaming conversational interface with source-code citations.",
    contribution:
      "Designed and built the Spring Boot backend, GitHub OAuth flow, repository sync & pgvector indexing pipeline, and Next.js/TypeScript SSE chat interface.",
    features: [
      "GitHub OAuth integration for connecting and exploring repositories",
      "Repository synchronization, code indexing, chunking & vector embeddings",
      "PostgreSQL + pgvector semantic code retrieval",
      "Conversational interface with citations, chat history, and SSE streaming",
    ],
    engineeringDecisions: [
      "Used PostgreSQL with pgvector to keep relational chat/repo metadata and vector embeddings in one consistent store.",
      "Streamed responses over Server-Sent Events (SSE) for responsive incremental rendering of long code answers.",
      "Attached source-code citations to keep retrieval answers verifiable against the indexed repository.",
    ],
    stack: [
      "Java",
      "Spring Boot",
      "Spring AI",
      "PostgreSQL",
      "pgvector",
      "Next.js",
      "TypeScript",
    ],
    githubUrl: "https://github.com/amityadav2321/devPilot",
    liveUrl: null,
    imageUrl: "/projects/devpilot.jpg",
    accentLabel: "INDEXING / PGVECTOR",
  },
  {
    slug: "connectify",
    index: "03",
    title: "Connectify",
    subtitle: "Full-Stack Social Networking & Real-Time Chat Application",
    status: "Deployed Full-Stack App",
    problem:
      "Building a cohesive social platform requires secure auth, structured connection workflows, and instant messaging synchronized with client state.",
    solution:
      "A full-stack social networking application featuring JWT authentication, protected routes, editable user profiles, user discovery, connection request workflows, and real-time one-to-one messaging via Socket.IO.",
    contribution:
      "Developed the full-stack application across React.js/Redux Toolkit frontend and Node.js/Express.js/MongoDB backend with JWT auth and Socket.IO messaging.",
    features: [
      "JWT authentication, protected routes, and editable user profiles",
      "User discovery with send, accept, and reject connection request flows",
      "Real-time one-to-one messaging powered by Socket.IO",
      "Centralized client state management with Redux Toolkit",
    ],
    engineeringDecisions: [
      "Secured API routes and private client views with stateless JWT authentication and protected route guards.",
      "Adopted Redux Toolkit to keep profile, connection request, and messaging state predictable across views.",
      "Used Socket.IO for low-latency bidirectional one-to-one chat delivery alongside REST endpoints.",
    ],
    stack: [
      "React.js",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "JWT",
    ],
    githubUrl: "https://github.com/amityadav2321/Connectify-Frontend",
    githubBackendUrl: "https://github.com/amityadav2321/Connectify-Backend",
    liveUrl: "https://getconnectify.vercel.app/",
    imageUrl: "/projects/connectify.jpg",
    accentLabel: "REAL-TIME / MESSAGING",
  },
  {
    slug: "callnix",
    index: "04",
    title: "Callnix",
    subtitle: "Real-Time Video Calling Web Application",
    status: "Deployed WebRTC App",
    problem:
      "Lightweight browser video calls need fast peer negotiation, clean room sharing, and cross-browser stability without heavy client installs.",
    solution:
      "A peer-to-peer WebRTC video calling web app with sub-200ms peer connection setup, Socket.IO signaling for SDP and ICE exchange, shareable room invite links, and responsive cross-browser support across Chrome, Firefox, and Edge.",
    contribution:
      "Built the React.js client, WebRTC peer connection flow, Socket.IO SDP/ICE signaling server, and room-based invite link experience.",
    features: [
      "Peer-to-peer browser video calling via WebRTC (sub-200ms setup)",
      "Socket.IO signaling handling SDP negotiation and ICE candidate exchange",
      "Room-based joining system with shareable invite links for multi-user sessions",
      "Responsive frontend tested across Chrome, Firefox, and Edge",
    ],
    engineeringDecisions: [
      "Used direct P2P WebRTC media paths with Socket.IO strictly handling SDP signaling and ICE candidate exchange.",
      "Structured sessions around room IDs and shareable invite links to keep joining friction minimal.",
    ],
    stack: ["React.js", "WebRTC", "Socket.IO", "Node.js"],
    githubUrl: "https://github.com/amityadav2321/callnix",
    liveUrl: "https://callnix.vercel.app/",
    imageUrl: "/projects/callnix.jpg",
    accentLabel: "WEBRTC / SIGNALING",
  },
];
