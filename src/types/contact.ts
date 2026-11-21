export interface ContactMessage {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "unread" | "read" | "replied" | "archived";
  ipHash?: string;
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot?: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  general?: string;
}

export interface ContactMethodItem {
  id: string;
  label: string;
  value: string;
  displayValue: string;
  iconName: "Mail" | "Linkedin" | "Github" | "MessageSquare" | "FileText";
  actionType: "copy" | "link" | "resumeModal";
  url?: string;
  accent: "cyan" | "red";
  description: string;
}
