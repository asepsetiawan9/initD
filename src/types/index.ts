export type ProjectCategory = string;

export type ProjectPlatform = string;

export type ProjectVisibility = "public" | "internal";
export type ProjectDelivery = "software" | "procurement" | "hybrid";

export interface NavItem {
  label: string;
  href: string;
  targetType: string;
  opensNewTab: boolean;
}

export interface PageSectionView {
  key: string;
  order: number;
  eyebrow: string;
  heading: string;
  subheading: string;
  body: string;
  ctaLabel: string;
  ctaTarget: string;
  extra: Record<string, unknown> | null;
}

export interface ProjectCategoryOption {
  slug: string;
  name: string;
  description?: string;
}

export interface ProjectMedia {
  src: string;
  alt: string;
  kind: "desktop" | "mobile" | "field" | "fullpage";
  width: number;
  height: number;
  label?: string;
}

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
  category: string;
  categorySlug: string;
  delivery: ProjectDelivery;
  visibility: ProjectVisibility;
  platforms: ProjectPlatform[];
  platformSlugs: string[];
  tagline: string;
  summary: string;
  challenge: string;
  solution: string;
  techStack: string[];
  accentColor: string;
  gradientFrom: string;
  gradientTo: string;
  cover: ProjectMedia;
  gallery: ProjectMedia[];
  metrics: ProjectMetric[];
  liveUrl?: string;
  playStoreUrl?: string;
  isMockupPreview?: boolean;
  architectureFlow?: string[];
  procurementScope?: ProjectMetric[];
}

export type ServiceTrack = string;

export interface ServiceTrackOption {
  code: string;
  name: string;
  tagline: string;
  description: string;
  accentColor: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  track: ServiceTrack;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface ProcurementCategoryItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  items: string[];
}

export interface ProcurementStageItem {
  step: string;
  title: string;
  detail: string;
}

export interface CompanyStat {
  value: number;
  suffix: string;
  label: string;
}

export type ClientSector = string;

export interface ClientItem {
  id: string;
  index: string;
  name: string;
  sector: ClientSector;
  sectorSlug?: string;
  location: string;
  scope: string;
}
