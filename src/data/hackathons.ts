/**
 * AKSHATH.OS Hackathons & Competitions Repository
 * 
 * Authentic competition records, hackathon projects, and verifiable certificates.
 */

export interface HackathonProject {
  name: string;
  tagline: string;
  projectUrl: string;
  description: string;
  features: string[];
  techStack: string[];
  accent: "cyan" | "red";
}

export interface HackathonItem {
  id: string;
  number: string;
  event: string;
  edition: string;
  organizer: string;
  location: string;
  date: string;
  dateRange: string;
  achievement: string;
  achievementLevel: "Final Round Participant" | "National Level Participant";
  achievementNote: string;
  team: string;
  teamMembers: string[];
  project: HackathonProject;
  certificateImage: string;
  telemetry: {
    format: string;
    scope: string;
    cohortStatus: string;
  };
}

export const HACKATHONS_DATA: HackathonItem[] = [
  {
    id: "hack-genesis-2026",
    number: "01",
    event: "Hack Genesis 2026",
    edition: "National-Level Hackathon",
    organizer: "IEEE Student Branch, KLE Technological University",
    location: "Belagavi, Karnataka",
    date: "August 2026",
    dateRange: "7–8 August 2026",
    achievement: "Participation",
    achievementLevel: "National Level Participant",
    achievementNote: "First offline hackathon milestone building emergency crisis response systems.",
    team: "RootNode Rebels",
    teamMembers: ["Adarsh B A", "Akash P", "Akash R", "Akshath CH"],
    project: {
      name: "RescueAI",
      tagline: "AI-Powered Emergency Response & Disaster Management Platform",
      projectUrl: "https://rescueai-ai.vercel.app/",
      description:
        "Built during our first offline hackathon, RescueAI is an AI-powered emergency response and disaster management platform designed to accelerate citizen crisis reporting and streamline tactical resource dispatching during natural and civil catastrophes.",
      features: [
        "Citizen SOS alert triggering with automatic high-priority broadcast",
        "Live geospatial mapping & dynamic affected-zone visualization",
        "Real-time incident tracking with triage status pipelines",
        "AI-assisted emergency response routing and prioritization",
        "GPS and telemetry monitoring for dispatched rescue squads",
        "Relief shelters directory with verified capacity feeds",
        "Tactical rescue command console for central coordinating officers",
      ],
      techStack: [
        "Next.js",
        "React",
        "AI Incident Triage",
        "Geospatial Mapping",
        "GPS Telemetry",
        "Tailwind CSS",
      ],
      accent: "red",
    },
    certificateImage: "/certificates/hack_genesis_2026.jpg",
    telemetry: {
      format: "Offline On-Site Hackathon",
      scope: "National Level [STB50295]",
      cohortStatus: "IEEE Student Branch KLE Tech",
    },
  },
  {
    id: "hackering-2",
    number: "02",
    event: "Hackering 2.0",
    edition: "36-Hour National Level Hackathon",
    organizer: "RV Institute of Technology and Management (RVITM)",
    location: "Bengaluru, Karnataka",
    date: "October 2026",
    dateRange: "8–10 October 2026",
    achievement: "Final Round Participant",
    achievementLevel: "Final Round Participant",
    achievementNote: "Selected among 72 teams through a competitive performance-based technical quiz.",
    team: "Hack Core",
    teamMembers: ["Akshath CH", "Anagha Joshi", "Amulya KS", "Akash R"],
    project: {
      name: "EduPilot AI",
      tagline: "Adaptive Learning Platform & Teacher AI Co-Pilot",
      projectUrl: "https://edupilot-ai-brown.vercel.app/",
      description:
        "Selected among 72 competing teams through a rigorous performance-based technical quiz. Developed EduPilot AI, an adaptive educational intelligence platform and teacher AI co-pilot built to personalize student study trajectories and equip educators with real-time, data-informed classroom insights.",
      features: [
        "Smart PDF Learning with instant concept decomposition & summarization",
        "AI Interactive Tutor with conversational pacing and Socratic guidance",
        "Adaptive Assessments dynamically tuning difficulty based on student mastery",
        "Granular Learning Analytics tracking retention and concept blindspots",
        "Teacher AI Co-Pilot generating curriculum insights and diagnostic reports",
      ],
      techStack: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "AI Co-Pilot Integration",
        "Learning Analytics",
      ],
      accent: "cyan",
    },
    certificateImage: "/certificates/hackering_2.0.jpg",
    telemetry: {
      format: "36-Hour National Hackathon",
      scope: "Top Finalist Selection (72 Teams Evaluated)",
      cohortStatus: "RVITM ECE & CSE AI/ML Cluster",
    },
  },
];
