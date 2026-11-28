export type ConnectionModeId =
  | "direct-contact"
  | "start-project"
  | "find-teammate"
  | "freelance-services"
  | "partnerships";

export type InquiryStatus =
  | "new"
  | "reviewed"
  | "in-progress"
  | "completed"
  | "archived";

export interface ConnectionModeMeta {
  id: ConnectionModeId;
  code: "A" | "B" | "C" | "D" | "E";
  title: string;
  shortTitle: string;
  badge: string;
  tagline: string;
  description: string;
  accent: "cyan" | "red";
  iconName: "Mail" | "Rocket" | "Users" | "Briefcase" | "Handshake";
}

export interface ConnectionAttachmentMeta {
  originalName: string;
  storedName: string;
  mimeType: string;
  size: number;
}

export interface ConnectionFormValues {
  mode: ConnectionModeId;
  fullName: string;
  email: string;

  // A. Direct Contact
  subject: string;
  message: string;

  // B. Start a Project
  projectTitle: string;
  projectDescription: string;
  projectCategory: string;
  requiredTechnologies: string;
  budgetRange: string;
  expectedTimeline: string;

  // C. Find a Teammate
  hackathonName: string;
  requiredRole: string;
  technologies: string;
  teamDescription: string;
  eventDate: string;

  // D. Freelance & Services
  serviceRequired: string;

  // E. Partnerships
  organization: string;
  partnershipType: string;
  proposalDescription: string;

  // Anti-spam honeypot
  honeypot?: string;
}

export type ConnectionFormErrors = Partial<
  Record<keyof ConnectionFormValues | "attachment", string>
>;

export interface ConnectionInquiryRecord {
  id: string;
  createdAt: string;
  updatedAt?: string;
  mode: ConnectionModeId;
  modeTitle: string;
  fullName: string;
  email: string;
  primaryTitle: string;
  summaryBody: string;
  details: Record<string, string>;
  attachment?: ConnectionAttachmentMeta;
  status: InquiryStatus;
  privateNotes?: string;
}
