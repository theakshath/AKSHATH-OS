import { ContactMethodItem } from "@/types/contact";

export const CONTACT_CONFIG = {
  name: "Akshath CH",
  title: "Creative Frontend Developer",
  location: "Davangere, Karnataka, India",
  timezone: "IST (UTC+5:30)",
  email: "akshathch567@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/akshath-ch-8a0b19384",
  githubUrl: "https://github.com/akshath",
  resumeUrl: "/resume.pdf",

  // Explicit configuration flag for collaboration status
  isAvailableForCollaboration: true,
  availabilityStatus: "Available for Collaboration",
  availabilitySubtext: "Open to creative frontend roles, full-stack collaboration, and internship opportunities.",

  responseTime: "< 24 Hours",
  channelSignal: "SIGNAL ACTIVE // HIGH FREQUENCY",
};

export const CONTACT_METHODS: ContactMethodItem[] = [
  {
    id: "email",
    label: "Direct Email",
    value: CONTACT_CONFIG.email,
    displayValue: CONTACT_CONFIG.email,
    iconName: "Mail",
    actionType: "copy",
    url: `mailto:${CONTACT_CONFIG.email}`,
    accent: "cyan",
    description: "Primary channel for professional opportunities & inquiries",
  },
  {
    id: "linkedin",
    label: "LinkedIn Network",
    value: CONTACT_CONFIG.linkedinUrl,
    displayValue: "linkedin.com/in/akshath-ch",
    iconName: "Linkedin",
    actionType: "link",
    url: CONTACT_CONFIG.linkedinUrl,
    accent: "cyan",
    description: "Professional profile, industry updates & recommendations",
  },
  {
    id: "github",
    label: "GitHub Repositories",
    value: CONTACT_CONFIG.githubUrl,
    displayValue: "github.com/akshath",
    iconName: "Github",
    actionType: "link",
    url: CONTACT_CONFIG.githubUrl,
    accent: "cyan",
    description: "Open source contributions, codebase commits & live projects",
  },
  {
    id: "resume",
    label: "Verified Resume PDF",
    value: CONTACT_CONFIG.resumeUrl,
    displayValue: "Akshath_CH_Resume.pdf",
    iconName: "FileText",
    actionType: "resumeModal",
    url: CONTACT_CONFIG.resumeUrl,
    accent: "red",
    description: "Official credential summary & engineering dossier",
  },
];
