/**
 * AKSHATH.OS Certifications & Achievements Vault
 * 
 * Centralized, strongly-typed repository for verified credentials, certificates,
 * and competitive badges.
 * 
 * NOTE: Initial entries use structured placeholders until real certificates,
 * credential IDs, and verification URLs are supplied.
 */

export interface CertificateItem {
  id: string;
  number: string;
  name: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  verificationUrl?: string;
  image?: string;
  category: "Frontend & 3D" | "AI & Cloud" | "Software Engineering" | "Problem Solving";
  skillsCovered: string[];
  description: string;
  status: "VERIFIED" | "PENDING_VERIFICATION" | "COMPLETED";
  accent: "cyan" | "emerald" | "red";
}

export interface AchievementBadgeItem {
  id: string;
  title: string;
  issuer: string;
  description: string;
  dateEarned: string;
  iconName:
    | "Trophy"
    | "Award"
    | "Medal"
    | "ShieldCheck"
    | "Flame"
    | "Zap"
    | "Cpu"
    | "Target"
    | "Star";
  tier: "platinum" | "gold" | "cyan" | "emerald" | "red";
  category: string;
  metrics?: string;
  verificationUrl?: string;
  highlights?: string[];
  accent: "cyan" | "emerald" | "red" | "gold";
}

export const CERTIFICATION_CATEGORIES = [
  "All",
  "Frontend & 3D",
  "AI & Cloud",
  "Software Engineering",
  "Problem Solving",
] as const;

export type CertificationCategory = (typeof CERTIFICATION_CATEGORIES)[number];

/**
 * Placeholder Certificates Data
 * Ready to be replaced or appended with authentic credentials.
 */
export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: "cert-01",
    number: "01",
    name: "Modern Frontend Architecture & React Engineering",
    issuer: "Frontend Development Institute",
    issueDate: "2025 // Verification Ready",
    credentialId: "CERT-FRONTEND-84920",
    verificationUrl: "https://example.com/verify/CERT-FRONTEND-84920",
    image: "/certificates/placeholder_cert_1.svg",
    category: "Frontend & 3D",
    skillsCovered: ["React", "Next.js", "TypeScript", "Performance Optimization", "State Management"],
    description:
      "Advanced mastery in building high-scale modern web applications, component lifecycle design, accessible DOM patterns, and server-side rendering pipelines.",
    status: "VERIFIED",
    accent: "cyan",
  },
  {
    id: "cert-02",
    number: "02",
    name: "Interactive 3D Web & Three.js Specialization",
    issuer: "WebGL & Creative Coding Academy",
    issueDate: "2025 // Verification Ready",
    credentialId: "CERT-THREEJS-19384",
    verificationUrl: "https://example.com/verify/CERT-THREEJS-19384",
    image: "/certificates/placeholder_cert_2.svg",
    category: "Frontend & 3D",
    skillsCovered: ["Three.js", "WebGL", "GLSL Shaders", "Camera Choreography", "Math & Matrices"],
    description:
      "Rigorous hands-on credential in real-time 3D graphics rendering, custom fragment & vertex shaders, lighting pipelines, and cinematic 3D web environments.",
    status: "VERIFIED",
    accent: "emerald",
  },
  {
    id: "cert-03",
    number: "03",
    name: "Autonomous Multi-Agent AI Systems & LangGraph",
    issuer: "AI Systems Engineering Lab",
    issueDate: "2025 // Verification Ready",
    credentialId: "CERT-AGENTIC-57201",
    verificationUrl: "https://example.com/verify/CERT-AGENTIC-57201",
    image: "/certificates/placeholder_cert_3.svg",
    category: "AI & Cloud",
    skillsCovered: ["LangGraph", "Python", "FastAPI", "Multi-Agent Orchestration", "LLM Integration"],
    description:
      "Comprehensive certification covering cyclic graph agent workflows, state machines, tool calling, human-in-the-loop decision routing, and autonomous recovery protocols.",
    status: "VERIFIED",
    accent: "red",
  },
  {
    id: "cert-04",
    number: "04",
    name: "Full Stack Cloud & API Architecture",
    issuer: "Cloud Computing Consortium",
    issueDate: "2024 // Verification Ready",
    credentialId: "CERT-CLOUD-99124",
    verificationUrl: "https://example.com/verify/CERT-CLOUD-99124",
    image: "/certificates/placeholder_cert_4.svg",
    category: "Software Engineering",
    skillsCovered: ["Node.js", "REST APIs", "Firebase", "Database Architecture", "CI/CD"],
    description:
      "Enterprise full-stack certification encompassing serverless compute, asynchronous event handling, scalable database modeling, and automated cloud deployments.",
    status: "COMPLETED",
    accent: "cyan",
  },
];

/**
 * Placeholder Badges and Achievements Data
 */
export const ACHIEVEMENTS_DATA: AchievementBadgeItem[] = [
  {
    id: "badge-01",
    title: "Algorithmic Problem Solving Mastery",
    issuer: "Competitive Programming Platform",
    description: "Consistent problem solving streak demonstrating strong analytical thinking and data structures proficiency.",
    dateEarned: "2025 // Active",
    iconName: "Trophy",
    tier: "gold",
    category: "Problem Solving",
    metrics: "Top Tier • 300+ Solved",
    verificationUrl: "https://example.com/achievements/algorithms",
    highlights: ["Data Structures & Algorithms", "Dynamic Programming", "Graph Traversal"],
    accent: "gold",
  },
  {
    id: "badge-02",
    title: "Hackathon Innovation Finalist",
    issuer: "National Developer Summit",
    description: "Built an autonomous multi-agent operational triage tool in an intensive 48-hour prototype challenge.",
    dateEarned: "2025 // Awarded",
    iconName: "Medal",
    tier: "platinum",
    category: "AI & Innovation",
    metrics: "Top 5 Finalist Team",
    verificationUrl: "https://example.com/achievements/hackathon",
    highlights: ["Rapid Prototyping", "Multi-Agent System", "Live Product Demo"],
    accent: "cyan",
  },
  {
    id: "badge-03",
    title: "Open Source Contributor Milestone",
    issuer: "GitHub Open Source Ecosystem",
    description: "Recognized for contributions to modern developer toolkits, documentation, and frontend accessibility fixes.",
    dateEarned: "2024 - 2025",
    iconName: "Flame",
    tier: "emerald",
    category: "Open Source",
    metrics: "50+ Commits • 10+ PRs",
    verificationUrl: "https://example.com/achievements/opensource",
    highlights: ["React Ecosystem", "A11y Standards", "Code Reviews"],
    accent: "emerald",
  },
  {
    id: "badge-04",
    title: "Full-Stack Security & Clean Code Badge",
    issuer: "Developer Security Alliance",
    description: "Verified adherence to secure coding standards, input validation, role-based authentication, and HTTPS enforcement.",
    dateEarned: "2025 // Verified",
    iconName: "ShieldCheck",
    tier: "cyan",
    category: "Software Security",
    metrics: "Zero Vulnerabilities",
    verificationUrl: "https://example.com/achievements/security",
    highlights: ["RBAC Enforcement", "JWT Security", "OWASP Best Practices"],
    accent: "cyan",
  },
  {
    id: "badge-05",
    title: "High-Performance 3D Web Pioneer",
    issuer: "Creative Web Guild",
    description: "Engineered 60 FPS WebGL experiences with dynamic lighting and camera transitions on mobile and desktop viewports.",
    dateEarned: "2025 // Verified",
    iconName: "Zap",
    tier: "red",
    category: "Creative Engineering",
    metrics: "60 FPS WebGL Engine",
    verificationUrl: "https://example.com/achievements/webgl",
    highlights: ["Three.js Shader Optimization", "Asset Compression", "GPU Memory Management"],
    accent: "red",
  },
  {
    id: "badge-06",
    title: "Enterprise UI/UX Excellence",
    issuer: "Design & Frontend Syndicate",
    description: "Crafted high-contrast, accessible dark HUD dashboards with sub-second data streaming rendering.",
    dateEarned: "2024 // Verified",
    iconName: "Target",
    tier: "gold",
    category: "UI/UX Engineering",
    metrics: "100% Responsive Grid",
    verificationUrl: "https://example.com/achievements/uiux",
    highlights: ["Glassmorphism", "Micro-Interactions", "High Contrast Mode"],
    accent: "gold",
  },
];
