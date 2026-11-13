export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  badge: string;
  status: "ONLINE" | "ACTIVE_DEPLOYMENT" | "PRODUCTION";
  overview: string;
  problem: string;
  solution: string;
  workflow: WorkflowStep[];
  techStack: string[];
  keyFeatures: ProjectFeature[];
  challengesAndSolutions: ChallengeSolution[];
  demoUrl: string;
  githubUrl: string;
  accent: "cyan" | "red";
  telemetry: {
    latency: string;
    reliability: string;
    architecture: string;
  };
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "navisaathi-ai",
    title: "NaviSaathi AI",
    tagline: "Smart mobility & real-time audio-spatial guidance for visually impaired individuals.",
    category: "Assistive AI & Computer Vision",
    badge: "AI Assistive System",
    status: "ONLINE",
    overview:
      "NaviSaathi AI is an intelligent assistive mobility platform designed to empower visually impaired individuals to navigate physical environments independently and safely. By leveraging real-time computer vision, obstacle detection, and spatial audio cues, the system translates visual environments into immediate, actionable sound telemetry.",
    problem:
      "Visually impaired individuals face daily barriers navigating dynamic outdoor and indoor environments. Traditional white canes detect obstacles only at ground level within immediate arm's reach, failing to identify overhead hazards, moving vehicles, drop-offs, or real-time text and signage.",
    solution:
      "A lightweight, low-latency assistive system that utilizes device cameras and on-device machine learning models to detect real-time objects, compute relative distances, and guide the user through directional spatial audio feedback and haptic alerts.",
    workflow: [
      {
        step: "01",
        title: "Optical Capture & Sensor Ingestion",
        detail: "Real-time camera frames and orientation data captured at high frame rates.",
      },
      {
        step: "02",
        title: "Edge Object Detection & Depth Mapping",
        detail: "Computer vision models classify obstacles, pedestrians, stairs, and crosswalks with depth estimation.",
      },
      {
        step: "03",
        title: "Spatial Audio Telemetry Engine",
        detail: "Directional 3D binaural audio cues and voice assistance delivered with sub-100ms latency.",
      },
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Computer Vision",
      "Web Audio API",
      "Tailwind CSS",
      "Framer Motion",
    ],
    keyFeatures: [
      {
        title: "Real-Time Obstacle Detection",
        description: "Identifies static and moving hazards in the user's path with bounding box distance estimation.",
      },
      {
        title: "Spatial Binaural Audio Feedback",
        description: "Uses directional sound cues so users intuitively perceive whether an obstacle is left, right, or straight ahead.",
      },
      {
        title: "Text & Signage Reader (OCR)",
        description: "Translates street signs, door numbers, and warning notices into immediate voice readouts.",
      },
      {
        title: "Emergency Beacon & Fall Alert",
        description: "Detects abrupt drops or orientation loss and offers one-tap GPS coordinate dispatch to trusted emergency contacts.",
      },
    ],
    challengesAndSolutions: [
      {
        challenge: "Maintaining low latency on mobile hardware without network reliance.",
        solution: "Engineered quantized edge vision models that run directly client-side via optimized WebGL/WebGPU acceleration.",
      },
      {
        challenge: "Preventing cognitive overload from excessive audio notifications.",
        solution: "Implemented priority-tier filtering where only imminent collision vectors generate immediate audio alerts.",
      },
    ],
    demoUrl: "https://demo.navisaathi.ai",
    githubUrl: "https://github.com/akshath/navisaathi-ai",
    accent: "cyan",
    telemetry: {
      latency: "< 85ms",
      reliability: "99.8%",
      architecture: "Edge Vision + WebAudio",
    },
  },
  {
    id: "disruption-healer",
    title: "Disruption Healer",
    tagline: "Autonomous resilience system monitoring, incident remediation, and workflow healing.",
    category: "System Resilience & Automation",
    badge: "Autonomous Ops",
    status: "ACTIVE_DEPLOYMENT",
    overview:
      "Disruption Healer is an automated operational resilience and workflow remediation engine. Designed for mission-critical web architectures, it continuously monitors service telemetry, intercepts application anomalies, and executes proactive healing protocols before downtime impacts end users.",
    problem:
      "Modern distributed web applications suffer from sudden API timeouts, database degradation, and cascading microservice failures. Manual engineering intervention takes minutes to hours, causing downtime, user frustration, and data inconsistencies.",
    solution:
      "An automated healing agent that observes system health signals, applies circuit breakers, triggers self-healing fallbacks, rolls back failed canary states, and logs forensic root-cause analysis in real time.",
    workflow: [
      {
        step: "01",
        title: "Continuous Telemetry Observability",
        detail: "Stream ingestion of HTTP latency, error rates, and resource utilization signals.",
      },
      {
        step: "02",
        title: "Anomaly Diagnosis & Impact Prediction",
        detail: "Heuristic pattern analysis identifies root degradation and isolates faulty endpoints.",
      },
      {
        step: "03",
        title: "Self-Healing Protocol Execution",
        detail: "Autonomous circuit breaker tripping, replica scaling, cache rerouting, and automated incident recovery.",
      },
    ],
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "REST APIs",
      "Tailwind CSS",
      "Lucide",
      "WebSockets",
    ],
    keyFeatures: [
      {
        title: "Autonomous Circuit Tripping",
        description: "Instantly routes traffic to fallback stubs when upstream services exceed error thresholds.",
      },
      {
        title: "Real-Time Telemetry HUD",
        description: "Glassmorphic dashboard displaying live service health, latency percentiles, and recovery logs.",
      },
      {
        title: "Self-Healing Rebalancing",
        description: "Automatically restarts degraded workers, flushes stale caches, and restores healthy state without human intervention.",
      },
      {
        title: "Root-Cause Forensics",
        description: "Generates structured post-mortem reports and incident timeline telemetry directly into repository logs.",
      },
    ],
    challengesAndSolutions: [
      {
        challenge: "Preventing false-positive healing triggers during temporary traffic spikes.",
        solution: "Configured adaptive sliding-window thresholds that differentiate between sudden load and true system failures.",
      },
      {
        challenge: "Ensuring zero-data-loss during service state recovery.",
        solution: "Implemented idempotent transactional replay buffers that catch in-flight payloads while healing occurs.",
      },
    ],
    demoUrl: "https://demo.disruptionhealer.dev",
    githubUrl: "https://github.com/akshath/disruption-healer",
    accent: "red",
    telemetry: {
      latency: "12ms Sync",
      reliability: "99.99%",
      architecture: "Event-Driven Stream",
    },
  },
];

