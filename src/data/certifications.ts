/**
 * AKSHATH.OS Certifications & Achievements Vault
 * 
 * Centralized, strongly-typed repository for verified credentials, certificates,
 * and competitive badges earned by Akshath CH.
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
  image?: string;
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
  "AI & Cloud",
  "Problem Solving",
  "Frontend & 3D",
  "Software Engineering",
] as const;

export type CertificationCategory = (typeof CERTIFICATION_CATEGORIES)[number];

/**
 * Authentic Certificates Data for Akshath CH
 */
export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: "google-game-on",
    number: "01",
    name: "Game On: Imagine the Impossible — Product Trial",
    issuer: "Google (Google Student Ambassador Program 2026)",
    issueDate: "14 November 2026",
    credentialId: "GOOGLE-GSAP-GAMEON-2026",
    verificationUrl: undefined,
    image: "/certificates/google_game_on.jpg",
    category: "AI & Cloud",
    skillsCovered: [
      "Google Gemini",
      "Nano Banana",
      "AI Game Design",
      "Creative Prompting",
      "Generative AI",
      "Visual Prototyping",
    ],
    description:
      "Successfully participated in Google's Game On: Imagine the Impossible — Product Trial, organized under the Google Student Ambassador Program 2026. Explored AI-powered creativity by conceptualizing an original game concept powered by Google Gemini and bringing its universe to life visually with Nano Banana.",
    status: "VERIFIED",
    accent: "cyan",
  },
  {
    id: "infosys-ai-foundation",
    number: "02",
    name: "Artificial Intelligence Foundation Certification",
    issuer: "Infosys Springboard (Infosys Limited)",
    issueDate: "June 7, 2026",
    credentialId: "INFOSYS-AI-FOUNDATION-2026",
    verificationUrl: "https://verify.onwingspan.com/",
    image: "/certificates/infosys_ai_foundation.jpg",
    category: "AI & Cloud",
    skillsCovered: [
      "Artificial Intelligence",
      "Machine Learning Workflows",
      "Neural Networks",
      "Enterprise AI Applications",
      "Analytical Problem Solving",
    ],
    description:
      "Earned the Artificial Intelligence Foundation Certification offered by Infosys through Infosys Springboard under Senior VP Satheesha B. Nanjappa. Built a strong foundation in AI principles, machine learning workflows, neural network architectures, and real-world industrial AI applications across modern sectors.",
    status: "VERIFIED",
    accent: "emerald",
  },
  {
    id: "ibm-python-data-science",
    number: "03",
    name: "Python 101 for Data Science (PY0101EN)",
    issuer: "IBM / Cognitive Class (IBM Developer Skills Network)",
    issueDate: "June 23, 2026",
    credentialId: "05d28820d4cd4f77bdd704930b03092a",
    verificationUrl:
      "https://courses.cognitiveclass.ai/certificates/05d28820d4cd4f77bdd704930b03092a#",
    image: "/certificates/ibm_python_data_science.jpg",
    category: "AI & Cloud",
    skillsCovered: [
      "Python Programming",
      "Data Science Fundamentals",
      "Data Structures",
      "Functions & Logic",
      "Data Analysis",
    ],
    description:
      "Successfully completed and received a passing grade in Python 101 for Data Science (PY0101EN), provided by IBM through Cognitive Class. Strengthened core proficiency in Python syntax, data structures, functional programming, and essential data science analytical workflows.",
    status: "VERIFIED",
    accent: "cyan",
  },
  {
    id: "ibm-ai-language-vision",
    number: "04",
    name: "AI Fundamentals: Language and Vision in AI",
    issuer: "IBM SkillsBuild",
    issueDate: "2026",
    credentialId: "IBM-SKILLSBUILD-LV-2026",
    verificationUrl: "https://skillsbuild.org/",
    image: "/certificates/ibm_ai_fundamentals_badge.png",
    category: "AI & Cloud",
    skillsCovered: [
      "Natural Language Processing (NLP)",
      "Computer Vision",
      "Deep Learning Foundations",
      "Language Models",
      "Visual Information Processing",
    ],
    description:
      "Successfully completed the AI Fundamentals: Language and Vision in AI certification from IBM SkillsBuild. Explored core Artificial Intelligence mechanisms with dedicated specialization in how AI operates with natural language and visual perception systems for real-world applications.",
    status: "VERIFIED",
    accent: "red",
  },
  {
    id: "opticode-2",
    number: "05",
    name: "Opticode 2.0 — Certificate of Participation",
    issuer: "Technical Club, Dept. of CSE, Bapuji Institute of Engineering and Technology (BIET)",
    issueDate: "01 April 2026",
    credentialId: "BIET-CSE-OPTICODE-2026",
    verificationUrl: undefined,
    image: "/certificates/opticode_2.0.jpg",
    category: "Problem Solving",
    skillsCovered: [
      "Competitive Programming",
      "Algorithmic Thinking",
      "Data Structures",
      "Speed Optimization",
      "Technical Problem Solving",
    ],
    description:
      "Participated in Opticode 2.0, organized by the Technical Club, Department of Computer Science and Engineering at Bapuji Institute of Engineering and Technology (BIET), Davangere. Explored technical challenges, sharpened coding precision, and engaged actively with the tech engineering community.",
    status: "COMPLETED",
    accent: "cyan",
  },
];

/**
 * Authentic Badges and Achievements Data for Akshath CH
 */
export const ACHIEVEMENTS_DATA: AchievementBadgeItem[] = [
  {
    id: "badge-google-gameon",
    title: "Game On: Imagine the Impossible — AI Innovator",
    issuer: "Google Student Ambassador Program 2026",
    description:
      "Conceptualized an original interactive game concept using Google Gemini and brought the game universe to life visually with Nano Banana during the Product Trial.",
    dateEarned: "14 November 2026",
    image: "/certificates/google_game_on.jpg",
    iconName: "Trophy",
    tier: "gold",
    category: "AI & Game Design",
    metrics: "Google Ambassador Program",
    highlights: ["Google Gemini Integration", "Nano Banana Worlds", "Creative Prompt Engineering"],
    accent: "gold",
  },
  {
    id: "badge-ibm-skillsbuild",
    title: "AI Fundamentals: Language and Vision in AI",
    issuer: "IBM SkillsBuild",
    description:
      "Mastered foundational principles of natural language processing and computer vision systems within modern artificial intelligence architectures.",
    dateEarned: "2026",
    image: "/certificates/ibm_ai_fundamentals_badge.png",
    iconName: "Cpu",
    tier: "red",
    category: "AI & Cognitive Computing",
    metrics: "Verified IBM Badge",
    verificationUrl: "https://skillsbuild.org/",
    highlights: ["Natural Language Processing", "Computer Vision", "Deep Learning Foundations"],
    accent: "red",
  },
  {
    id: "badge-infosys-ai",
    title: "Artificial Intelligence Foundation",
    issuer: "Infosys Springboard",
    description:
      "Verified mastery over machine learning workflows, deep neural network concepts, and enterprise artificial intelligence use cases.",
    dateEarned: "June 7, 2026",
    image: "/certificates/infosys_ai_foundation.jpg",
    iconName: "Award",
    tier: "emerald",
    category: "Enterprise AI",
    metrics: "Official Certification",
    verificationUrl: "https://verify.onwingspan.com/",
    highlights: ["Neural Networks", "ML Pipelines", "Industry Case Studies"],
    accent: "emerald",
  },
  {
    id: "badge-ibm-python",
    title: "Python 101 for Data Science",
    issuer: "IBM / Cognitive Class",
    description:
      "Demonstrated practical programming proficiency in Python data structures, functional analysis, and algorithmic data workflows.",
    dateEarned: "June 23, 2026",
    image: "/certificates/ibm_python_data_science.jpg",
    iconName: "Flame",
    tier: "cyan",
    category: "Data Science & Python",
    metrics: "Passing Grade // PY0101EN",
    verificationUrl:
      "https://courses.cognitiveclass.ai/certificates/05d28820d4cd4f77bdd704930b03092a#",
    highlights: ["Python Data Structures", "Functional Programming", "Data Science Foundations"],
    accent: "cyan",
  },
  {
    id: "badge-opticode-biet",
    title: "Opticode 2.0 Technical Challenge",
    issuer: "Technical Club, Dept. of CSE, BIET",
    description:
      "Competed in intensive algorithmic and speed-coding challenges hosted by the Department of Computer Science & Engineering, BIET Davangere.",
    dateEarned: "01 April 2026",
    image: "/certificates/opticode_2.0.jpg",
    iconName: "Target",
    tier: "platinum",
    category: "Competitive Coding",
    metrics: "Technical Club Participant",
    highlights: ["Algorithmic Problem Solving", "Speed Optimization", "Technical Community Engagement"],
    accent: "cyan",
  },
  {
    id: "badge-3d-webgl",
    title: "Interactive 3D WebGL Pioneer",
    issuer: "Creative Web Engineering",
    description:
      "Engineered real-time 60 FPS Three.js and WebGL interactive 3D simulations with custom shaders, dynamic lighting, and cinematic camera choreography.",
    dateEarned: "2026",
    iconName: "Zap",
    tier: "gold",
    category: "Creative Engineering",
    metrics: "60 FPS 3D Web Core",
    highlights: ["Three.js / WebGL", "SolarVerse Engine", "Holographic UI Architecture"],
    accent: "gold",
  },
];
