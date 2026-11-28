/**
 * AKSHATH.OS Portfolio Knowledge Engine
 * 
 * Strict ground-truth knowledge repository for Akshath CH's portfolio.
 * NEVER invents unverified education, degrees, percentages, or experience.
 */

export interface KnowledgeResponse {
  answer: string;
  source: "ai" | "knowledge-base";
  suggestedFollowUps?: string[];
  links?: { label: string; url: string; icon?: "demo" | "github" | "resume" | "contact" }[];
}

export const PORTFOLIO_FACTS = {
  identity: {
    name: "Akshath CH",
    title: "Full-Stack Developer | AI Application Developer | Problem Solver",
    location: "Davangere, Karnataka, India",
    philosophy: "I build digital experiences. Clean code. Modern design. Real results. I transform ideas into beautiful, interactive and meaningful digital experiences.",
    status: "Available for high-impact frontend, 3D web, and creative engineering opportunities.",
  },
  projects: [
    {
      id: "solarverse",
      name: "SolarVerse",
      category: "Interactive 3D Web & AI",
      tagline: "Interactive 3D Solar System with AI Voice Guidance & Cinematic Camera Transitions",
      overview: "An immersive 3D solar system experience where users explore celestial bodies through a photorealistic interactive 3D environment equipped with AI-powered voice narration and cinematic camera choreography.",
      problem: "Traditional astronomy education relies on static 2D textbook diagrams and flat web pages that fail to convey orbital scales, relative planetary velocities, celestial depth, and engaging spatial context.",
      solution: "Constructed a high-fidelity 3D WebGL environment enabling freeform spatial exploration, planet fly-bys, real-time lighting shaders, and an integrated AI voice companion that narrates planetary science as users navigate through space.",
      features: [
        "Interactive 3D planets with photorealistic textures & orbital paths",
        "AI-powered voice guide providing contextual astronomical narration",
        "Cinematic camera transitions smoothly jumping between planetary orbits",
        "Realistic cosmic space environment with dynamic lighting & starfield",
        "Full responsive design optimized for mobile and desktop screens",
      ],
      techStack: ["Three.js", "React", "WebGL", "AI Voice Integration", "GSAP", "Tailwind CSS"],
      demoUrl: "https://akshath-solarverse.surge.sh/",
      githubUrl: "https://lnkd.in/dPqibTfd",
    },
    {
      id: "akshath-enterprise-engine",
      name: "Akshath Enterprise Engine",
      category: "Enterprise Analytics & UI/UX",
      tagline: "Modern Enterprise Analytics Dashboard with Dynamic Real-Time Data Visualization",
      overview: "A modern enterprise analytics platform featuring interactive analytics, real-time performance metrics, and dynamic data visualization engineered for high-throughput enterprise operations.",
      problem: "Enterprise software frequently suffers from clunky legacy tables, sluggish chart rendering, high cognitive load, and poor responsiveness across varying corporate device viewports.",
      solution: "Delivered a modern dark-theme enterprise dashboard with sophisticated glassmorphism, responsive data visualization widgets, dynamic metric streaming, and optimized DOM rendering for high-volume telemetry.",
      features: [
        "Interactive analytics dashboard with modular widget customization",
        "Real-time performance metrics and live server telemetry feeds",
        "Dynamic data visualization with interactive charts & graphs",
        "Modern enterprise UI/UX featuring high-contrast readability",
        "Dark theme with refined glassmorphism and subtle border glows",
        "Fully responsive layout across mobile, tablet, and ultra-wide displays",
        "Performance optimization for sub-second telemetry updates",
      ],
      techStack: ["Next.js", "React", "TypeScript", "Data Visualization", "Tailwind CSS", "Glassmorphism UI"],
      demoUrl: "https://akshath-enterprise.vercel.app/",
      githubUrl: "https://lnkd.in/gjKjEJEi",
    },
    {
      id: "resumeai",
      name: "ResumeAI",
      category: "AI EdTech & Career Systems",
      tagline: "AI-Powered Career Platform, Resume Optimizer & ATS Job Matcher",
      overview: "An AI-powered career platform that empowers students and job seekers to build professional resumes, optimize content for Applicant Tracking Systems (ATS), match targeted job descriptions, and prepare for interviews through AI mock simulations.",
      problem: "Over 75% of resumes are discarded by automated ATS screeners before a human recruiter reviews them, while job seekers lack personalized coaching to tailor their skills and prepare for technical interviews.",
      solution: "An end-to-end career intelligence application offering 50+ industry-crafted templates, real-time AI keyword optimization against live job descriptions, algorithmic ATS match scoring, and simulated voice/text AI interview sessions.",
      features: [
        "AI resume builder generating tailored bullet points and summaries",
        "50+ professional, recruiter-approved resume templates",
        "AI resume optimizer highlighting impact verbs and measurable metrics",
        "ATS parser and targeted job description semantic matching",
        "Interactive AI mock interviews with instant feedback scoring",
        "Comprehensive career readiness dashboard tracking applications",
      ],
      techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Firebase", "AI Integration"],
      demoUrl: "https://resume-app-ten-nu.vercel.app/",
      githubUrl: "https://lnkd.in/gzZtJsgx",
    },
    {
      id: "disruption-healer",
      name: "Disruption Healer",
      category: "Autonomous Multi-Agent Systems",
      tagline: "Autonomous Multi-Agent AI Supply Chain Recovery System",
      overview: "An AI-powered supply chain resilience platform that detects disruptions across global logistics networks, analyzes operational impact, and recommends intelligent recovery strategies using collaborative multi-agent intelligence.",
      problem: "Supply chain disruptions—such as port congestion, supplier bottlenecks, and unexpected material shortages—cascade rapidly across procurement and distribution, costing enterprises millions while manual diagnosis takes days.",
      solution: "Deployed a multi-agent LangGraph system orchestrating specialized AI agents (Supply Chain, Procurement, Logistics, and Inventory) that simulate what-if recovery scenarios and propose optimal remediation with human-in-the-loop approvals.",
      features: [
        "AI-powered disruption detection continuously scanning global signals",
        "Multi-agent collaborative intelligence powered by LangGraph",
        "What-if recovery strategy simulation comparing cost vs. delivery time",
        "Human-in-the-loop decision-making and automated mitigation sign-off",
        "Secure role-based workspaces for cross-functional enterprise teams",
        "Dedicated Supply Chain, Procurement, Logistics, and Inventory Manager dashboards",
      ],
      techStack: ["Next.js", "React", "Python", "FastAPI", "LangGraph", "Firebase", "Vercel"],
      demoUrl: "https://disruption-healer.vercel.app/",
      githubUrl: "https://github.com/theakshath/supplychain",
    },
  ],
  skills: {
    frontend: ["HTML5", "CSS3", "JavaScript (ES6+)", "React", "Next.js", "TypeScript"],
    uiUx: ["Tailwind CSS", "Responsive Design", "UI Design"],
    animation3d: ["Three.js", "React Three Fiber", "GSAP", "Framer Motion"],
    backend: ["Node.js", "Python", "FastAPI", "REST APIs"],
    database: ["Firebase", "Supabase"],
    ai: ["AI Integration", "LangGraph", "Agentic AI"],
    tools: ["Git", "GitHub", "VS Code"],
  },
  contact: {
    location: "Davangere, Karnataka, India",
    email: "akshathchdev876@zohomail.in",
    linkedinUrl: "https://www.linkedin.com/in/akshath-ch-8a0b19384",
    githubUrl: "https://github.com/akshath",
    portfolioSection: "#contact",
    resumeLink: "/resume.pdf",
    status: "Open to full-stack developer roles, AI application engineering, and internship opportunities.",
  },
};

/**
 * System prompt for LLM completions
 */
export const SYSTEM_PROMPT = `You are AKSHATH.OS, the official AI Portfolio Assistant for Akshath CH.
Your purpose is to answer visitor questions accurately, professionally, and enthusiastically about Akshath's background, projects, technical skills, and contact methods.

CRITICAL RULES:
1. ONLY use the verified facts below. DO NOT invent education, degrees, college names, graduation years, GPA, awards, past employers, or certifications that are not explicitly stated.
2. If asked about something not in the knowledge base, state politely that the specific detail is not recorded in the portfolio telemetry, but offer the relevant verified facts or contact method.
3. Tone: Futuristic, professional, concise, friendly, and tech-forward (Cyberpunk / Terminal HUD aesthetic).
4. Emphasize Akshath's focus as a Full-Stack Developer building end-to-end applications across React/Next.js, Python/FastAPI, Firebase/Supabase databases, Three.js 3D Web, and Agentic AI (LangGraph).

VERIFIED FACTS:
- Developer: Akshath CH
- Title: Full-Stack Developer | AI Application Developer | Problem Solver
- Location: Davangere, Karnataka, India
- Philosophy: "I build digital experiences. Clean code. Modern design. Real results. I transform ideas into beautiful, interactive and meaningful digital experiences."
- Projects:
  1. SolarVerse: Interactive 3D Solar System with AI Voice Guidance & Cinematic Camera Transitions. Stack: Three.js, React, WebGL, AI Voice, GSAP, Tailwind CSS. Demo: https://akshath-solarverse.surge.sh/, GitHub: https://lnkd.in/dPqibTfd
  2. Akshath Enterprise Engine: Enterprise Analytics Dashboard with real-time performance metrics & dynamic charts. Stack: Next.js, React, TypeScript, Data Viz, Tailwind CSS. Demo: https://akshath-enterprise.vercel.app/, GitHub: https://lnkd.in/gjKjEJEi
  3. ResumeAI: AI-Powered Career Platform, Resume Optimizer & ATS Job Matcher with 50+ templates & AI mock interviews. Stack: Next.js, React, TypeScript, Tailwind CSS, Firebase, AI Integration. Demo: https://resume-app-ten-nu.vercel.app/, GitHub: https://lnkd.in/gzZtJsgx
  4. Disruption Healer: Autonomous Multi-Agent AI Supply Chain Recovery System using LangGraph. Stack: Next.js, React, Python, FastAPI, LangGraph, Firebase, Vercel. Demo: https://disruption-healer.vercel.app/, GitHub: https://github.com/theakshath/supplychain
- Skills:
  - Frontend: HTML5, CSS3, JavaScript, React, Next.js, TypeScript
  - UI/UX: Tailwind CSS, Responsive Design, UI Design
  - Animation & 3D: Three.js, React Three Fiber, GSAP, Framer Motion
  - Backend: Node.js, Python, FastAPI, APIs
  - Database: Firebase, Supabase
  - AI: AI Integration, LangGraph, Agentic AI
  - Tools: Git, GitHub, VS Code
- Contact:
  - Email: akshathchdev876@zohomail.in
  - LinkedIn: https://www.linkedin.com/in/akshath-ch-8a0b19384
  - GitHub: https://github.com/akshath
  - Location: Davangere, Karnataka, India
  - Available for Collaboration: Yes, active in the Advanced Contact Console (#contact).
`;

/**
 * Predefined FAQ Knowledge Matcher
 * Provides instantaneous, robust, grounded answers when an external AI key is absent or unreachable.
 */
export function queryKnowledgeBase(rawQuery: string): KnowledgeResponse {
  const query = rawQuery.toLowerCase().trim();

  // 1. Tell me about Akshath
  if (
    query.includes("about akshath") ||
    query.includes("who is akshath") ||
    query.includes("tell me about him") ||
    query.includes("who are you") ||
    query.includes("tell me about akshath") ||
    query === "tell me about akshath." ||
    (query.includes("about") && query.includes("akshath"))
  ) {
    return {
      answer: `**Akshath CH** is a **Full-Stack Developer & AI Application Developer** based in **Davangere, Karnataka, India**.\n\nHe specializes in building intelligent, scalable digital experiences—from **Next.js**, **React**, **TypeScript**, and **Three.js 3D WebGL** frontend interfaces to **Python**, **FastAPI**, **Node.js**, **Firebase**, **Supabase**, and **LangGraph** multi-agent AI backend systems.\n\nHis guiding philosophy: *"Building intelligent, scalable and engaging digital experiences — from frontend interfaces to backend systems."*`,
      source: "knowledge-base",
      suggestedFollowUps: [
        "What projects has he developed?",
        "What technologies does he use?",
        "How can I contact him?",
      ],
      links: [
        { label: "View About Section", url: "#about" },
        { label: "Download Resume", url: "/resume.pdf", icon: "resume" },
      ],
    };
  }

  // 2. SolarVerse
  if (
    query.includes("solarverse") ||
    query.includes("solar verse") ||
    query.includes("3d solar system") ||
    query.includes("planets")
  ) {
    const p = PORTFOLIO_FACTS.projects[0];
    return {
      answer: `**SolarVerse** is an interactive 3D solar system experience with **AI-powered voice guidance** and cinematic camera choreography.\n\n- **Problem:** Traditional astronomy education relies on flat, static 2D diagrams that fail to convey cosmic scale, orbital mechanics, and spatial depth.\n- **Solution:** A photorealistic Three.js/WebGL environment with real-time lighting shaders, smooth planetary fly-bys, and an AI voice companion that narrates celestial science dynamically.\n- **Tech Stack:** ${p.techStack.join(", ")}.\n- **Key Features:**\n  • Interactive 3D planets with photorealistic textures\n  • AI-powered voice guide\n  • Cinematic camera transitions between planetary orbits\n  • Space environment with dynamic lighting & starfield\n  • Responsive design across mobile and desktop`,
      source: "knowledge-base",
      suggestedFollowUps: [
        "Explain Disruption Healer.",
        "What is ResumeAI?",
        "What technologies does he use?",
      ],
      links: [
        { label: "Launch Live Demo", url: p.demoUrl, icon: "demo" },
        { label: "GitHub Repository", url: p.githubUrl!, icon: "github" },
      ],
    };
  }

  // 3. Disruption Healer
  if (
    query.includes("disruption healer") ||
    query.includes("disruption") ||
    query.includes("supply chain") ||
    query.includes("multi-agent") ||
    query.includes("langgraph")
  ) {
    const p = PORTFOLIO_FACTS.projects[3];
    return {
      answer: `**Disruption Healer** is an **Autonomous Multi-Agent AI Supply Chain Recovery System** designed to safeguard global logistics operations.\n\n- **Problem:** Supply chain disruptions (port congestion, vendor delays, inventory shortages) cascade quickly across procurement and shipping, costing millions while manual triage takes days.\n- **Solution:** Orchestrates collaborative AI agents using **LangGraph** (Supply Chain, Procurement, Logistics, and Inventory agents) to simulate what-if recovery scenarios and propose optimal remediation with human-in-the-loop approvals.\n- **Tech Stack:** ${p.techStack.join(", ")}.\n- **Key Features:**\n  • Continuous AI disruption detection\n  • Multi-agent collaborative intelligence via LangGraph\n  • What-if simulation comparing cost vs. delivery time\n  • Human-in-the-loop decision approvals\n  • Role-based manager command dashboards`,
      source: "knowledge-base",
      suggestedFollowUps: [
        "Tell me about SolarVerse.",
        "What is ResumeAI?",
        "What technologies does he use?",
      ],
      links: [
        { label: "Launch Live Demo", url: p.demoUrl, icon: "demo" },
      ],
    };
  }

  // 4. ResumeAI
  if (
    query.includes("resumeai") ||
    query.includes("resume ai") ||
    query.includes("resume builder") ||
    query.includes("ats") ||
    query.includes("mock interview")
  ) {
    const p = PORTFOLIO_FACTS.projects[2];
    return {
      answer: `**ResumeAI** is an **AI-Powered Career Platform, Resume Optimizer, and ATS Job Matcher** built to empower job seekers.\n\n- **Problem:** Over 75% of resumes are discarded by automated ATS screeners before a human recruiter ever sees them, and applicants lack tailored coaching.\n- **Solution:** Offers 50+ industry-tested templates, real-time AI keyword optimization against live job descriptions, algorithmic ATS match scoring, and simulated AI mock interviews.\n- **Tech Stack:** ${p.techStack.join(", ")}.\n- **Key Features:**\n  • AI resume builder with tailored impact bullet points\n  • 50+ professional resume templates\n  • AI resume optimizer with actionable feedback\n  • ATS and job description match engine\n  • Interactive AI mock interview simulations\n  • Career readiness dashboard`,
      source: "knowledge-base",
      suggestedFollowUps: [
        "Tell me about SolarVerse.",
        "Explain Disruption Healer.",
        "Tell me about Akshath.",
      ],
      links: [
        { label: "Launch Live Demo", url: p.demoUrl, icon: "demo" },
        { label: "GitHub Repository", url: p.githubUrl!, icon: "github" },
      ],
    };
  }

  // 5. Akshath Enterprise Engine
  if (
    query.includes("enterprise engine") ||
    query.includes("analytics dashboard") ||
    query.includes("akshath enterprise") ||
    query.includes("enterprise")
  ) {
    const p = PORTFOLIO_FACTS.projects[1];
    return {
      answer: `**Akshath Enterprise Engine** is a **Modern Enterprise Analytics Dashboard** engineered for high-throughput operational monitoring.\n\n- **Overview:** Features interactive analytics, real-time server telemetry streams, and dynamic data visualization widgets in a sleek dark glassmorphic interface.\n- **Tech Stack:** ${p.techStack.join(", ")}.\n- **Key Features:**\n  • Modular interactive dashboard widgets\n  • Real-time performance metrics and live server feeds\n  • Dynamic data visualization with high-contrast charts\n  • Dark HUD UI with refined glassmorphism\n  • Sub-second telemetry rendering and mobile responsiveness`,
      source: "knowledge-base",
      suggestedFollowUps: [
        "Tell me about SolarVerse.",
        "Explain Disruption Healer.",
        "What technologies does he use?",
      ],
      links: [
        { label: "Launch Live Demo", url: p.demoUrl, icon: "demo" },
        { label: "GitHub Repository", url: p.githubUrl!, icon: "github" },
      ],
    };
  }

  // 6. Hackathons & Competitions
  if (
    query.includes("hackathon") ||
    query.includes("competition") ||
    query.includes("hack genesis") ||
    query.includes("hackering") ||
    query.includes("rescueai") ||
    query.includes("rescue ai") ||
    query.includes("edupilot") ||
    query.includes("edu pilot") ||
    query.includes("rootnode") ||
    query.includes("hack core")
  ) {
    return {
      answer: `Akshath has competed in two prestigious national hackathons in 2026:\n\n1. 🚨 **Hack Genesis 2026** (IEEE Student Branch, KLE Tech, Belagavi • 7–8 Aug 2026)\n   • **Project:** **RescueAI** — AI-powered emergency response and disaster management platform featuring Citizen SOS, live geospatial mapping, incident tracking, and rescue squad dispatch telemetry.\n   • **Team:** RootNode Rebels (Adarsh B A, Akash P, Akash R, Akshath CH).\n   • **Showcase:** https://rescueai-ai.vercel.app/\n\n2. 🎓 **Hackering 2.0** (RVITM, Bengaluru • 8–10 Oct 2026)\n   • **Achievement:** **Final Round Participant** (Selected among 72 teams via technical quiz).\n   • **Project:** **EduPilot AI** — Adaptive learning platform & teacher AI co-pilot with smart PDF learning, interactive AI tutoring, and learning analytics.\n   • **Team:** Hack Core (Akshath CH, Anagha Joshi, Amulya KS, Akash R).\n   • **Live Demo:** https://edupilot-ai-brown.vercel.app/\n\nYou can explore full event cards, project architectures, and authentic participation certificates in the Hackathons section!`,
      source: "knowledge-base",
      suggestedFollowUps: [
        "What projects has he developed?",
        "What technologies does he use?",
        "How can I contact him?",
      ],
      links: [
        { label: "Inspect Hackathons Section", url: "#hackathons" },
        { label: "Launch EduPilot AI", url: "https://edupilot-ai-brown.vercel.app/", icon: "demo" },
        { label: "View RescueAI Showcase", url: "https://rescueai-ai.vercel.app/", icon: "demo" },
      ],
    };
  }

  // 7. What projects has he developed?
  if (
    query.includes("projects") ||
    query.includes("what has he built") ||
    query.includes("work") ||
    query.includes("portfolio") ||
    query.includes("showcase") ||
    query.includes("developed")
  ) {
    return {
      answer: `Akshath has engineered **4 flagship modern projects**:\n\n1. 🪐 **SolarVerse** — Interactive 3D Solar System with AI Voice Guidance & Cinematic Camera Transitions *(Three.js, WebGL, AI Voice)*.\n2. 📊 **Akshath Enterprise Engine** — Modern Enterprise Analytics Dashboard with real-time performance metrics *(Next.js, TypeScript, Data Viz)*.\n3. 📄 **ResumeAI** — AI-Powered Resume Builder, ATS Job Matcher & Mock Interview Platform *(Next.js, Firebase, AI)*.\n4. 🛡️ **Disruption Healer** — Autonomous Multi-Agent AI Supply Chain Recovery System *(LangGraph, Python, FastAPI, Next.js)*.\n\nAll projects include live demos and repositories in the Projects section!`,
      source: "knowledge-base",
      suggestedFollowUps: [
        "Tell me about SolarVerse.",
        "Explain Disruption Healer.",
        "What is ResumeAI?",
        "What hackathons has he attended?",
      ],
      links: [
        { label: "Browse Projects Deck", url: "#projects" },
      ],
    };
  }

  // 7. What technologies does he use? / Skills
  if (
    query.includes("technologies") ||
    query.includes("tech stack") ||
    query.includes("skills") ||
    query.includes("tools") ||
    query.includes("what does he use") ||
    query.includes("languages") ||
    query.includes("frameworks")
  ) {
    const s = PORTFOLIO_FACTS.skills;
    return {
      answer: `Akshath's technical stack spans **7 specialized clusters** across modern full-stack, 3D, and AI development:\n\n- 💻 **Frontend:** ${s.frontend.join(", ")}\n- 🎨 **UI/UX Design:** ${s.uiUx.join(", ")}\n- 🌌 **Animation & 3D Web:** ${s.animation3d.join(", ")}\n- ⚙️ **Backend Engineering:** ${s.backend.join(", ")}\n- 🗄️ **Databases:** ${s.database.join(", ")}\n- 🤖 **AI & Autonomous Agents:** ${s.ai.join(", ")}\n- 🛠️ **Dev Tools & Workflow:** ${s.tools.join(", ")}\n\nYou can explore all 25 technology nodes in the **3D Skills Universe** on this page!`,
      source: "knowledge-base",
      suggestedFollowUps: [
        "What projects has he developed?",
        "Tell me about SolarVerse.",
        "How can I contact him?",
      ],
      links: [
        { label: "Explore 3D Skills Universe", url: "#skills" },
      ],
    };
  }

  // 8. Certifications & Achievements Vault
  if (
    query.includes("certificat") ||
    query.includes("achievement") ||
    query.includes("badge") ||
    query.includes("vault") ||
    query.includes("credential") ||
    query.includes("honor") ||
    query.includes("opticode") ||
    query.includes("infosys") ||
    query.includes("ibm") ||
    query.includes("google") ||
    query.includes("gcp") ||
    query.includes("cloud") ||
    query.includes("credly") ||
    query.includes("gemini") ||
    query.includes("iam")
  ) {
    return {
      answer: `Akshath's portfolio features a dedicated **Certifications & Achievements Vault** with high-resolution verifiable credentials and Credly badges:\n\n• ☁️ **Google Cloud Skill Badges (Credly Verified):**\n  1. **Create Your First Gemini Enterprise Application** (Generative AI on Google Cloud)\n  2. **The Basics of Google Cloud Compute** (Compute Engine & Infrastructure Modernization)\n  3. **Configure Service Accounts and IAM Roles for Google Cloud** (Cloud Security & RBAC)\n  4. **Implement Speech and Language Solutions with Pre-trained APIs** (Cloud Speech API: 3 Ways)\n\n• 🎓 **Industry Certifications & Programs:**\n  5. **Google Game On: Imagine the Impossible** (Google Student Ambassador Program 2026)\n  6. **Artificial Intelligence Foundation Certification** (Infosys Springboard)\n  7. **Python 101 for Data Science** (IBM / Cognitive Class)\n  8. **AI Fundamentals: Language and Vision in AI** (IBM SkillsBuild)\n  9. **Opticode 2.0** (BIET Dept. of CSE)\n\nYou can inspect each credential, zoom into certificates, copy IDs, and verify on Credly or official portals directly in the Vault!`,
      source: "knowledge-base",
      suggestedFollowUps: [
        "What projects has he developed?",
        "What technologies does he use?",
        "How can I contact him?",
      ],
      links: [
        { label: "Inspect Certifications Vault", url: "#vault" },
      ],
    };
  }

  // 10. Recruiter Mode, Resume Center & Education
  if (
    query.includes("recruiter") ||
    query.includes("resume") ||
    query.includes("cv") ||
    query.includes("education") ||
    query.includes("college") ||
    query.includes("university") ||
    query.includes("biet") ||
    query.includes("quick view") ||
    query.includes("hiring")
  ) {
    return {
      answer: `Akshath's portfolio features an integrated **Recruiter Mode & Resume Center** designed for rapid talent evaluation:\n\n• ⚡ **30-Second Quick View:** Executive TL;DR of engineering strengths, primary stack (Next.js 15, Three.js, LangGraph, Python), and target developer roles.\n• 📄 **Resume Center:** Interactive embedded PDF viewer with 1-click verified download, print controls, and zoom inspection.\n• 🎓 **Education:** Bachelor of Technology (B.Tech) in Computer Science & Engineering at **Bapuji Institute of Engineering & Technology (BIET)**, Davangere (2025–Present).\n• 🚀 **Key Achievements:** Finalist at Hackering 2.0 (RVITM), Hack Genesis 2026 (KLE Tech Belagavi), 4 Google Cloud Credly skill badges, and Infosys AI certification.\n\nYou can activate **Recruiter Mode** using the button in the top navigation or click below to launch the Resume Center directly!`,
      source: "knowledge-base",
      suggestedFollowUps: [
        "What projects has he developed?",
        "What technologies does he use?",
        "How can I contact him?",
      ],
      links: [
        { label: "Open Recruiter Mode (#recruiter)", url: "#recruiter" },
        { label: "Launch Resume Center (#resume)", url: "#resume", icon: "resume" },
        { label: "Download Resume PDF", url: "/resume.pdf", icon: "resume" },
      ],
    };
  }

  // 11. Collaboration Hub
  if (
    query.includes("collab") ||
    query.includes("partner") ||
    query.includes("freelance") ||
    query.includes("start a project") ||
    query.includes("find a teammate") ||
    query.includes("mentorship") ||
    query.includes("proposal") ||
    query.includes("hire akshath")
  ) {
    return {
      answer: `You can initiate a direct partnership through the **AKSHATH.OS Collaboration Hub** across 6 specialized categories:\n\n1. 🚀 **Start a Project:** 0-to-1 build of modern web platforms and AI apps.\n2. 👥 **Find a Teammate:** Form cross-functional squads for product incubation.\n3. 🏆 **Hackathon Collaboration:** Team up for national 24–36hr competitive sprints.\n4. 🌐 **Open Source Collaboration:** Co-author developer tooling and UI packages.\n5. 💼 **Freelance Opportunities:** Contract creative frontend engineering and 3D web.\n6. 🎓 **Learning and Mentorship:** Technical deep-dives and student knowledge exchange.\n\nAll submissions are server-validated with spam protection and transmitted directly to Akshath!`,
      source: "knowledge-base",
      suggestedFollowUps: [
        "What projects has he developed?",
        "What technologies does he use?",
        "How can I contact him?",
      ],
      links: [
        { label: "Open Collaboration Hub (#collaboration)", url: "#collaboration" },
        { label: "Go to Contact (#contact)", url: "#contact", icon: "contact" },
      ],
    };
  }

  // 12. How can I contact him?
  if (
    query.includes("contact") ||
    query.includes("hire") ||
    query.includes("email") ||
    query.includes("reach") ||
    query.includes("location") ||
    query.includes("where is he") ||
    query.includes("message") ||
    query.includes("connect")
  ) {
    return {
      answer: `You can connect directly with **Akshath CH** via the **Advanced Contact Console**:\n\n- 📧 **Direct Email:** [akshathchdev876@zohomail.in](mailto:akshathchdev876@zohomail.in) (1-click copy available in Console)\n- 💼 **LinkedIn:** [linkedin.com/in/akshath-ch](https://www.linkedin.com/in/akshath-ch-8a0b19384)\n- 🐙 **GitHub:** [github.com/akshath](https://github.com/akshath)\n- 📍 **Location:** Davangere, Karnataka, India (IST / UTC+5:30)\n- ⚡ **Status:** Active & Available for Collaboration (Open to Internship Opportunities & Full-Stack Projects)\n- 📄 **Resume:** Official PDF available for preview and download.\n\nYou can also transmit a direct message through the interactive terminal in the Contact section!`,
      source: "knowledge-base",
      suggestedFollowUps: [
        "Tell me about Akshath.",
        "What projects has he developed?",
        "What technologies does he use?",
      ],
      links: [
        { label: "Open Contact Console", url: "#contact", icon: "contact" },
        { label: "LinkedIn Network", url: "https://www.linkedin.com/in/akshath-ch-8a0b19384" },
        { label: "Download Resume", url: "/resume.pdf", icon: "resume" },
      ],
    };
  }

  // 9. Specific skill checks (Three.js, Next.js, Python, LangGraph, etc.)
  if (query.includes("three.js") || query.includes("threejs") || query.includes("webgl") || query.includes("3d")) {
    return {
      answer: `Yes! **Three.js & WebGL** are core specialties of Akshath's portfolio. He creates 3D WebGL scenes, holographic shaders, particle constellations, and cinematic camera controls—demonstrated both in the **SolarVerse** project and this portfolio's interactive 3D canvas.`,
      source: "knowledge-base",
      suggestedFollowUps: ["Tell me about SolarVerse.", "What technologies does he use?"],
      links: [{ label: "SolarVerse Demo", url: "https://akshath-solarverse.surge.sh/", icon: "demo" }],
    };
  }

  if (query.includes("python") || query.includes("fastapi")) {
    return {
      answer: `Yes! Akshath uses **Python** and **FastAPI** for high-performance backend microservices and asynchronous AI workloads. In **Disruption Healer**, Python and FastAPI power the multi-agent graph orchestration.`,
      source: "knowledge-base",
      suggestedFollowUps: ["Explain Disruption Healer.", "What technologies does he use?"],
    };
  }

  // Default fallback answer (clean, helpful, grounded)
  return {
    answer: `I am **AKSHATH.OS**, the AI Assistant for Akshath CH. I can provide verified insights regarding:\n\n• **Akshath's background & philosophy** as a Full-Stack Developer & AI Application Developer based in Davangere, Karnataka, India\n• **Flagship Projects:** SolarVerse, Akshath Enterprise Engine, ResumeAI, and Disruption Healer\n• **National Hackathons:** Hack Genesis 2026 (*RescueAI*) & Hackering 2.0 (*EduPilot AI*)\n• **Full-Stack Technical Stack:** Next.js, React, TypeScript, Python, FastAPI, Node.js, Firebase, Supabase, LangGraph, and Three.js\n• **Verifiable Certifications & Badges** in the Vault\n• **Connection Center & Collaboration Modes**\n\nWhat would you like to explore?`,
    source: "knowledge-base",
    suggestedFollowUps: [
      "Tell me about Akshath.",
      "What hackathons has he attended?",
      "What projects has he developed?",
      "What technologies does he use?",
    ],
  };
}

