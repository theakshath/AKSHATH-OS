import { ConnectionModeMeta } from "@/types/connection";
import { CONTACT_CONFIG } from "@/data/contact";

export const CONNECTION_CONFIG = {
  ...CONTACT_CONFIG,
  centerTitle: "AKSHATH.OS — CONNECTION CENTER",
  centerSubtitle:
    "Unified communication terminal for direct inquiries, software builds, hackathon squads, freelance engineering, and strategic partnerships.",
  maxAttachmentBytes: 2 * 1024 * 1024, // 2MB
  allowedAttachmentExtensions: [".pdf", ".png", ".jpg", ".jpeg", ".txt", ".md"],
};

export const CONNECTION_MODES: ConnectionModeMeta[] = [
  {
    id: "direct-contact",
    code: "A",
    title: "Direct Contact",
    shortTitle: "Direct",
    badge: "General Inquiry",
    tagline: "Send a direct message, career inquiry, or general note to Akshath CH.",
    description:
      "Fastest way to reach out for introductions, speaking invites, technical questions, or general correspondence.",
    accent: "cyan",
    iconName: "Mail",
  },
  {
    id: "start-project",
    code: "B",
    title: "Start a Project",
    shortTitle: "Project",
    badge: "0-to-1 Build",
    tagline: "Architect and build a high-performance web platform, 3D WebGL experience, or AI system.",
    description:
      "Share your product vision, technical stack, timeline, and optional budget to kick off a structured engineering build.",
    accent: "cyan",
    iconName: "Rocket",
  },
  {
    id: "find-teammate",
    code: "C",
    title: "Find a Teammate",
    shortTitle: "Teammate",
    badge: "Squad Formation",
    tagline: "Recruit a Full-Stack or AI Application developer for your hackathon or competition.",
    description:
      "Looking for a reliable builder for a 24–36 hour hackathon or engineering competition? Share your event and squad needs.",
    accent: "red",
    iconName: "Users",
  },
  {
    id: "freelance-services",
    code: "D",
    title: "Freelance & Services",
    shortTitle: "Freelance",
    badge: "Contract Craft",
    tagline: "Engage Akshath for custom frontend UI/UX, Next.js apps, or Three.js interactive craft.",
    description:
      "Targeted engineering services including landing pages, interactive dashboards, performance audits, and WebGL experiences.",
    accent: "cyan",
    iconName: "Briefcase",
  },
  {
    id: "partnerships",
    code: "E",
    title: "Partnerships",
    shortTitle: "Partners",
    badge: "Strategic Alliance",
    tagline: "Propose technical sponsorships, community collaborations, or startup co-building.",
    description:
      "Connect on organizational partnerships, developer community initiatives, open-source collaborations, or long-term ventures.",
    accent: "red",
    iconName: "Handshake",
  },
];

export const PROJECT_CATEGORIES = [
  "Web Application (Next.js / React)",
  "Interactive 3D / WebGL Experience",
  "AI / Multi-Agent System",
  "Full-Stack SaaS Platform",
  "UI/UX & Design System",
  "Other",
] as const;

export const PARTNERSHIP_TYPES = [
  "Startup / Co-Building",
  "Technical Community / Campus Event",
  "Open Source Initiative",
  "Product / Brand Sponsorship",
  "Research / Academic Collaboration",
] as const;
