export type CollaborationCategoryId =
  | "start-project"
  | "find-teammate"
  | "hackathon"
  | "open-source"
  | "freelance"
  | "mentorship";

export interface CollaborationCategory {
  id: CollaborationCategoryId;
  number: string;
  title: string;
  badge: string;
  tagline: string;
  description: string;
  iconName: string;
  accent: "cyan" | "red";
  suggestedTimeline: string;
  popularSkills: string[];
  guidancePrompt: string;
}

export interface CollaborationSubmission {
  id: string;
  createdAt: string;
  fullName: string;
  email: string;
  category: string;
  categoryId: CollaborationCategoryId;
  projectTitle: string;
  description: string;
  requiredSkills: string;
  expectedTimeline: string;
  portfolioUrl?: string;
  status: "new" | "reviewed" | "contacted" | "archived";
  ipHash?: string;
}

export interface CollaborationFormValues {
  fullName: string;
  email: string;
  category: string;
  projectTitle: string;
  description: string;
  requiredSkills: string;
  expectedTimeline: string;
  portfolioUrl?: string;
  honeypot?: string; // hidden spam detection
}

export interface CollaborationFormErrors {
  fullName?: string;
  email?: string;
  category?: string;
  projectTitle?: string;
  description?: string;
  requiredSkills?: string;
  expectedTimeline?: string;
  portfolioUrl?: string;
  general?: string;
}
