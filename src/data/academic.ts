export interface EducationTimelineItem {
  id: string;
  stepNumber: string;
  label: string;
  degree: string;
  field: string;
  institution: string;
  affiliation?: string;
  location: string;
  period?: string;
  website?: string;
  isCurrent: boolean;
  iconType: "school" | "college" | "university";
  accent: "cyan" | "red";
}

export const EDUCATION_TIMELINE: EducationTimelineItem[] = [
  {
    id: "psmr-sslc",
    stepNumber: "01",
    label: "Education 01 — 10th Standard (SSLC)",
    degree: "10th Standard (SSLC)",
    field: "Secondary School Education",
    institution: "Smt. Pushpa Shamanur Mahalingappa Residential School",
    location: "Davangere, Karnataka",
    website: "https://spsmrs.org/",
    isCurrent: false,
    iconType: "school",
    accent: "cyan",
  },
  {
    id: "sirmv-puc",
    stepNumber: "02",
    label: "Education 02 — 12th Standard (PUC)",
    degree: "12th Standard (PUC)",
    field: "Pre-University Education",
    institution: "SIRMV PU College",
    location: "Davangere, Karnataka",
    isCurrent: false,
    iconType: "college",
    accent: "red",
  },
  {
    id: "biet-btech-cse",
    stepNumber: "03",
    label: "Education 03 — Undergraduate Engineering",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science and Engineering",
    institution: "Bapuji Institute of Engineering & Technology (BIET)",
    affiliation: "Autonomous Institute Affiliated to VTU, Belagavi",
    location: "Davangere, Karnataka",
    period: "2025 – Present",
    isCurrent: true,
    iconType: "university",
    accent: "cyan",
  },
];
