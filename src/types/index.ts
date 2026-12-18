export type ProjectCategory = "All" | "Web Platform" | "Mobile App" | "Branding & 3D";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<ProjectCategory, "All">;
  tagline: string;
  summary: string;
  challenge: string;
  solution: string;
  techStack: string[];
  accentColor: string;
  gradientFrom: string;
  gradientTo: string;
  metrics: ProjectMetric[];
  liveUrl?: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface CompanyStat {
  value: number;
  suffix: string;
  label: string;
}
