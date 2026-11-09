export interface NavItem {
  label: string;
  href: string;
  badge?: string;
  isExternal?: boolean;
}

export interface MetricItem {
  id: string;
  label: string;
  value: string;
  indicator?: "active" | "standby" | "alert";
}

export interface ProjectSnippet {
  id: string;
  title: string;
  tagline: string;
  category: "3D Graphics" | "Creative Frontend" | "AI Systems";
  techStack: string[];
  status: "ONLINE" | "IN_PROGRESS" | "DEPLOYED";
}

export interface SystemStatus {
  coreEngine: string;
  renderPipeline: string;
  status: "OPTIMAL" | "STANDBY" | "INITIALIZING";
  latencyMs: number;
}

