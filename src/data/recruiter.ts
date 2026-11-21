export interface RecruiterMetric {
  label: string;
  value: string;
  highlight: string;
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  location: string;
  timeline: string;
  status: string;
  highlights: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  timeline: string;
  type: string;
  description: string;
  highlights: string[];
}

export interface RecruiterQuickView {
  tldr: string;
  targetRoles: string[];
  primaryStack: string[];
  keyStrengths: string[];
  metrics: RecruiterMetric[];
}

export interface RecruiterData {
  name: string;
  headline: string;
  bio: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  availability: string;
  resumePdfUrl: string;
  quickView: RecruiterQuickView;
  education: EducationItem[];
  experience: ExperienceItem[];
  skills: {
    frontend: string[];
    fullstackBackend: string[];
    animation3d: string[];
    aiAndAgents: string[];
    toolsAndDevOps: string[];
  };
}

export const RECRUITER_PROFILE: RecruiterData = {
  name: "Akshath CH",
  headline: "Creative Frontend Developer & AI Web Systems Engineer",
  bio: "Passionate Computer Science Engineering developer at Bapuji Institute of Engineering & Technology, Davangere. Specializing in high-performance Next.js architectures, interactive Three.js 3D WebGL experiences, and autonomous AI agents powered by LangGraph.",
  location: "Davangere, Karnataka, India",
  email: "akshathch567@gmail.com",
  linkedin: "https://www.linkedin.com/in/akshath-ch-8a0b19384",
  github: "https://github.com/akshath",
  availability: "Open to Creative Frontend Roles, Full-Stack AI Collaborations & High-Impact Opportunities",
  resumePdfUrl: "/resume.pdf",

  quickView: {
    tldr: "Creative Frontend & Systems Developer with production experience building 3D WebGL graphics (Three.js), modern enterprise web apps (Next.js 15, TypeScript), and multi-agent AI platforms (LangGraph, FastAPI). Double national hackathon competitor with 8+ verifiable cloud and AI credentials.",
    targetRoles: [
      "Creative Frontend Developer",
      "Next.js / React Web Engineer",
      "3D WebGL / Interactive Developer",
      "AI Systems & Frontend Integrator",
    ],
    primaryStack: [
      "Next.js 15",
      "React",
      "TypeScript",
      "Three.js / WebGL",
      "Tailwind CSS",
      "Python / FastAPI",
      "LangGraph AI",
      "Firebase",
    ],
    keyStrengths: [
      "Interactive 3D Graphics: Fluid Three.js/WebGL scenes, custom shaders, and cinematic GSAP camera controls.",
      "Production-Grade Next.js: High-contrast responsive HUD interfaces, server components, and performance optimizations.",
      "Autonomous AI Integrations: Multi-agent systems with LangGraph, voice synthesis, and real-time streaming APIs.",
      "Rapid Competitive Prototyping: Proven hackathon finalist velocity across KLE Tech Belagavi & RVITM Bengaluru.",
    ],
    metrics: [
      { label: "Production Projects", value: "4", highlight: "Interactive Demos & Repos" },
      { label: "National Hackathons", value: "2", highlight: "Belagavi & RVITM Finalist" },
      { label: "Verifiable Badges", value: "8+", highlight: "Google Cloud, IBM, Infosys" },
      { label: "Technical Skills", value: "25+", highlight: "Frontend, 3D, Backend & AI" },
    ],
  },

  education: [
    {
      degree: "Bachelor of Technology (B.Tech)",
      field: "Computer Science and Engineering",
      institution: "Bapuji Institute of Engineering & Technology (BIET)",
      location: "Davangere, Karnataka, India",
      timeline: "2025 – Present",
      status: "Active Engineering Student",
      highlights: [
        "Core focus on Data Structures, Algorithms, Software Engineering, and AI systems.",
        "Active contributor to departmental technical clubs and coding competitions.",
        "Participant in Opticode 2.0 organized by the Department of Computer Science & Engineering.",
      ],
    },
  ],

  experience: [
    {
      role: "Co-Founder & Chief Knowledge Officer (CKO)",
      organization: "RootNode Rebels",
      location: "Davangere, Karnataka, India",
      timeline: "July 2026 – Present",
      type: "Technical Innovation & Hackathon Squad",
      description: "Leading technical research, competitive hackathon architecture, and software design across emergency management and AI systems.",
      highlights: [
        "Architected RescueAI at Hack Genesis 2026 (IEEE Student Branch, KLE Tech Belagavi).",
        "Engineered real-time telemetry, citizen SOS, and geospatial mapping prototypes.",
        "Collaborated across cross-functional 4-person development rosters under tight 36-hour sprint deadlines.",
      ],
    },
  ],

  skills: {
    frontend: [
      "Next.js 15",
      "React",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Responsive Web Design",
      "Design Systems",
    ],
    fullstackBackend: [
      "Node.js",
      "Python",
      "FastAPI",
      "RESTful APIs",
      "Firebase",
      "Supabase",
    ],
    animation3d: [
      "Three.js",
      "React Three Fiber",
      "WebGL Shaders",
      "GSAP (GreenSock)",
      "Framer Motion",
    ],
    aiAndAgents: [
      "LangGraph",
      "Multi-Agent AI Workflows",
      "AI Speech & Audio Synthesis",
      "LLM API Integration",
      "Computer Vision & NLP Fundamentals",
    ],
    toolsAndDevOps: [
      "Git",
      "GitHub",
      "VS Code",
      "Vercel Deployment",
      "Google Cloud Platform (GCP)",
      "Linux / Terminal",
    ],
  },
};
