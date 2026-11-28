export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  badge: string;
  status: "ONLINE" | "DEPLOYED" | "ACTIVE_SYSTEM";
  featured?: boolean;
  accent: "cyan" | "red";
  image: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  demoUrl: string;
  githubUrl?: string;
  telemetry: {
    engine: string;
    metrics: string;
    specialFeature: string;
  };
}

export const REAL_PROJECTS_DATA: ProjectItem[] = [
  {
    id: "solarverse",
    number: "01",
    title: "SolarVerse",
    tagline: "Interactive 3D Solar System with AI Voice Guidance & Cinematic Camera Transitions",
    category: "Interactive 3D Web & AI",
    badge: "Featured 3D Experience",
    status: "ONLINE",
    featured: true,
    accent: "cyan",
    image: "/projects/solarverse.jpg",
    overview:
      "SolarVerse is an immersive 3D solar system experience where users explore celestial bodies through a photorealistic interactive 3D environment equipped with AI-powered voice narration and cinematic camera choreography.",
    problem:
      "Traditional astronomy education relies on static 2D textbook diagrams and flat web pages that fail to convey orbital scales, relative planetary velocities, celestial depth, and engaging spatial context.",
    solution:
      "Constructed a high-fidelity 3D WebGL environment enabling freeform spatial exploration, planet fly-bys, real-time lighting shaders, and an integrated AI voice companion that narrates planetary science as users navigate through space.",
    features: [
      "Interactive 3D planets with photorealistic textures & orbital paths",
      "AI-powered voice guide providing contextual astronomical narration",
      "Cinematic camera transitions smoothly jumping between planetary orbits",
      "Realistic cosmic space environment with dynamic lighting & starfield",
      "Full responsive design optimized for mobile and desktop screens",
    ],
    techStack: [
      "Three.js",
      "React",
      "WebGL",
      "AI Voice Integration",
      "GSAP",
      "Tailwind CSS",
    ],
    demoUrl: "https://akshath-solarverse.surge.sh/",
    githubUrl: "https://lnkd.in/dPqibTfd",
    telemetry: {
      engine: "Three.js / WebGL",
      metrics: "60 FPS Render",
      specialFeature: "AI Voice Narration",
    },
  },
  {
    id: "akshath-enterprise-engine",
    number: "02",
    title: "Akshath Enterprise Engine",
    tagline: "Modern Enterprise Analytics Dashboard with Dynamic Real-Time Data Visualization",
    category: "Enterprise Analytics & UI/UX",
    badge: "Enterprise Platform",
    status: "DEPLOYED",
    featured: false,
    accent: "cyan",
    image: "/projects/enterprise_engine.png",
    overview:
      "Akshath Enterprise Engine is a modern enterprise analytics platform featuring interactive analytics, real-time performance metrics, and dynamic data visualization engineered for high-throughput enterprise operations.",
    problem:
      "Enterprise software frequently suffers from clunky legacy tables, sluggish chart rendering, high cognitive load, and poor responsiveness across varying corporate device viewports.",
    solution:
      "Delivered a modern dark-theme enterprise dashboard with sophisticated glassmorphism, responsive data visualization widgets, dynamic metric streaming, and optimized DOM rendering for high-volume telemetry.",
    features: [
      "Interactive analytics dashboard with modular widget customization",
      "Real-time performance metrics and live server telemetry feeds",
      "Dynamic data visualization with interactive charts & graphs",
      "Modern enterprise UI/UX featuring high-contrast readability",
      "Dark theme with refined glassmorphism and subtle border glows",
      "Fully responsive layout across mobile, tablet, and ultra-wide displays",
      "Performance optimization for sub-second telemetry updates",
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Data Visualization",
      "Tailwind CSS",
      "Glassmorphism UI",
    ],
    demoUrl: "https://akshath-enterprise.vercel.app/",
    githubUrl: "https://lnkd.in/gjKjEJEi",
    telemetry: {
      engine: "Next.js / TypeScript",
      metrics: "Live Data Stream",
      specialFeature: "Enterprise Dark HUD",
    },
  },
  {
    id: "resumeai",
    number: "03",
    title: "ResumeAI",
    tagline: "AI-Powered Career Platform, Resume Optimizer & ATS Job Matcher",
    category: "AI EdTech & Career Systems",
    badge: "AI Career Engine",
    status: "ONLINE",
    featured: false,
    accent: "cyan",
    image: "/projects/resumeai.jpg",
    overview:
      "ResumeAI is a full-stack AI career platform built with Next.js, TypeScript, and Firebase that empowers students and job seekers to build ATS-ready resumes, match targeted job descriptions, and practice with AI mock interviews.",
    problem:
      "Over 75% of resumes are discarded by automated ATS screeners before a human recruiter reviews them, while job seekers lack personalized coaching to tailor their skills and prepare for technical interviews.",
    solution:
      "Engineered a full-stack application combining Next.js frontend workflows, Firebase data persistence, 50+ industry-crafted templates, real-time AI keyword optimization against live job descriptions, and simulated AI interview sessions.",
    features: [
      "AI resume builder generating tailored bullet points and summaries",
      "50+ professional, recruiter-approved resume templates",
      "AI resume optimizer highlighting impact verbs and measurable metrics",
      "ATS parser and targeted job description semantic matching",
      "Interactive AI mock interviews with instant feedback scoring",
      "Comprehensive career readiness dashboard tracking applications",
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Firebase",
      "AI Integration",
    ],
    demoUrl: "https://resume-app-ten-nu.vercel.app/",
    githubUrl: "https://lnkd.in/gzZtJsgx",
    telemetry: {
      engine: "Next.js / Firebase",
      metrics: "50+ Templates",
      specialFeature: "AI Mock Interviews",
    },
  },
  {
    id: "disruption-healer",
    number: "04",
    title: "Disruption Healer",
    tagline: "Autonomous Multi-Agent AI Supply Chain Recovery System",
    category: "Autonomous Multi-Agent Systems",
    badge: "Multi-Agent AI",
    status: "ACTIVE_SYSTEM",
    featured: true,
    accent: "red",
    image: "/projects/disruption_healer.jpg",
    overview:
      "Disruption Healer is a full-stack, AI-powered supply chain resilience platform built with Next.js, Python, FastAPI, LangGraph, and Firebase that detects disruptions, analyzes operational impact, and recommends recovery strategies.",
    problem:
      "Supply chain disruptions—such as port congestion, supplier bottlenecks, and unexpected material shortages—cascade rapidly across procurement and distribution, costing enterprises millions while manual diagnosis takes days.",
    solution:
      "Engineered a full-stack Next.js and FastAPI system orchestrating specialized LangGraph AI agents (Supply Chain, Procurement, Logistics, and Inventory) backed by Firebase workspaces and deployed on Vercel with human-in-the-loop approvals.",
    features: [
      "AI-powered disruption detection continuously scanning global signals",
      "Multi-agent collaborative intelligence powered by LangGraph",
      "What-if recovery strategy simulation comparing cost vs. delivery time",
      "Human-in-the-loop decision-making and automated mitigation sign-off",
      "Secure role-based workspaces for cross-functional enterprise teams",
      "Dedicated Supply Chain Manager command dashboard",
      "Procurement Manager dashboard for vendor rerouting",
      "Logistics Manager dashboard with active transit re-routing",
      "Inventory Manager dashboard for buffer stock rebalancing",
    ],
    techStack: [
      "Next.js",
      "React",
      "Python",
      "FastAPI",
      "LangGraph",
      "Firebase",
      "Vercel",
    ],
    demoUrl: "https://disruption-healer.vercel.app/",
    githubUrl: "https://github.com/theakshath/supplychain",
    telemetry: {
      engine: "LangGraph / Python",
      metrics: "4 Specialized Agents",
      specialFeature: "Autonomous Recovery",
    },
  },
];
