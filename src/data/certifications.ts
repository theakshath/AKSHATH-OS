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
  "Software Engineering",
  "Problem Solving",
  "Frontend & 3D",
] as const;

export type CertificationCategory = (typeof CERTIFICATION_CATEGORIES)[number];

/**
 * Authentic Certificates Data for Akshath CH
 */
export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: "gcp-gemini-enterprise",
    number: "01",
    name: "Create Your First Gemini Enterprise Application",
    issuer: "Google Cloud (Credly Verified)",
    issueDate: "2026",
    credentialId: "338285e9-56e8-49c8-8f49-7fbead3d2cc7",
    verificationUrl:
      "https://www.credly.com/badges/338285e9-56e8-49c8-8f49-7fbead3d2cc7/public_url",
    image: "/certificates/gcp_gemini_enterprise.png",
    category: "AI & Cloud",
    skillsCovered: [
      "Google Gemini",
      "Generative AI",
      "Enterprise Application Architecture",
      "Google Cloud AI",
      "Prompt Engineering",
    ],
    description:
      "Earned the Create Your First Gemini Enterprise Application skill badge issued by Google Cloud via Credly. Demonstrates practical competence in building, configuring, and deploying enterprise-grade generative AI applications powered by the Google Gemini model family.",
    status: "VERIFIED",
    accent: "cyan",
  },
  {
    id: "gcp-compute-basics",
    number: "02",
    name: "The Basics of Google Cloud Compute",
    issuer: "Google Cloud (Credly Verified)",
    issueDate: "2026",
    credentialId: "18936d81-d013-4395-8344-965c5b7dc5d7",
    verificationUrl:
      "https://www.credly.com/badges/18936d81-d013-4395-8344-965c5b7dc5d7/linked_in?t=tn2hrd",
    image: "/certificates/gcp_compute_basics.png",
    category: "AI & Cloud",
    skillsCovered: [
      "Google Cloud Compute",
      "Compute Engine",
      "Virtual Machines",
      "Infrastructure Modernization",
      "Cloud Architecture",
    ],
    description:
      "Earned The Basics of Google Cloud Compute skill badge from Google Cloud via Credly. Validates foundational knowledge of cloud infrastructure modernization, Google Compute Engine virtual machines, persistent disk management, and compute lifecycle orchestration.",
    status: "VERIFIED",
    accent: "emerald",
  },
  {
    id: "gcp-iam-service-accounts",
    number: "03",
    name: "Configure Service Accounts and IAM Roles for Google Cloud",
    issuer: "Google Cloud (Credly Verified)",
    issueDate: "2026",
    credentialId: "809de5d5-1704-414c-a6fc-263369d99ee2",
    verificationUrl:
      "https://www.credly.com/badges/809de5d5-1704-414c-a6fc-263369d99ee2/linked_in?t=tn2i2h",
    image: "/certificates/gcp_iam_service_accounts.jpg",
    category: "Software Engineering",
    skillsCovered: [
      "Google Cloud IAM",
      "Service Accounts",
      "Cloud Security",
      "Role-Based Access Control (RBAC)",
      "Least Privilege Security",
    ],
    description:
      "Earned the Configure Service Accounts and IAM Roles for Google Cloud skill badge from Google Cloud via Credly. Validates cloud security implementation, Identity and Access Management (IAM), custom role definitions, and secure service account governance.",
    status: "VERIFIED",
    accent: "red",
  },
  {
    id: "gcp-speech-language-apis",
    number: "04",
    name: "Implement Speech and Language Solutions with Pre-trained APIs",
    issuer: "Google Cloud (Credly Verified)",
    issueDate: "2026",
    credentialId: "c095eb1d-d225-45ba-9316-44c202a9fe7c",
    verificationUrl:
      "https://www.credly.com/badges/c095eb1d-d225-45ba-9316-44c202a9fe7c/linked_in?t=tn2i63",
    image: "/certificates/gcp_speech_language_apis.png",
    category: "AI & Cloud",
    skillsCovered: [
      "Cloud Speech API",
      "Natural Language Processing",
      "Pre-trained AI Models",
      "Google Cloud AI",
      "Speech-to-Text Solutions",
    ],
    description:
      "Earned the Implement Speech and Language Solutions with Pre-trained APIs (Cloud Speech API: 3 Ways) skill badge from Google Cloud via Credly. Demonstrates practical expertise in speech recognition, audio transcription, and integrating pre-trained AI language APIs into production systems.",
    status: "VERIFIED",
    accent: "cyan",
  },
  {
    id: "google-game-on",
    number: "05",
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
    number: "06",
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
    number: "07",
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
    number: "08",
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
    number: "09",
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
    id: "badge-gcp-gemini",
    title: "Create Your First Gemini Enterprise Application",
    issuer: "Google Cloud",
    description:
      "Earned skill badge for building and deploying enterprise generative AI applications powered by Google Gemini via Google Cloud.",
    dateEarned: "2026",
    image: "/certificates/gcp_gemini_enterprise.png",
    iconName: "Cpu",
    tier: "platinum",
    category: "Generative AI",
    metrics: "Credly Verified Badge",
    verificationUrl:
      "https://www.credly.com/badges/338285e9-56e8-49c8-8f49-7fbead3d2cc7/public_url",
    highlights: ["Google Gemini Integration", "Enterprise AI Architecture", "Cloud Vertex AI"],
    accent: "cyan",
  },
  {
    id: "badge-gcp-compute",
    title: "The Basics of Google Cloud Compute",
    issuer: "Google Cloud",
    description:
      "Validated foundational infrastructure modernization, Compute Engine virtual machines, and cloud workload management.",
    dateEarned: "2026",
    image: "/certificates/gcp_compute_basics.png",
    iconName: "Zap",
    tier: "emerald",
    category: "Cloud Infrastructure",
    metrics: "Credly Verified Badge",
    verificationUrl:
      "https://www.credly.com/badges/18936d81-d013-4395-8344-965c5b7dc5d7/linked_in?t=tn2hrd",
    highlights: ["Compute Engine Instances", "Infrastructure Modernization", "VM Orchestration"],
    accent: "emerald",
  },
  {
    id: "badge-gcp-iam",
    title: "Configure Service Accounts and IAM Roles",
    issuer: "Google Cloud",
    description:
      "Demonstrated cloud security governance, least privilege permissions, service account security, and IAM role configuration.",
    dateEarned: "2026",
    image: "/certificates/gcp_iam_service_accounts.jpg",
    iconName: "ShieldCheck",
    tier: "red",
    category: "Cloud Security",
    metrics: "Credly Verified Badge",
    verificationUrl:
      "https://www.credly.com/badges/809de5d5-1704-414c-a6fc-263369d99ee2/linked_in?t=tn2i2h",
    highlights: ["IAM Role Assignment", "Service Account Security", "Least Privilege RBAC"],
    accent: "red",
  },
  {
    id: "badge-gcp-speech",
    title: "Speech and Language Solutions with Pre-trained APIs",
    issuer: "Google Cloud",
    description:
      "Mastered speech-to-text, natural language analysis, and pre-trained AI language API integrations for production systems.",
    dateEarned: "2026",
    image: "/certificates/gcp_speech_language_apis.png",
    iconName: "Flame",
    tier: "cyan",
    category: "AI & Speech Solutions",
    metrics: "Credly Verified Badge",
    verificationUrl:
      "https://www.credly.com/badges/c095eb1d-d225-45ba-9316-44c202a9fe7c/linked_in?t=tn2i63",
    highlights: ["Cloud Speech API", "Natural Language APIs", "Audio Transcription"],
    accent: "cyan",
  },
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
